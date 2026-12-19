import { clamp01, smooth, stage } from "@/lib/stage";

/**
 * A pose describes the whole engine at one moment. Each scroll scene is a pure
 * function of its progress, so refreshing or jumping mid-page always lands on
 * the right frame.
 */
export type Pose = {
  rx: number; ry: number; rz: number;
  px: number; py: number; pz: number;
  cam: number;
  scale: number;
  /** Position of each part along the shaft */
  x: number[];
  /** How far each part turns away from the shaft, for three-quarter views */
  tilt: number;
  /** 1 = parts swing out of the way as they pass the camera */
  swerve: number;
  shaft: number;
  /** Half-length of the particle stream */
  flow: number;
  fogNear: number; fogFar: number;
};

const ASSEMBLED = [-1.45, -0.72, -0.12, 0.5, 1.25];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function mix(a: Pose, b: Pose, t: number): Pose {
  const out = { x: a.x.map((v, i) => lerp(v, b.x[i], t)) } as Pose;
  for (const k of Object.keys(a) as (keyof Pose)[]) {
    if (k !== "x") (out[k] as number) = lerp(a[k] as number, b[k] as number, t);
  }
  return out;
}

const hero = (p: number, tall: boolean): Pose => ({
  rx: 0.16, ry: 0.72 - p * 0.25, rz: tall ? -0.35 : -0.2,
  px: tall ? 0.85 - p * 0.85 : 3.75 - p * 2, py: tall ? 2.75 - p : 0.6, pz: 0,
  cam: tall ? 14.5 : 11,
  scale: tall ? 0.58 : 1.16,
  x: ASSEMBLED.map((v) => v * (1.12 + p * 0.25)),
  tilt: 0, swerve: 0, shaft: 0.5, flow: 9, fogNear: 14, fogFar: 34,
});

const system = (p: number, tall: boolean): Pose => ({
  rx: 0.12, ry: tall ? 0.5 : 0.42 - p * 0.14, rz: tall ? -Math.PI / 2 : 0,
  px: tall ? -0.95 : 0, py: tall ? -1.35 : -0.35, pz: 0,
  cam: 15,
  scale: tall ? 0.46 : 0.82,
  x: (tall ? [-6.1, -3.1, 0, 3.1, 6.1] : [-6.3, -3.15, 0, 3.15, 6.3]),
  tilt: 0, swerve: 0, shaft: 2.6, flow: 12, fogNear: 17, fogFar: 36,
});

const numbers = (p: number, tall: boolean): Pose => ({
  rx: 0, ry: Math.PI / 2, rz: p * 0.35,
  px: 0, py: tall ? 1.3 : 0, pz: 0,
  cam: tall ? 16 : 8.2,
  scale: 1.04,
  x: [-18, 0, 22, 30, 38],
  tilt: 0, swerve: 0, shaft: 0, flow: 24, fogNear: 10, fogFar: tall ? 39 : 31,
});

const approach = (p: number, tall: boolean): Pose => {
  // Hold on each stage, then travel to the next
  const t = clamp01(p) * 4.6;
  const i = Math.min(4, Math.floor(t));
  const s = i === 4 ? 4 : i + smooth(0.5, 0.94, t - i);
  const cam = tall ? 13 : 8.4;
  // Wider than the camera distance, so the last part is always fully past
  const spacing = tall ? 14.5 : 9;
  const scale = tall ? 0.98 : 0.84;
  return {
    rx: 0, ry: Math.PI / 2, rz: 0,
    px: tall ? 0.1 : 2.15, py: tall ? 2.15 : 0.42, pz: spacing * s + (t - i) * 0.3,
    cam, scale,
    x: [0, 1, 2, 3, 4].map((n) => (n * spacing) / scale),
    tilt: -0.55, swerve: 1, shaft: 0, flow: 60, fogNear: cam + 2, fogFar: cam + (tall ? 30 : 24),
  };
};

const contact = (p: number, tall: boolean): Pose => {
  // Beside the question first, then square to the camera and straight at it
  const turn = smooth(0.4, 0.58, p), rush = smooth(0.48, 0.8, p);
  return {
    rx: 0.12 * (1 - turn), ry: lerp(-0.85, -Math.PI / 2, turn), rz: p * 0.4,
    px: tall ? 0 : lerp(3.5, 0, turn), py: tall ? lerp(-1.9, 0, turn) : 0, pz: rush * 3.5,
    cam: tall ? 15 : 11,
    scale: tall ? 0.85 : 1.05,
    x: ASSEMBLED.map((v) => v * (1 + (1 - smooth(0.1, 0.42, p)) * 1.3)),
    tilt: 0, swerve: 0, shaft: 0.5, flow: 9, fogNear: 14, fogFar: 34,
  };
};

export function currentPose(tall: boolean): Pose {
  if (stage.scene === "approach") return approach(stage.approach, tall);
  if (stage.scene === "contact") return contact(stage.contact, tall);
  let pose = hero(stage.hero, tall);
  if (stage.system > 0) pose = mix(pose, system(stage.system, tall), smooth(0, 0.3, stage.system));
  if (stage.numbers > 0) pose = mix(pose, numbers(stage.numbers, tall), smooth(0, 0.22, stage.numbers));
  return pose;
}
