"use client";
import { useRef } from "react";
import { industries, markets } from "@/content/markets";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { lockLines } from "@/lib/lockLines";
import { Kinetic } from "@/components/ui/Kinetic";
import { WorldMap } from "./WorldMap";

export function Markets() {
  const ref = useRef<HTMLElement>(null);
  const focus = useRef(-1);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const names = gsap.utils.toArray<HTMLElement>(".market");
      let at = -2;
      const show = (n: number) => {
        if (n === at) return;
        at = n; focus.current = n;
        names.forEach((el, i) => gsap.to(el, { "--w": n === i ? 125 : n < 0 ? 100 : 66, opacity: n < 0 || n === i ? 1 : 0.5, duration: window.innerWidth < 768 ? 0.25 : 0.7, ease: "expo.out", overwrite: true }));
      };
      ScrollTrigger.create({
        trigger: ".pin", start: "top top", end: "bottom bottom",
        onUpdate: (s) => show(s.progress < 0.1 || s.progress > 0.9 ? -1 : Math.min(3, Math.floor((s.progress - 0.1) / 0.2))),
      });
      if (window.innerWidth >= 768) gsap.fromTo(".map-plane", { rotateX: 58, scale: 0.82, y: 120 }, { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top top", scrub: 0.4 } });
      const unlock = gsap.utils.toArray<HTMLElement>(".industry").map((el, i) => {
        if (window.innerWidth < 768) {
          gsap.fromTo(el, { color: "#7f8bab", xPercent: i % 2 ? 12 : 4 }, { color: "#f3efe4", xPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 98%", end: "top 55%", scrub: 0.4 } });
          return () => {};
        }
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 98%", end: "bottom 12%", scrub: 0.4 }, defaults: { ease: "none" } });
        tl.fromTo(el, { "--w": 62, color: "#7f8bab", xPercent: i % 2 ? 14 : 0 }, { "--w": 116, color: "#ffe11a", xPercent: i % 2 ? 5 : 2, duration: 1 })
          .to(el, { "--w": 84, color: "#f3efe4", xPercent: 0, duration: 1 });
        return lockLines(el, 116);
      });
      return () => unlock.forEach((f) => f());
    });
  }, { scope: ref });

  return (
    <section id="markets" ref={ref} data-opaque className="front overflow-x-clip bg-navy" aria-labelledby="markets-title">
      <div className="pin" style={{ "--len": "2600px" } as React.CSSProperties}><div className="scene motion-reduce:min-h-svh">
        <div className="absolute inset-0" style={{ perspective: 1100 }}>
          <div className="map-plane size-full origin-bottom"><WorldMap focus={focus} className="size-full" /></div>
        </div>
        <div className="gutter pointer-events-none relative flex h-full flex-col justify-end gap-5 pb-10 motion-reduce:min-h-svh pt-24 md:gap-7 md:pb-12">
          <h2 id="markets-title" className="max-w-[20rem] text-2xl font-bold leading-tight md:[text-shadow:0_0_18px_#0a1124] md:max-w-md md:text-4xl">Businesses I’ve worked with, across four markets</h2>
          <ul className="flex flex-col gap-x-10 md:flex-row md:flex-wrap md:items-end">
            {markets.map((m) => <li key={m.key} className="market type-lg md:[text-shadow:0_0_18px_#0a1124]" style={{ "--w": 100 } as React.CSSProperties}>{m.name}</li>)}
          </ul>
        </div>
      </div>
      </div>
      <div className="gutter pb-32 pt-24 md:pb-48 md:pt-36">
        <Kinetic as="h3" className="max-w-[22ch] text-2xl font-bold leading-tight md:text-4xl" to={100}>And in industries that rarely have much in common</Kinetic>
        <ul className="mt-12 md:mt-16">
          {industries.map((n) => (
            <li key={n} className="industry type-lg w-fit origin-left py-1.5 !leading-[1.02] md:whitespace-nowrap" style={{ "--w": 84 } as React.CSSProperties}>{n}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
