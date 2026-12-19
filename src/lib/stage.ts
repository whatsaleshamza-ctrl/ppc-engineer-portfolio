/**
 * Shared, non-React state between the scroll scenes and the WebGL engine.
 * Sections write their progress here; the canvas reads it once per frame.
 */
export const stage = {
  hero: 0,
  system: 0,
  numbers: 0,
  approach: 0,
  contact: 0,
  /** Which transparent section is currently on screen */
  scene: "hero" as "hero" | "approach" | "contact",
  /** 0, 1, 2: which statistic the dial is showing */
  stat: 0,
  /** False while an opaque section covers the canvas: rendering stops entirely */
  visible: true,
  pointer: { x: 0, y: 0 },
  /** Callout elements the canvas pins to each engine part */
  labels: [] as (HTMLElement | null)[],
};

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const smooth = (a: number, b: number, n: number) => {
  const t = clamp01((n - a) / (b - a));
  return t * t * (3 - 2 * t);
};
