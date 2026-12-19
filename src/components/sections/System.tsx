"use client";
import { useRef } from "react";
import { systemParts } from "@/content/system";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { stage } from "@/lib/stage";
import { Kinetic } from "@/components/ui/Kinetic";

/** The exploded view. The canvas pins each callout to its moving part. */
export function System() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".pin", start: "top top", end: "bottom bottom", scrub: 0.4 },
        defaults: { ease: "none" },
      });
      tl.set({}, {}, 1);
      gsap.utils.toArray<HTMLElement>(".callout-body").forEach((el, i) => {
        const at = 0.26 + i * 0.1;
        tl.fromTo(el.querySelector(".leader"), { scaleY: 0 }, { scaleY: 1, duration: 0.07 }, at)
          .fromTo(el.querySelectorAll(".callout-text > *"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.07, stagger: 0.02 }, at + 0.04);
      });
      tl.to(".callout-body, .system-head", { opacity: 0, duration: 0.07 }, 0.93);
      ScrollTrigger.create({ trigger: ref.current, start: "top bottom", end: "bottom bottom", onUpdate: (s) => { stage.system = s.progress; } });
      return () => { stage.system = 0; };
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="front" aria-labelledby="system-title">
      <div className="pin" style={{ "--len": "2600px" } as React.CSSProperties}><div className="scene">
        <div className="system-head gutter pt-24">
          <Kinetic id="system-title" className="type-lg max-w-[18ch]" to={112}>I build the system behind the ads.</Kinetic>
          <p className="mt-5 max-w-[30rem] text-mist wide:text-lg">Five parts, one shaft. If one of them slips, the rest spin for nothing.</p>
        </div>
        <ul className="motion-reduce:px-[var(--gutter)] motion-reduce:mt-12 motion-reduce:grid motion-reduce:gap-8 motion-reduce:wide:grid-cols-5">
          {systemParts.map((p, i) => (
            <li key={p.name} ref={(el) => { stage.labels[i] = el; }} className="callout motion-safe:absolute motion-safe:left-0 motion-safe:top-0 motion-safe:will-change-transform">
              <div className="callout-body motion-safe:absolute narrow:motion-safe:left-[23vw] narrow:motion-safe:w-[46vw] narrow:motion-safe:-translate-y-1/2 wide:motion-safe:top-[18svh]">
                <span className="leader motion-only block narrow:hidden" style={{ height: i % 2 ? "14svh" : "4svh", "--from": "top" } as React.CSSProperties} aria-hidden />
                <div className="callout-text wide:pt-3">
                  <h3 className="text-[1.0625rem] font-bold leading-tight text-yellow wide:text-xl">{p.name}</h3>
                  <p className="type-small mt-1.5 text-paper">{p.note}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div></div>
      </section>
  );
}
