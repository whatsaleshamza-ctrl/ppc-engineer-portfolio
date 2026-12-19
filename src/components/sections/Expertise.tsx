"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/content/expertise";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { lockLines } from "@/lib/lockLines";
import { Kinetic } from "@/components/ui/Kinetic";
import { Schematic } from "./Schematic";

export function Expertise() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".service").forEach((el, i) => {
      ScrollTrigger.create({ trigger: el, start: "top 52%", end: "bottom 52%", onToggle: (s) => s.isActive && setActive(i) });
    });
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      gsap.fromTo(ref.current, { clipPath: "inset(0px 0px 0px 100%)" }, {
        clipPath: "inset(0px 0px 0px 0%)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 15%", scrub: 0.3 },
      });
      const unlock = gsap.utils.toArray<HTMLElement>(".service h3").map((h) => {
        gsap.fromTo(h, { "--w": 66 }, { "--w": 104, ease: "none", scrollTrigger: { trigger: h, start: "top 100%", end: "top 52%", scrub: 0.4 } });
        return lockLines(h, 104);
      });
      return () => unlock.forEach((f) => f());
    });
  }, { scope: ref });

  return (
    <section id="expertise" ref={ref} data-opaque className="paper front outline-none" aria-labelledby="expertise-title">
      <div className="gutter py-28 md:py-40">
        <Kinetic id="expertise-title" className="type-xl max-w-[13ch]">What I work on, and how it fits together</Kinetic>
        <div className="mt-16 grid gap-10 md:mt-28 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[14svh] flex h-[72svh] flex-col justify-between bg-navy p-8 text-paper xl:p-10">
              <div className="relative min-h-0 flex-1">
                <AnimatePresence mode="wait">
                  <motion.div key={active} className="absolute inset-0" exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.18 }}>
                    <Schematic id={services[active].id} className="size-full" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-6 flex gap-1.5" aria-hidden>
                {services.map((s, i) => <span key={s.id} className={`h-1 flex-1 transition-colors duration-300 ${i === active ? "bg-yellow" : "bg-line"}`} />)}
              </div>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:pl-8">
            {services.map((s, i) => (
              <li key={s.id} className={`service border-t-2 border-navy py-10 md:py-14`}>
                <h3 className={`type-lg max-w-[16ch] transition-opacity duration-500 ${i === active ? "" : "lg:opacity-50"}`} style={{ "--w": 104 } as React.CSSProperties}>{s.name}</h3>
                <p className="mt-5 max-w-[36rem] text-lg leading-relaxed md:text-xl md:leading-relaxed">{s.text}</p>
                <p className="mt-4 font-semibold text-ink-soft">{s.tools.join(", ")}</p>
                <div className="mt-8 bg-navy p-5 lg:hidden">
                  <Schematic id={s.id} className="mx-auto max-h-80 w-full" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
