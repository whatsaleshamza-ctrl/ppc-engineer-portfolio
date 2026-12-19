"use client";
import { useEffect, useRef, type RefObject } from "react";
import { MOTION_OK } from "@/lib/gsap";
import dots from "@/content/world-dots.json";

type Key = "uk" | "us" | "ca" | "me";
const KEYS: Key[] = ["uk", "us", "ca", "me"];

/** Centre of a region's dots, so the camera always lands on it */
const centre = (set: number[]): [number, number] => {
  let x = 0, y = 0;
  for (let i = 0; i < set.length; i += 2) { x += set[i]; y += set[i + 1]; }
  return [x / (set.length / 2), y / (set.length / 2)];
};
const VIEWS: Record<Key | "all", [number, number, number]> = {
  all: [500, 265, 1], uk: [...centre(dots.uk), 3.4], us: [...centre(dots.us), 2], ca: [...centre(dots.ca), 1.9], me: [...centre(dots.me), 3],
};

/** `focus`: -1 shows everything, 0 to 3 zooms into one region. */
export function WorldMap({ focus, className = "" }: { focus: RefObject<number>; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const still = !matchMedia(MOTION_OK).matches;
    let w = 0, h = 0, mid = 0.5, raf = 0, on = false;
    const v = { x: 500, y: 265, z: 1 };
    const heat: Record<Key, number> = { uk: 1, us: 1, ca: 1, me: 1 };

    // One pre-drawn dot per colour, stamped thousands of times: far cheaper than arcs
    const sprite = (colour: string) => {
      const c = document.createElement("canvas"), x = c.getContext("2d")!;
      c.width = c.height = 32;
      x.fillStyle = colour; x.arc(16, 16, 15, 0, 6.2832); x.fill();
      return c;
    };
    const dim = sprite("#35436a"), lit = sprite("#ffe11a");
    const paint = (set: number[], s: number, r: number, dot: HTMLCanvasElement) => {
      for (let i = 0; i < set.length; i += 2) {
        const x = w / 2 + (set[i] - v.x) * s, y = h * mid + (set[i + 1] - v.y) * s;
        if (x < -9 || y < -9 || x > w + 9 || y > h + 9) continue;
        ctx.drawImage(dot, x - r, y - r, r * 2, r * 2);
      }
    };

    // Phones draw each layer once, then only move the finished pictures
    type Layer = { img: HTMLCanvasElement; x: number; y: number; w: number; h: number };
    const bake = (sets: number[][], dot: HTMLCanvasElement, radius: number): Layer => {
      const all = sets.flat(), xs = all.filter((_, i) => i % 2 === 0), ys = all.filter((_, i) => i % 2 === 1), q = 2.4, pad = 4;
      const x = Math.min(...xs) - pad, y = Math.min(...ys) - pad, lw = Math.max(...xs) + pad - x, lh = Math.max(...ys) + pad - y;
      const img = document.createElement("canvas"), c = img.getContext("2d")!;
      img.width = lw * q; img.height = lh * q;
      for (let i = 0; i < all.length; i += 2) c.drawImage(dot, (all[i] - x - radius) * q, (all[i + 1] - y - radius) * q, radius * 2 * q, radius * 2 * q);
      return { img, x, y, w: lw, h: lh };
    };
    let baked: { base: Layer; lit: Record<Key, Layer> } | null = null;
    const place = (l: Layer, s: number) => ctx.drawImage(l.img, w / 2 + (l.x - v.x) * s, h * mid + (l.y - v.y) * s, l.w * s, l.h * s);
    let settled = false;
    const frame = () => {
      const f = focus.current ?? -1, k = still ? 1 : 0.075;
      const [tx, ty, tz] = VIEWS[f < 0 ? "all" : KEYS[f]];
      const moving = Math.abs(tx - v.x) + Math.abs(ty - v.y) + Math.abs(tz - v.z) * 100 > 0.05 || KEYS.some((key, i) => Math.abs((f < 0 || f === i ? 1 : 0) - heat[key]) > 0.01);
      if (!moving && settled) { raf = on && !still ? requestAnimationFrame(frame) : 0; return; }
      settled = !moving;
      v.x += (tx - v.x) * k; v.y += (ty - v.y) * k; v.z += (tz - v.z) * k;
      const base = Math.max(w / 1000, Math.min(h / 520, (w / 1000) * 1.5));
      const s = base * v.z, r = Math.max(0.9, 1.75 * base) * Math.pow(v.z, 0.82);
      ctx.clearRect(0, 0, w, h);
      if (w < 768) baked ??= {
        base: bake([dots.land, dots.uk, dots.us, dots.ca, dots.me], dim, 1.9),
        lit: { uk: bake([dots.uk], lit, 2.3), us: bake([dots.us], lit, 2.3), ca: bake([dots.ca], lit, 2.3), me: bake([dots.me], lit, 2.3) },
      };
      else baked = null;
      if (baked) place(baked.base, s); else paint(dots.land, s, r, dim);
      KEYS.forEach((key, i) => {
        heat[key] += ((f < 0 || f === i ? 1 : 0) - heat[key]) * Math.min(1, k * 1.4);
        if (!baked) paint(dots[key], s, r, dim);
        ctx.globalAlpha = heat[key];
        if (baked) place(baked.lit[key], s); else paint(dots[key], s, r * (1 + heat[key] * 0.18), lit);
        ctx.globalAlpha = 1;
      });
      // Survey lines crossing on the region in view
      const a = Math.max(0, Math.min(1, (v.z - 1.2) * 1.2)) * 0.5;
      if (a > 0.01) {
        ctx.strokeStyle = `rgba(255,225,26,${a})`; ctx.lineWidth = 1;
        const cx = Math.round(w / 2 + (tx - v.x) * s) + 0.5, cy = Math.round(h * mid + (ty - v.y) * s) + 0.5;
        ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
      }
      raf = on && !still ? requestAnimationFrame(frame) : 0;
    };
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, canvas.clientWidth < 768 ? 1.25 : 2);
      w = canvas.clientWidth; h = canvas.clientHeight; mid = w < h ? 0.37 : 0.44; // leave room for the captions below
      canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      settled = false;
      if (!raf) frame();
    };
    const ro = new ResizeObserver(size); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) frame(); });
    io.observe(canvas);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [focus]);
  return <canvas ref={ref} className={className} role="img" aria-label="Dotted world map highlighting the UK, the USA, Canada and the Middle East" />;
}
