"use client";
import { useRef } from "react";
import { stages } from "@/content/system";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { stage } from "@/lib/stage";
import { Kinetic } from "@/components/ui/Kinetic";

/** A flight through the engine: five stages, five parts passing the camera. */
export function Approach() {
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const panels = gsap.utils.toArray<HTMLElement>(".stage-panel");
      const nodes = gsap.utils.toArray<HTMLElement>(".stage-node");
      // Timeline units match the camera in pose.ts: one per stage, 4.6 in total
      const tl = gsap.timeline({
        defaults: { ease: "power1.in" },
        scrollTrigger: {
          trigger: ".pin", start: "top top", end: "bottom bottom", scrub: true,
          onUpdate: (s) => {
            stage.approach = s.progress;
            const at = Math.min(4, Math.floor(s.progress * 4.6 + 0.2));
            nodes.forEach((n, i) => n.toggleAttribute("data-on", i <= at));
            panels.forEach((p, i) => p.toggleAttribute("data-live", i === at));
          },
        },
      });
      trigger.current = tl.scrollTrigger!;
      panels.forEach((p, i) => {
        const rows = p.querySelectorAll(".row"), num = p.querySelector(".num");
        if (i > 0) {
          tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.1 }, i - 0.14)
            .fromTo(rows, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.2, stagger: 0.04, ease: "power2.out" }, i - 0.14)
            .fromTo(num, { xPercent: -6, "--w": 62 }, { xPercent: 0, "--w": 125, duration: 0.3, ease: "power2.out" }, i - 0.14);
        }
        if (i < 4) tl.to(rows, { yPercent: -50, opacity: 0, duration: 0.18, stagger: 0.03 }, i + 0.52).to(p, { opacity: 0, duration: 0.08 }, i + 0.7);
      });
      tl.set({}, {}, 4.6);
      tl.fromTo(".rail-fill", { scaleX: 0 }, { scaleX: 1, duration: 4, ease: "none" }, 0);

      ScrollTrigger.create({
        trigger: ref.current, start: "top bottom", end: "bottom top",
        onToggle: (s) => { stage.scene = s.isActive ? "approach" : "hero"; },
      });
      return () => { stage.approach = 0; stage.scene = "hero"; };
    });
  }, { scope: ref });

  const jump = (i: number) => {
    const t = trigger.current;
    if (t) window.scrollTo({ top: t.start + ((t.end - t.start) * (i + 0.2)) / 4.6, behavior: "smooth" });
  };

  return (
    <section id="approach" ref={ref} className="front" aria-labelledby="approach-title">
      <div className="gutter flex min-h-[70svh] items-end pb-10 pt-32">
        <Kinetic id="approach-title" className="type-xl max-w-[12ch]" to={84}>The engineering behind PPC</Kinetic>
      </div>
      <div className="pin" style={{ "--len": "5200px" } as React.CSSProperties}><div className="scene">
        <ol className="stack gutter h-full">
          {stages.map((s, i) => (
            <li key={s.name} className="stage-panel flex flex-col justify-end motion-safe:pb-32 wide:justify-center wide:motion-safe:pb-16">
              <span className="num type-mega outline-type block !leading-[0.8] narrow:!text-[6rem]" style={{ "--w": 125 } as React.CSSProperties} aria-hidden>0{i + 1}</span>
              <h3 className="row type-xl mt-4" style={{ "--w": 88 } as React.CSSProperties}>{s.name}</h3>
              <p className="row mt-5 max-w-[27rem] text-lg leading-relaxed wide:text-xl wide:leading-relaxed">{s.text}</p>
              <p className="row mt-5 w-fit border-l-[3px] border-yellow pl-4 font-semibold text-yellow">{s.output}</p>
            </li>
          ))}
        </ol>
        <div className="motion-only gutter absolute inset-x-0 bottom-8">
          <div className="relative">
            <div className="absolute inset-x-0 top-[7px] h-[2px] bg-line"><div className="rail-fill h-full origin-left bg-yellow" /></div>
            <div className="relative flex justify-between">
              {stages.map((s, i) => (
                <button key={s.name} onClick={() => jump(i)} aria-label={`Go to stage ${i + 1}, ${s.name}`}
                  className="stage-node group flex min-h-11 min-w-8 flex-col items-center gap-3 text-[0.9375rem] font-medium text-mist first:items-start last:items-end data-on:text-paper">
                  <span className="size-4 rotate-45 border-2 border-line bg-navy transition-colors duration-300 group-data-on:border-yellow group-data-on:bg-yellow" />
                  <span className="narrow:hidden">{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div></div>
      </section>
  );
}
