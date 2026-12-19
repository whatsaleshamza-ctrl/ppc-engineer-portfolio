"use client";
import { useRef, type ElementType } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { lockLines } from "@/lib/lockLines";

/**
 * A headline that is machined into place: characters rise out of a mask, then
 * the whole line widens along the font's width axis as you scroll.
 */
export function Kinetic({ as: Tag = "h2", children, className = "", from = 66, to = 112, id }: {
  as?: ElementType; children: string; className?: string; from?: number; to?: number; id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const unlock = lockLines(el, to, "lines,words,chars", (split) => {
        gsap.from(split.chars, {
          yPercent: 115, rotate: 8, duration: 1.05, ease: "expo.out", stagger: { amount: 0.45 },
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      // Re-shaping glyphs every frame is too much for phones; they keep the reveal
      if (window.innerWidth >= 768) gsap.fromTo(el, { "--w": from }, { "--w": to, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: 0.6 } });
      return unlock;
    });
  }, { scope: ref });
  return <Tag ref={ref} id={id} className={className} style={{ "--w": to } as React.CSSProperties}>{children}</Tag>;
}
