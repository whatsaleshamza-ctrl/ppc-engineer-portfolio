"use client";
import { useEffect, useMemo, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Pose } from "./pose";

/**
 * Data points travelling through the engine. They arrive scattered (raw
 * traffic) and leave in eight tidy lanes (measured growth).
 */
const vertex = /* glsl */ `
  attribute vec4 seed;
  uniform float uTime, uFlow, uSize, uIn, uOut;
  varying float vOrder;
  varying float vFade;
  void main() {
    float u = fract(seed.x + uTime * (0.028 + seed.w * 0.018));
    float x = mix(-uFlow, uFlow, u);
    float order = smoothstep(uIn, uOut, x);
    float lane = floor(seed.y * 8.0) / 8.0 * 6.28318;
    float wild = seed.y * 6.28318 + sin(uTime * 0.35 + seed.z * 20.0) * 0.25;
    float angle = mix(wild, lane, order);
    float spread = 0.7 + seed.z * 3.4 + sin(uTime * 0.6 + seed.w * 30.0) * 0.18;
    float funnel = mix(spread, 0.35 + seed.z * 1.1, smoothstep(uIn - 3.5, uIn, x));
    float radius = mix(funnel, 0.62, order);
    vec4 mv = modelViewMatrix * vec4(x, cos(angle) * radius, sin(angle) * radius, 1.0);
    vOrder = order;
    vFade = smoothstep(0.0, 0.12, u) * (1.0 - smoothstep(0.86, 1.0, u)) * smoothstep(3.0, 9.0, -mv.z + order * 6.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(uSize * (0.6 + seed.w * 0.8) / -mv.z, uSize * 0.11);
  }
`;
const fragment = /* glsl */ `
  varying float vOrder;
  varying float vFade;
  void main() {
    vec2 c = abs(gl_PointCoord - 0.5);
    if (max(c.x, c.y) > 0.36) discard;
    vec3 colour = mix(vec3(0.56, 0.65, 0.88), vec3(1.0, 0.88, 0.1), vOrder);
    gl_FragColor = vec4(colour, vFade * mix(0.42, 0.95, vOrder));
  }
`;

export function Flow({ count, pose, still }: { count: number; pose: RefObject<Pose | null>; still: boolean }) {
  const dpr = useThree((s) => s.viewport.dpr);
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const seed = new Float32Array(count * 4);
    // Fixed sequence, so every visit draws the same frame
    let n = 7;
    const rnd = () => ((n = (n * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < seed.length; i++) seed[i] = rnd();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("seed", new THREE.BufferAttribute(seed, 4));
    return g;
  }, [count]);
  // Built once: recreating it on a re-render would recompile the shader mid-scroll
  const shader = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 12 }, uFlow: { value: 9 }, uSize: { value: 60 }, uIn: { value: -1.6 }, uOut: { value: 1.4 } },
    vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false,
  }), []);
  useEffect(() => () => shader.dispose(), [shader]);

  useFrame((_, dt) => {
    const u = shader.uniforms, p = pose.current;
    if (!still) u.uTime.value += Math.min(dt, 0.05);
    u.uSize.value = 62 * dpr;
    if (p) {
      u.uFlow.value = p.flow;
      u.uIn.value = p.x[0];
      u.uOut.value = p.x[4];
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <primitive object={shader} attach="material" />
    </points>
  );
}
