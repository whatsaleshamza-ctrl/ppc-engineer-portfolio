"use client";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { story } from "@/content/story";
import { base } from "@/content/site";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { lockLines } from "@/lib/lockLines";
import { ScrollLink } from "@/components/ui/SmoothScroll";

export function About() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // The paper sheet slides over the machine and squares itself to the edges
      const wide = window.innerWidth >= 768;
      if (wide) gsap.fromTo(ref.current, { clipPath: "inset(0px 7% 0px 7%)" }, {
        clipPath: "inset(0px 0% 0px 0%)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 10%", scrub: true },
      });
      const split = SplitText.create(".ink-in", { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".ink-in", start: "top 78%", end: "bottom 42%", scrub: 0.3 } });

      const unlock = gsap.utils.toArray<HTMLElement>(".chapter h3").map((h) => (wide ? lockLines(h, 108) : () => {}));
      gsap.utils.toArray<HTMLElement>(".chapter").forEach((c) => {
        const flip = c.dataset.flip === "true";
        const frame = c.querySelector(".photo-frame"), img = c.querySelector(".photo-frame img");
        if (frame) {
          gsap.fromTo(frame, { clipPath: flip ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)", rotateY: flip ? 24 : -24 }, {
            clipPath: "inset(0% 0% 0% 0%)", rotateY: 0, ease: "power2.out", scrollTrigger: { trigger: frame, start: "top 92%", end: "top 38%", scrub: 0.5 },
          });
          gsap.fromTo(img, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
        }
        if (wide) gsap.fromTo(c.querySelector("h3"), { "--w": 64 }, { "--w": 108, ease: "none", scrollTrigger: { trigger: c, start: "top 95%", end: "top 35%", scrub: 0.5 } });
        gsap.from(c.querySelectorAll(".chapter-body p"), { y: 44, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: c.querySelector(".chapter-body"), start: "top 85%" } });
      });

      gsap.utils.toArray<HTMLElement>(".result").forEach((r) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: r, start: "top 96%", end: "top 52%", scrub: 0.5 }, defaults: { ease: "none" } });
        tl.fromTo(r.querySelector(".result-rule"), { scaleX: 0 }, { scaleX: 1 }, 0)
          .fromTo(r.querySelector(".result-value"), { "--w": 62 }, { "--w": 112 }, 0);
      });

      const quote = SplitText.create(".pull-quote", { type: "words" });
      gsap.from(quote.words, {
        yPercent: 60, rotateX: -80, opacity: 0, transformOrigin: "50% 100%", stagger: 0.06, ease: "power2.out",
        scrollTrigger: { trigger: ".pull-quote", start: "top 88%", end: "top 35%", scrub: 0.5 },
      });
      return () => { split.revert(); quote.revert(); unlock.forEach((f) => f()); };
    });
  }, { scope: ref });

  const chapters = story.chapters.filter((c) => c.published);
  // Photos alternate sides, whatever text-only chapters sit between them
  const side = (n: number) => chapters.slice(0, n).filter((c) => c.image).length;
  return (
    <section id="about" ref={ref} data-opaque className="paper-grid front text-navy outline-none" aria-labelledby="about-title">
      <div className="gutter py-28 md:py-44">
        <h2 id="about-title" className="text-xl font-bold md:text-2xl">The story behind The PPC Engineer</h2>
        <p className="ink-in type-voice mt-8 max-w-[21ch] text-[clamp(2.3rem,6.2vw,6.4rem)]">{story.opening}</p>
        <p className="mt-10 max-w-md text-xl font-semibold md:ml-[33.33%] md:text-2xl">{story.openingNote}</p>

        <div className="mt-28 space-y-28 md:mt-44 md:space-y-48">
          {chapters.map((c, n) => {
            const i = side(n);
            return (
            <article key={c.heading} data-flip={i % 2 === 1} className="chapter grid items-center gap-10 md:grid-cols-12 md:gap-8" style={{ perspective: 1200 }}>
              {c.image && (
                <div className={`photo-frame overflow-hidden ${i % 2 ? "md:order-2 md:col-span-4 md:col-start-9" : "md:col-span-5"} ${i === 2 ? "md:col-span-4 md:col-start-2" : ""}`}>
                  <img
                    src={`${base}${c.image.src}-full.webp`} srcSet={`${base}${c.image.src}-400.webp 400w, ${base}${c.image.src}-full.webp ${c.image.width}w`}
                    sizes="(min-width: 768px) 38vw, 92vw" width={c.image.width} height={c.image.height} alt={c.image.alt} loading="lazy" decoding="async" className="h-auto w-full"
                  />
                </div>
              )}
              <div className={!c.image ? "md:col-span-12 md:grid md:grid-cols-12 md:items-start md:gap-8" : i % 2 ? "md:order-1 md:col-span-6 md:col-start-2" : "md:col-span-6 md:col-start-7"}>
                <h3 className={`type-lg ${c.image ? "" : "md:col-span-6"}`} style={{ "--w": 108 } as React.CSSProperties}>{c.heading}</h3>
                <div className={`chapter-body max-w-[34rem] space-y-5 ${c.image ? "mt-7" : "mt-7 md:col-span-6 md:col-start-7 md:mt-1"} text-lg leading-relaxed md:text-xl md:leading-relaxed`}>
                  {c.body.map((p) => <p key={p}>{p}</p>)}
                </div>
              </div>
            </article>
            );
          })}
        </div>

        {story.results.length > 0 && (
          <div className="mt-28 md:mt-48">
            <h3 className="text-2xl font-bold leading-tight md:text-4xl">What the work has produced</h3>
            <ul className="mt-8 md:mt-12">
              {story.results.map((r) => (
                <li key={r.text} className="result relative grid items-center gap-x-8 gap-y-2 py-6 md:grid-cols-12 md:py-7">
                  <span className="result-rule absolute inset-x-0 top-0 h-0.5 origin-left bg-navy" aria-hidden />
                  <span className="result-value type-xl whitespace-nowrap md:col-span-6" style={{ "--w": 112 } as React.CSSProperties}>{r.value}</span>
                  <span className="max-w-[26rem] text-xl font-semibold md:col-span-6 md:text-2xl">{r.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t-2 border-navy pt-5 text-ink-soft">Figures as I describe them in <ScrollLink to="story-film" className="link font-semibold text-navy">the film below</ScrollLink>.</p>
          </div>
        )}

        <figure className="mt-32 md:mt-52" style={{ perspective: 900 }}>
          <blockquote className="pull-quote type-voice max-w-[17ch] text-[clamp(2.6rem,8vw,8.4rem)] italic">“{story.quote.text}”</blockquote>
          <figcaption className="mt-8">
            <a href={story.quote.href} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5 font-semibold">{story.quote.source}<ArrowUpRight size={18} aria-hidden /></a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
