"use client";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { smooth, stage } from "@/lib/stage";
import { buildParts } from "./geometry";
import { currentPose, mix, type Pose } from "./pose";
import { Flow } from "./Flow";

const NAVY = "#0a1124";
const YELLOW = new THREE.Color("#ffe11a");
const PAPER = new THREE.Color("#f3efe4");
const BLUE = new THREE.Color("#4a7dff");
const DIM = new THREE.Color("#33405f");
const TICKS = 88;

/** Lights the dial in groups: 11 years, 4 regions, 2 platforms. */
function tickColour(i: number, stat: number, lit: number, out: THREE.Color) {
  const groups = [11, 4, 2][stat];
  const size = TICKS / groups;
  const group = Math.floor(i / size);
  const gap = i % size >= size - (stat === 0 ? 2 : 3);
  if (gap || i / TICKS > lit) return out.copy(DIM);
  return out.copy(stat === 2 && group === 1 ? PAPER : YELLOW);
}

export function Engine({ lite, still }: { lite: boolean; still: boolean }) {
  const { gl, scene, camera, size, setDpr } = useThree();
  const parts = useMemo(() => buildParts(lite), [lite]);
  // Keep in step with the wide / narrow variants in globals.css
  const tall = size.width < 768 || size.width / size.height < 0.85;

  const root = useRef<THREE.Group>(null!);
  const pitch = useRef<THREE.Group>(null!);
  const yaw = useRef<THREE.Group>(null!);
  const slots = useRef<(THREE.Group | null)[]>([]);
  const spin = useRef<Record<string, THREE.Group | null>>({});
  const shaft = useRef<THREE.Mesh>(null!);
  const ticks = useRef<THREE.InstancedMesh>(null!);
  const pose = useRef<Pose | null>(null);
  const memory = useRef({ pace: 0.016, eased: false, scene: "", stat: -1, lit: 0, born: 0, colour: new THREE.Color(), v: new THREE.Vector3() });

  const mats = useMemo(() => ({
    steel: new THREE.MeshStandardMaterial({ color: "#7f8aa6", metalness: 0.92, roughness: 0.34 }),
    dark: new THREE.MeshStandardMaterial({ color: "#2a3657", metalness: 0.85, roughness: 0.42 }),
    paper: new THREE.MeshStandardMaterial({ color: "#f3efe4", metalness: 0.08, roughness: 0.46 }),
    yellow: new THREE.MeshStandardMaterial({ color: "#ffd900", metalness: 0.12, roughness: 0.4, emissive: "#6b5600", emissiveIntensity: 0.35 }),
    ink: new THREE.MeshStandardMaterial({ color: "#16203b", metalness: 0.3, roughness: 0.6 }),
    tick: new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }),
    line: new THREE.LineBasicMaterial({ color: "#cfd8f2", transparent: true, opacity: 0.2 }),
  }), []);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.42;
    scene.fog = new THREE.Fog(NAVY, 14, 34);
    return () => { env.dispose(); pmrem.dispose(); scene.environment = null; scene.fog = null; };
  }, [gl, scene]);

  useEffect(() => () => {
    Object.values(mats).forEach((m) => m.dispose());
  }, [mats]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const axis = new THREE.Vector3(1, 0, 0);
    for (let i = 0; i < TICKS; i++) {
      q.setFromAxisAngle(axis, -(i / TICKS) * Math.PI * 2 + Math.PI / 2);
      s.set(1, 1, 1);
      ticks.current.setMatrixAt(i, m.compose(p, q, s));
      ticks.current.setColorAt(i, YELLOW);
    }
    ticks.current.instanceMatrix.needsUpdate = true;
  }, [parts]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const mem = memory.current;

    // If the device can't hold about 35fps, trade sharpness for smoothness, once
    if (!still && !mem.eased && rawDelta < 0.25 && mem.born === 1) {
      mem.pace += (rawDelta - mem.pace) * 0.03;
      if (mem.pace > 0.028) { mem.eased = true; setDpr(lite ? 0.9 : 1); }
    }
    const target = currentPose(tall);

    // Ease towards the target; cut straight to it when the scene changes out of sight
    const jump = !pose.current || mem.scene !== stage.scene || still;
    mem.scene = stage.scene;
    const p = (pose.current = jump ? target : mix(pose.current!, target, 1 - Math.exp(-9 * dt)));

    mem.born = still ? 1 : Math.min(1, mem.born + dt / 1.6);
    const birth = 1 - Math.pow(1 - mem.born, 4);
    const drift = still ? 0 : 1;
    const px = stage.pointer.x * drift, py = stage.pointer.y * drift;

    root.current.position.set(p.px, p.py, p.pz);
    root.current.rotation.z = p.rz;
    root.current.scale.setScalar(p.scale * (0.86 + 0.14 * birth));
    pitch.current.rotation.x += (p.rx + py * 0.1 - pitch.current.rotation.x) * (jump ? 1 : 1 - Math.exp(-5 * dt));
    yaw.current.rotation.y += (p.ry + px * 0.14 - yaw.current.rotation.y) * (jump ? 1 : 1 - Math.exp(-7 * dt));
    if (mem.born < 1) yaw.current.rotation.y += (1 - birth) * 0.06;

    camera.position.z = p.cam;
    const fog = scene.fog as THREE.Fog | null;
    if (fog) { fog.near = p.fogNear; fog.far = p.fogFar; }

    slots.current.forEach((g, i) => {
      if (!g) return;
      g.position.x = p.x[i] * (0.4 + 0.6 * birth);
      g.rotation.y = p.tilt;
      // With the shaft pointing at the camera, local Z is screen left to right
      const gap = p.cam - (p.pz - g.position.x * p.scale);
      g.position.z = p.swerve * smooth(6.4, 1.5, gap) * 5.5;
    });
    shaft.current.scale.set(Math.max(0.001, p.shaft), p.shaft > 0.02 ? 1 : 0.001, p.shaft > 0.02 ? 1 : 0.001);

    if (!still) {
      const s = spin.current;
      const t = dt * (1 + (1 - birth) * 8);
      if (s.fan) s.fan.rotation.x += t * 0.9;
      if (s.pages) s.pages.rotation.x -= t * 0.12;
      if (s.rollers) s.rollers.rotation.x += t * 0.32;
      if (s.gear) s.gear.rotation.x -= t * 0.28;
    }

    // Dial: every mark lit except in the numbers scene, where it counts up
    const counting = stage.scene === "hero" && stage.numbers > 0.06;
    const stat = counting ? stage.stat : 0;
    if (mem.stat !== stat) { mem.stat = stat; mem.lit = counting ? 0 : 1; }
    mem.lit = still ? 1 : Math.min(1, mem.lit + dt * 0.85);
    for (let i = 0; i < TICKS; i++) ticks.current.setColorAt(i, tickColour(i, stat, smooth(0, 1, mem.lit) * 1.01, mem.colour));
    if (ticks.current.instanceColor) ticks.current.instanceColor.needsUpdate = true;

    // Pin the HTML callouts to their parts
    if (stage.labels.length && stage.system > 0 && stage.numbers < 0.3) {
      root.current.updateWorldMatrix(true, true);
      stage.labels.forEach((el, i) => {
        const g = slots.current[i];
        if (!el || !g) return;
        g.getWorldPosition(mem.v).project(camera);
        el.style.transform = `translate3d(${((mem.v.x + 1) / 2) * state.size.width}px, ${((1 - mem.v.y) / 2) * state.size.height}px, 0)`;
      });
    }
  });

  const slot = (i: number) => (g: THREE.Group | null) => { slots.current[i] = g; };
  const spinner = (k: string) => (g: THREE.Group | null) => { spin.current[k] = g; };

  return (
    <>
      <directionalLight position={[-6, 7, 8]} intensity={1.5} color="#fff4dc" />
      <directionalLight position={[7, -3, 4]} intensity={1} color={BLUE} />
      <group ref={root}>
        <group ref={pitch}>
          <group ref={yaw}>
            <mesh ref={shaft} geometry={parts.shaft} material={mats.steel} />

            <group ref={slot(0)}>
              <mesh geometry={parts.cowl} material={mats.dark} />
              {parts.lines && <lineSegments geometry={parts.lines.cowl} material={mats.line} />}
              <group ref={spinner("fan")}>
                <mesh geometry={parts.bladesA} material={mats.paper} />
                <mesh geometry={parts.bladesB} material={mats.steel} />
                {parts.lines && <lineSegments geometry={parts.lines.bladesB} material={mats.line} />}
                <mesh geometry={parts.hub} material={mats.yellow} />
              </group>
            </group>

            <group ref={slot(1)}>
              <mesh geometry={parts.dial} material={mats.steel} />
              {parts.lines && <lineSegments geometry={parts.lines.dial} material={mats.line} />}
              <mesh geometry={parts.dialInner} material={mats.dark} />
              <mesh geometry={parts.sensors} material={mats.dark} />
              <instancedMesh ref={ticks} args={[parts.tick, mats.tick, TICKS]} frustumCulled={false} />
            </group>

            <group ref={slot(2)}>
              <mesh geometry={parts.carrier} material={mats.dark} />
              <group ref={spinner("pages")}>
                <mesh geometry={parts.plates} material={mats.paper} />
                {parts.lines && <lineSegments geometry={parts.lines.plates} material={mats.line} />}
                <mesh geometry={parts.pageLines} material={mats.ink} />
                <mesh geometry={parts.pageButtons} material={mats.yellow} />
              </group>
            </group>

            <group ref={slot(3)}>
              <mesh geometry={parts.races} material={mats.dark} />
              {parts.lines && <lineSegments geometry={parts.lines.races} material={mats.line} />}
              <group ref={spinner("rollers")}>
                <mesh geometry={parts.rollers} material={mats.steel} />
                {parts.lines && <lineSegments geometry={parts.lines.rollers} material={mats.line} />}
                <mesh geometry={parts.rollersHot} material={mats.yellow} />
              </group>
            </group>

            <group ref={slot(4)}>
              <group ref={spinner("gear")}>
                <mesh geometry={parts.gearBody} material={mats.yellow} />
                <mesh geometry={parts.steps} material={mats.paper} />
              </group>
            </group>

            <Flow count={lite ? 420 : 1100} pose={pose} still={still} />
          </group>
        </group>
      </group>
    </>
  );
}
