import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * All parts are modelled along +Z (downstream), then turned so the shaft runs
 * along X. Everything is generated in code: no model files to download.
 */
const TAU = Math.PI * 2;
const alongX = (g: THREE.BufferGeometry) => g.rotateY(Math.PI / 2);
const merge = (list: THREE.BufferGeometry[]) => {
  const g = mergeGeometries(list.map((x) => (x.index ? x.toNonIndexed() : x)));
  list.forEach((x) => x.dispose());
  return g;
};

const ring = (outer: number, inner: number, depth: number, seg: number, bevel = 0.025) => {
  const s = new THREE.Shape().absarc(0, 0, outer, 0, TAU);
  s.holes.push(new THREE.Path().absarc(0, 0, inner, 0, TAU, true));
  return new THREE.ExtrudeGeometry(s, {
    depth, curveSegments: seg, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2,
  }).translate(0, 0, -depth / 2);
};

const lathe = (pts: [number, number][], seg: number) =>
  new THREE.LatheGeometry(pts.map(([r, z]) => new THREE.Vector2(r, z)), seg).rotateX(Math.PI / 2);

const bar = (r0: number, r1: number, w: number, d: number, angle: number, z = 0) =>
  new THREE.BoxGeometry(r1 - r0, w, d).translate((r0 + r1) / 2, 0, z).rotateZ(angle);

const roundRect = (w: number, h: number, r: number) => {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y).lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r)
    .lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    .lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r)
    .lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
};

export function buildParts(lite: boolean) {
  const seg = lite ? 48 : 96;

  // 1. ADVERTISING: an intake with two interleaved sets of blades, one per platform
  const cowl = alongX(lathe([
    [1.8, -0.3], [1.88, -0.42], [1.99, -0.36], [2.04, -0.2], [2.04, 0.24], [1.98, 0.34], [1.84, 0.34], [1.8, 0.24], [1.8, -0.3],
  ], seg));
  const blade = (i: number) => {
    const g = new THREE.BoxGeometry(1.34, 0.46, 0.035, 8, 1, 1);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      // Twist from hub to tip, like a real fan blade
      const x = p.getX(k), y = p.getY(k), z = p.getZ(k);
      const u = (x + 0.67) / 1.34, a = 1.05 - u * 0.62, w = 0.72 + u * 0.42;
      p.setXYZ(k, x, (y * Math.cos(a) - z * Math.sin(a)) * w, y * Math.sin(a) + z * Math.cos(a));
    }
    g.computeVertexNormals();
    return g.translate(1.08, 0, 0).rotateZ((i / 18) * TAU);
  };
  const all = [...Array(18).keys()];
  const bladesA = merge(all.filter((i) => i % 2 === 0).map(blade));
  const bladesB = merge(all.filter((i) => i % 2 === 1).map(blade));
  const hub = alongX(lathe([[0, -0.72], [0.14, -0.68], [0.3, -0.5], [0.41, -0.22], [0.46, 0.1], [0.46, 0.3], [0, 0.3]], seg / 2));

  // 2. TRACKING: a graduated measuring ring. Ticks are instanced separately.
  const dial = alongX(ring(2.02, 1.84, 0.1, seg));
  const dialInner = alongX(ring(1.4, 1.37, 0.04, seg, 0));
  const sensors = alongX(merge([0, 1, 2, 3].map((i) =>
    new THREE.BoxGeometry(0.2, 0.34, 0.24).translate(2.06, 0, 0).rotateZ((i / 4) * TAU + TAU / 8))));

  // 3. LANDING PAGES: six page-shaped plates on a carrier ring
  const around = (make: () => THREE.BufferGeometry) =>
    merge([...Array(6).keys()].map((i) => make().rotateX(0.0).rotateY(0.34).translate(0, 1.2, 0).rotateZ((i / 6) * TAU)));
  const plates = alongX(around(() => new THREE.ExtrudeGeometry(roundRect(0.86, 1.14, 0.06), {
    depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 4,
  })));
  const strip = (w: number, h: number, x: number, y: number) => new THREE.BoxGeometry(w, h, 0.02).translate(x, y, -0.022);
  const pageLines = alongX(around(() => merge([
    strip(0.62, 0.3, 0, 0.32), strip(0.5, 0.045, 0.06, 0.06), strip(0.5, 0.045, 0.06, -0.04), strip(0.34, 0.045, 0.14, -0.14),
  ])));
  const pageButtons = alongX(around(() => strip(0.3, 0.12, 0.16, -0.36)));
  const carrier = alongX(merge([ring(2.02, 1.9, 0.08, seg), ring(0.5, 0.36, 0.14, seg / 2)]));

  // 4. LEAD MANAGEMENT: a roller bearing that sorts. Yellow rollers are qualified leads.
  const races = alongX(merge([ring(2.02, 1.7, 0.34, seg), ring(1.04, 0.76, 0.34, seg)]));
  const roller = (i: number) => new THREE.CylinderGeometry(0.28, 0.28, 0.4, lite ? 16 : 28)
    .rotateX(Math.PI / 2).translate(1.37, 0, 0).rotateZ((i / 12) * TAU);
  const twelve = [...Array(12).keys()];
  const rollers = alongX(merge(twelve.filter((i) => i % 3 !== 0).map(roller)));
  const rollersHot = alongX(merge(twelve.filter((i) => i % 3 === 0).map(roller)));

  // 5. GROWTH: the output gear, stepping up towards the front
  const teeth = 30;
  const gear = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * TAU, d = TAU / teeth;
    ([[1.8, 0], [1.8, 0.22], [2.04, 0.34], [2.04, 0.66], [1.8, 0.78]] as const).forEach(([r, f], k) => {
      const x = Math.cos(a + d * f) * r, y = Math.sin(a + d * f) * r;
      if (i === 0 && k === 0) gear.moveTo(x, y); else gear.lineTo(x, y);
    });
  }
  gear.closePath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    gear.holes.push(new THREE.Path().absarc(Math.cos(a) * 1.26, Math.sin(a) * 1.26, 0.3, 0, TAU, true));
  }
  const gearBody = alongX(new THREE.ExtrudeGeometry(gear, {
    depth: 0.3, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: lite ? 10 : 20,
  }).translate(0, 0, -0.15));
  const steps = alongX(merge([
    ring(0.82, 0.3, 0.16, seg / 2).translate(0, 0, 0.24),
    ring(0.64, 0.3, 0.16, seg / 2).translate(0, 0, 0.4),
    ring(0.46, 0.2, 0.18, seg / 2).translate(0, 0, 0.57),
  ]));

  const shaft = new THREE.CylinderGeometry(0.11, 0.11, 5, 20).rotateZ(Math.PI / 2);
  const tick = alongX(bar(1.5, 1.74, 0.045, 0.05, 0));

  alongX(bladesA); alongX(bladesB);

  const edges = (g: THREE.BufferGeometry, deg = 32) => new THREE.EdgesGeometry(g, deg);
  return {
    cowl, bladesA, bladesB, hub, dial, dialInner, sensors, plates, pageLines, pageButtons, carrier,
    races, rollers, rollersHot, gearBody, steps, shaft, tick,
    // Edge outlines are costly to compute and barely visible at phone size
    lines: lite ? null : {
      cowl: edges(cowl, 40), bladesA: edges(bladesA, 50), bladesB: edges(bladesB, 50), dial: edges(dial, 50),
      plates: edges(plates, 50), races: edges(races, 50), rollers: edges(rollers, 50), gear: edges(gearBody, 50),
    },
  };
}
export type Parts = ReturnType<typeof buildParts>;
