"use client";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/content/case-studies";
import { base } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Kinetic } from "@/components/ui/Kinetic";

export function CaseStudies() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px) and (min-height: 640px)", () => {
      const wraps = gsap.utils.toArray<HTMLElement>(".sheet-wrap");
      wraps.forEach((w, i) => {
        const sheet = w.querySelector(".sheet");
        if (i > 0) gsap.fromTo(sheet, { rotateX: -28, rotateZ: i % 2 ? 2.5 : -2.5 }, { rotateX: 0, rotateZ: 0, ease: "none", scrollTrigger: { trigger: w, start: "top bottom", end: "top 12%", scrub: 0.3 } });
        if (i < wraps.length - 1) gsap.fromTo(w, { scale: 1, filter: "brightness(1)" }, { scale: 0.92 - (wraps.length - 2 - i) * 0.03, filter: "brightness(0.62)", ease: "none", scrollTrigger: { trigger: wraps[i + 1], start: "top bottom", end: "top 12%", scrub: 0.3 } });
      });
    });
  }, { scope: ref });

  return (
    <section id="case-studies" ref={ref} data-opaque className="front bg-navy-2 outline-none" aria-labelledby="cases-title">
      <div className="gutter pb-32 pt-28 md:pb-44 md:pt-40">
        <div className="grid items-end gap-6 md:grid-cols-12">
          <Kinetic id="cases-title" className="type-xl md:col-span-8">Case studies</Kinetic>
          <p className="max-w-sm text-lg text-mist md:col-span-4">
            {caseStudies.some((c) => c.placeholder)
              ? "Real projects only, with numbers the client has signed off. These sheets are ready and waiting for them."
              : "Real projects, with numbers the client has signed off."}
          </p>
        </div>
        <div className="mt-16 space-y-10 md:mt-24 md:space-y-[30svh]">
          {caseStudies.map((c, i) => (
            <div key={c.slug} className="sheet-wrap origin-top md:sticky" style={{ top: `calc(11svh + ${i * 18}px)`, perspective: 1400 }}>
              <article className="sheet grid md:min-h-[74svh] md:grid-cols-12">
                <div className="flex flex-col justify-between gap-12 p-6 md:col-span-7 md:p-10 lg:p-12">
                  <div>
                    {c.placeholder && <p className="mb-5 w-fit bg-yellow px-3 py-1.5 text-[0.9375rem] font-bold">Template, awaiting approved client data</p>}
                    <h3 className={`type-lg w-fit ${c.placeholder ? "slot px-4 py-3 text-ink-soft" : ""}`} style={{ "--w": 100 } as React.CSSProperties}>{c.client}</h3>
                    <p className="mt-6 max-w-lg text-lg md:text-xl">{c.summary}</p>
                  </div>
                  <dl className="grid grid-cols-3 gap-3 md:gap-5">
                    {c.results.map((r) => (
                      <div key={r.label} className={`flex flex-col-reverse justify-end ${c.placeholder ? "slot p-3 md:p-4" : "border-t-2 border-navy pt-4"}`}>
                        <dt className="type-small mt-2 text-ink-soft">{r.label}{r.period && <span className="block">{r.period}</span>}</dt>
                        <dd className="text-4xl font-extrabold leading-none md:text-6xl">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="flex flex-col border-navy max-md:border-t-2 md:col-span-5 md:border-l-2">
                  <dl className="grid grid-cols-2 border-b-2 border-navy">
                    {[["Industry", c.industry], ["Market", c.market], ["Platforms", c.platforms.join(" and ")]].map(([k, v], n) => (
                      <div key={k} className={`p-5 md:p-7 ${n === 0 ? "border-r-2 border-navy" : ""} ${n === 2 ? "col-span-2 border-t-2 border-navy" : ""}`}>
                        <dt className="type-small text-ink-soft">{k}</dt>
                        <dd className={`mt-1 text-lg font-bold md:text-xl ${c.placeholder && n < 2 ? "slot w-fit px-2 text-ink-soft" : ""}`}>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex-1 p-5 md:p-7">
                    <h4 className="font-bold">The challenge</h4>
                    <p className="mt-2 text-ink-soft">{c.challenge}</p>
                  </div>
                  <a href={`${base}/case-studies/${c.slug}/`} data-cursor="Open" className="group flex min-h-20 items-center justify-between bg-navy px-5 text-lg font-bold text-paper transition-colors hover:bg-yellow hover:text-navy md:px-7">
                    {c.placeholder ? "See the full layout" : "Read the full case study"}
                    <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
