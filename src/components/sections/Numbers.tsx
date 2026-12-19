"use client";
import { useRef } from "react";
import { stats } from "@/content/system";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { stage } from "@/lib/stage";

/** Looking straight down the shaft: the tracking ring becomes the gauge. */
export function Numbers() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const panels = gsap.utils.toArray<HTMLElement>(".stat");
      const digits = panels.map((p) => p.querySelector<HTMLElement>(".stat-value")!);
      let shown = -1;
      const show = (n: number) => {
        if (n === shown) return;
        const back = n < shown;
        shown = n;
        stage.stat = Math.max(0, n);
        panels.forEach((p, i) => {
          gsap.killTweensOf([p, ...p.children]);
          gsap.to(p, { opacity: i === n ? 1 : 0, duration: i === n ? 0.3 : 0.2 });
          if (i === n) gsap.fromTo(p.children, { y: back ? -50 : 50 }, { y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 });
        });
        if (n < 0) return;
        const c = { v: 0 };
        gsap.to(c, {
          v: stats[n].value, duration: 1.15, ease: "power2.out",
          onUpdate: () => { digits[n].textContent = String(Math.round(c.v)); },
        });
      };
      gsap.set(panels, { opacity: 0 });
      ScrollTrigger.create({ trigger: ".pin", start: "top top", end: "bottom bottom" });
      ScrollTrigger.create({
        trigger: ref.current, start: "top bottom", end: "bottom bottom",
        onUpdate: (s) => {
          stage.numbers = s.progress;
          show(s.progress < 0.2 ? -1 : s.progress < 0.47 ? 0 : s.progress < 0.73 ? 1 : 2);
        },
      });
      return () => { stage.numbers = 0; digits.forEach((d, i) => { d.textContent = String(stats[i].value); }); };
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="front" aria-labelledby="numbers-title">
      <h2 id="numbers-title" className="sr-only">Experience in numbers</h2>
      <div className="pin" style={{ "--len": "2700px" } as React.CSSProperties}><div className="scene">
        <ul className="stack gutter h-full">
          {stats.map((s) => (
            <li key={s.label} className="stat grid h-full place-items-center text-center wide:grid-cols-[1fr_auto_1fr] wide:items-center wide:gap-6 wide:text-left">
              <p className="order-2 max-w-[11ch] text-3xl font-bold leading-[1.02] wide:order-1 wide:text-[clamp(1.8rem,3vw,3rem)] narrow:inset-x-0 narrow:top-[63svh] narrow:mx-auto narrow:max-w-[16ch] narrow:motion-safe:absolute">{s.label}</p>
              <p className="order-1 min-w-[34svh] self-end text-center font-extrabold leading-none text-yellow wide:order-2 wide:self-center wide:min-w-[76svh] narrow:inset-x-0 narrow:top-0 narrow:grid narrow:place-items-center narrow:!text-[9.5rem] narrow:motion-safe:absolute narrow:motion-safe:h-[74svh]" style={{ fontSize: "clamp(9rem, 38svh, 26rem)", letterSpacing: "-0.05em", fontVariantNumeric: "proportional-nums lining-nums" }}>
                <span className="stat-value">{s.value}</span>
              </p>
              <p className="order-3 max-w-[17rem] text-lg text-mist wide:justify-self-end wide:text-xl narrow:inset-x-0 narrow:top-[74svh] narrow:mx-auto narrow:motion-safe:absolute">{s.note}</p>
            </li>
          ))}
        </ul>
      </div></div>
      </section>
  );
}
