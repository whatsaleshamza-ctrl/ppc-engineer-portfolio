"use client";
import { ScrollTrigger, SplitText } from "./gsap";

/**
 * Width-axis animation would re-wrap a headline mid-scroll and shift every
 * pinned scene below it. This measures the line breaks at the widest setting
 * and holds them there, so only the letters move.
 */
export function lockLines(el: HTMLElement, widest: number, type = "lines", onFirst?: (s: SplitText) => void) {
  let split: SplitText | undefined;
  let live = true;
  let width = 0;
  const build = () => {
    split?.revert();
    const now = el.style.getPropertyValue("--w");
    el.style.setProperty("--w", String(widest));
    split = SplitText.create(el, { type, linesClass: "locked-line", ...(type.includes("words") ? { mask: "words" as const } : {}) });
    split.masks.forEach((m) => m.classList.add("kinetic-mask"));
    el.style.setProperty("--w", now);
  };
  let timer: ReturnType<typeof setTimeout>;
  const onResize = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(() => { if (live) { build(); ScrollTrigger.refresh(); } }, 180);
  };
  document.fonts.ready.then(() => {
    if (!live) return;
    width = window.innerWidth;
    build();
    onFirst?.(split!);
    window.addEventListener("resize", onResize);
  });
  return () => { live = false; clearTimeout(timer); window.removeEventListener("resize", onResize); split?.revert(); };
}
