"use client";
import { useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { stage } from "@/lib/stage";
import { Magnetic } from "@/components/ui/Magnetic";
import { ScrollLink } from "@/components/ui/SmoothScroll";

/** Server-rendered words, CSS entrance: the headline never waits for JavaScript. */
const Words = ({ text, start }: { text: string; start: number }) => (
  <>
    {text.split(" ").map((w, i) => (
      <span key={i}>
        <span className="rise" style={{ "--i": start + i } as React.CSSProperties}><span>{w}</span></span>{" "}
      </span>
    ))}
  </>
);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      ScrollTrigger.create({ trigger: ref.current, start: "top top", end: "bottom top", onUpdate: (s) => { stage.hero = s.progress; } });
      // The claim that doesn't matter compresses. The one that does expands.
      const scrub = { trigger: ref.current, start: "top top", end: "bottom 15%", scrub: 0.5 };
      gsap.fromTo(".not-this", { "--w": 74 }, { "--w": 62, opacity: 0.25, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(".but-this", { "--w": 88 }, { "--w": () => (window.innerWidth < 768 ? 98 : 125), ease: "none", scrollTrigger: scrub });
      gsap.to(".hero-foot", { y: -70, ease: "none", scrollTrigger: scrub });
      return () => { stage.hero = 0; };
    });
  }, { scope: ref });

  return (
    <section id="home" ref={ref} className="relative outline-none">
      <div className="gutter flex min-h-svh flex-col justify-end pb-8 pt-28 md:pb-10">
        <h1 className="type-mega max-md:!text-[clamp(2.6rem,15.6vw,6.5rem)]">
          <span className="not-this behind block whitespace-nowrap text-mist max-md:!z-[2]" style={{ "--w": 74, fontWeight: 500 } as React.CSSProperties}>
            <span className="block"><Words text="I don’t just" start={0} /></span>
            <span className="block"><Words text="run ads." start={3} /></span>
          </span>
          <span className="but-this front block whitespace-nowrap" style={{ "--w": 88 } as React.CSSProperties}>
            <span className="block"><Words text="I engineer" start={5} /></span>
            <span className="block text-yellow"><Words text="growth." start={7} /></span>
          </span>
        </h1>

        <div className="hero-foot front mt-7 flex flex-col gap-6 md:mt-9 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <p className="fade-up max-w-[35rem] text-base leading-relaxed sm:text-[1.0625rem] md:text-xl md:leading-relaxed">
            I’m Hamza Yaqoob, The PPC Engineer. With 11 years of hands-on experience in Google and Meta advertising, I help businesses turn advertising spend into measurable growth across the UK, USA, Canada and the Middle East.
          </p>
          <div className="fade-up flex shrink-0 flex-wrap gap-2.5 md:gap-3">
            <Magnetic><ScrollLink to="contact" className="btn btn-solid"><span>Let’s Talk Growth</span><ArrowRight size={20} aria-hidden /></ScrollLink></Magnetic>
            <Magnetic><ScrollLink to="case-studies" className="btn btn-line on-dark bg-navy/60"><span>Explore My Work</span></ScrollLink></Magnetic>
          </div>
        </div>
        <div className="fade-up front mt-7 flex items-center justify-between border-t border-line pt-4 text-[0.875rem] text-mist md:mt-9">
          <p>11 years experience · Google Ads · Meta Ads · International markets</p>
          <ArrowDown size={18} className="motion-safe:animate-bounce max-md:hidden" aria-hidden />
        </div>
      </div>
    </section>
  );
}
