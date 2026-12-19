"use client";
import { motion, useReducedMotion } from "framer-motion";

/** One line drawing per service. Each shows how that part of the job works. */
type Draw = {
  lines?: string[];
  hot?: string[];
  boxes?: [x: number, y: number, w: number, h: number, hot?: boolean][];
  text?: [x: number, y: number, label: string, anchor?: "start" | "middle" | "end"][];
  alt: string;
};

const node = (x: number, y: number, label: string, w = 112): { b: [number, number, number, number]; t: [number, number, string, "middle"] } =>
  ({ b: [x - w / 2, y - 19, w, 38], t: [x, y + 5, label, "middle"] });
const flow = (...n: ReturnType<typeof node>[]) => ({ boxes: n.map((x) => x.b), text: n.map((x) => x.t) });

const drawings: Record<string, Draw> = {
  google: {
    ...flow(node(210, 40, "Account"), node(58, 170, "Search", 88), node(158, 170, "PMax", 84), node(258, 170, "Display", 88), node(362, 170, "YouTube", 92), node(210, 360, "Conversions", 130)),
    lines: ["M210 59V105", "M58 105H362", "M58 105V151", "M158 105V151", "M258 105V151", "M362 105V151"],
    hot: ["M58 189C58 270 210 250 210 341", "M158 189C158 260 210 260 210 341", "M258 189C258 260 210 260 210 341", "M362 189C362 270 210 250 210 341"],
    alt: "An account splitting into Search, Performance Max, Display and YouTube, all feeding conversions",
  },
  meta: {
    boxes: [[30, 250, 76, 96], [122, 250, 76, 96], [214, 250, 76, 96], [306, 250, 76, 96]],
    lines: ["M40 130a80 80 0 1 0 160 0a80 80 0 1 0 -160 0", "M130 130a80 80 0 1 0 160 0a80 80 0 1 0 -160 0", "M220 130a80 80 0 1 0 160 0a80 80 0 1 0 -160 0", "M44 320l18 -24l14 14l16 -22", "M136 320l18 -24l14 14l16 -22", "M320 320l18 -24l14 14l16 -22"],
    hot: ["M214 250H290V346H214Z", "M228 320l18 -24l14 14l16 -22", "M252 250V206"],
    text: [[82, 136, "Cold", "middle"], [210, 136, "Warm", "middle"], [338, 136, "Ready", "middle"], [206, 384, "Creative tested against each audience", "middle"]],
    alt: "Three overlapping audiences with four creative variations, one picked out",
  },
  leads: {
    lines: ["M40 60H380L270 190V300", "M40 60L150 190V300", "M98 128H322", "M150 190H270"],
    hot: ["M210 300V372", "M196 358L210 374L224 358"],
    text: [[210, 100, "Enquiries", "middle"], [210, 168, "Qualified", "middle"], [210, 250, "Followed up", "middle"], [240, 366, "Customer", "start"]],
    alt: "A funnel from enquiries to qualified to followed up to customer",
  },
  ecommerce: {
    boxes: [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [30 + c * 70, 60 + r * 84, 56, 66, r === 1 && c === 1] as [number, number, number, number, boolean])),
    lines: ["M232 93H262V177", "M232 261H262V177"],
    hot: ["M232 177H310", "M298 165L312 177L298 189", "M318 152H332L346 206H388L398 168H337", "M352 224a5 5 0 1 0 .1 0", "M382 224a5 5 0 1 0 .1 0"],
    text: [[128, 346, "Product feed", "middle"], [360, 264, "Order", "middle"]],
    alt: "A grid of products in a feed, with one leading to an order",
  },
  tracking: {
    ...flow(node(64, 200, "Website", 100), node(206, 110, "Browser", 100), node(206, 290, "Server", 100), node(358, 60, "GA4", 96), node(358, 155, "Google", 96), node(358, 290, "Meta", 96)),
    lines: ["M64 181C64 130 110 110 156 110", "M256 110C290 110 280 60 310 60", "M256 110C290 110 280 155 310 155"],
    hot: ["M64 219C64 270 110 290 156 290", "M256 290H310", "M206 271V250C206 200 358 230 358 174"],
    alt: "Website events travelling by browser and by server to GA4, Google and Meta",
  },
  scaling: {
    lines: ["M40 350H390", "M40 350V40", "M40 300H390"],
    hot: ["M40 330H110V270H180V210H250V140H320V70H380"],
    text: [[54, 56, "Spend", "start"], [386, 322, "Acquisition cost, held", "end"], [386, 376, "Time", "end"]],
    alt: "Spend rising in deliberate steps while the acquisition cost line stays flat",
  },
  landing: {
    boxes: [[40, 50, 140, 290], [236, 50, 140, 290], [56, 280, 70, 24], [252, 130, 108, 34, true]],
    lines: ["M56 76H160", "M56 92H130", "M56 112H164V190H56Z", "M56 212H160", "M56 228H160", "M56 244H140", "M252 180H360", "M252 196H340", "M252 216H360V320H252Z"],
    hot: ["M252 78H360", "M252 98H330", "M192 195H224", "M213 184L226 195L213 206"],
    text: [[110, 372, "Before", "middle"], [306, 372, "After", "middle"]],
    alt: "Two page wireframes. In the second, the headline and button sit together at the top",
  },
  automation: {
    ...flow(node(70, 70, "Campaign", 108), node(210, 200, "CRM", 100), node(350, 70, "Follow-up", 108), node(350, 330, "Sale", 100), node(70, 330, "Feedback", 108)),
    lines: ["M124 70C180 70 210 110 210 181", "M260 200C310 200 350 160 350 89", "M350 89V311"],
    hot: ["M300 330H124", "M138 318L124 330L138 342", "M70 311V89", "M58 103L70 89L82 103"],
    alt: "A loop from campaign to CRM to follow-up to sale, with the result feeding back into the campaign",
  },
};

export function Schematic({ id, className = "" }: { id: string; className?: string }) {
  const still = useReducedMotion();
  const d = drawings[id];
  const draw = (i: number, start = 0) => ({
    initial: still ? (false as const) : { pathLength: 0 }, animate: { pathLength: 1 },
    transition: { duration: 0.75, delay: start + i * 0.045, ease: [0.65, 0, 0.35, 1] as const },
  });
  const fade = (i: number) => ({ initial: still ? (false as const) : { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.2 + i * 0.04 } });
  return (
    <svg viewBox="0 0 420 400" className={className} role="img" aria-label={d.alt} fill="none" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      {d.lines?.map((p, i) => <motion.path key={p} d={p} stroke="#aab4cf" {...draw(i)} />)}
      {d.boxes?.map(([x, y, w, h, hot], i) => (
        <motion.rect key={i} x={x} y={y} width={w} height={h} rx="3" fill={hot ? "#ffe11a" : "#16203d"} stroke={hot ? "#ffe11a" : "#aab4cf"} {...fade(i)} />
      ))}
      {d.hot?.map((p, i) => <motion.path key={p} d={p} stroke="#ffe11a" strokeWidth="3" {...draw(i, 0.35)} />)}
      {id === "meta" && d.lines!.slice(3).map((p, i) => <motion.path key={`c${p}`} d={p} stroke="#aab4cf" {...draw(i, 0.3)} />)}
      {id === "landing" && d.lines!.map((p, i) => <motion.path key={`c${p}`} d={p} stroke="#aab4cf" {...draw(i, 0.3)} />)}
      {d.text?.map(([x, y, t, a], i) => (
        <motion.text key={t} x={x} y={y} textAnchor={a ?? "start"} fill="#f3efe4" stroke="none" fontSize="15.5" fontWeight="600" {...fade(i)}>{t}</motion.text>
      ))}
    </svg>
  );
}
