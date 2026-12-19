"use client";
import { useRef } from "react";
import { Play } from "lucide-react";
import { interviews } from "@/content/videos";
import { base } from "@/content/site";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Kinetic } from "@/components/ui/Kinetic";
import { usePlayer } from "@/components/ui/VideoModal";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function Podcasts() {
  const ref = useRef<HTMLElement>(null);
  const play = usePlayer();
  const slide = useRef<ScrollTrigger | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Sideways travel on larger screens; phones get a plain vertical list
    mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
      const track = ref.current!.querySelector<HTMLElement>(".track")!;
      const reel = ref.current!.querySelector<HTMLElement>(".reel")!;
      const distance = () => track.scrollWidth - window.innerWidth;
      // The reel is as tall as the track is wide, so one scroll pixel is one pixel sideways
      const measure = () => reel.style.setProperty("--len", `${distance()}px`);
      measure();
      ScrollTrigger.addEventListener("refreshInit", measure);
      const move = gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: ".reel", start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
      });
      slide.current = move.scrollTrigger!;
      gsap.utils.toArray<HTMLElement>(".episode").forEach((el) => {
        gsap.fromTo(el.querySelector(".episode-tilt"), { rotateY: -34, z: -160 }, { rotateY: 0, z: 0, ease: "none", scrollTrigger: { trigger: el, containerAnimation: move, start: "left 105%", end: "left 48%", scrub: true } });
      });
      return () => { slide.current = null; ScrollTrigger.removeEventListener("refreshInit", measure); };
    });
  }, { scope: ref });

  // Keyboard users tabbing through get the same sideways travel
  const reveal = (i: number) => {
    const t = slide.current;
    if (t) window.scrollTo({ top: t.start + (t.end - t.start) * Math.min(1, (i + 0.6) / interviews.length) });
  };

  return (
    <section id="podcasts" ref={ref} data-opaque className="front overflow-x-clip bg-navy outline-none" aria-labelledby="podcasts-title">
      <div className="reel min-[900px]:motion-safe:h-[calc(100svh+var(--len,240vw))]">
        <div className="min-[900px]:motion-safe:sticky min-[900px]:motion-safe:top-0 min-[900px]:motion-safe:flex min-[900px]:motion-safe:h-svh min-[900px]:motion-safe:items-center">
        <div className="track flex flex-col gap-14 px-5 py-28 min-[900px]:gap-[7vw] min-[900px]:px-[4vw] min-[900px]:motion-safe:w-max min-[900px]:motion-safe:flex-row min-[900px]:motion-safe:items-center min-[900px]:motion-safe:py-0">
          <div className="min-[900px]:w-[44vw] min-[900px]:shrink-0">
            <Kinetic id="podcasts-title" className="type-xl" to={84}>Interviews & conversations</Kinetic>
            <p className="mt-6 max-w-md text-lg text-mist md:text-xl">Long-form talks on performance marketing, work culture and growing a business.</p>
          </div>
          {interviews.map((v, i) => (
            <article key={v.id} className="episode min-[900px]:w-[min(54vw,98svh)] min-[900px]:shrink-0" style={{ perspective: 1200 }}>
              <div className="episode-tilt origin-left">
                <button onClick={() => play(v)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && reveal(i)} data-cursor="Play" aria-label={`Play: ${v.title}`} className="group relative block aspect-video w-full overflow-hidden bg-navy-2">
                  <img src={`${base}/video/${v.id}.webp`} srcSet={`${base}/video/${v.id}-640.webp 640w, ${base}/video/${v.id}.webp 1280w`} sizes="(min-width: 900px) 54vw, 92vw" alt="" width={1280} height={720} loading="lazy" decoding="async" className="size-full object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04]" />
                </button>
                <div className="mt-6 grid gap-x-7 gap-y-4 md:grid-cols-[auto_1.3fr_1fr]">
                  <button onClick={() => play(v)} tabIndex={-1} aria-hidden className="grid size-14 place-items-center rounded-full bg-yellow text-navy transition-transform duration-500 ease-out-expo hover:scale-110 max-md:hidden"><Play fill="currentColor" size={22} /></button>
                  <h3 className="text-2xl font-bold leading-[1.12] md:text-[1.9rem]">{v.title}</h3>
                  <div>
                    <p className="type-small font-semibold text-yellow">{[v.guest, v.series].filter(Boolean).join(", ")}</p>
                    <p className="type-small mt-1.5 text-mist">{v.description}{v.start ? ` Starts at ${clock(v.start)}.` : ""}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
