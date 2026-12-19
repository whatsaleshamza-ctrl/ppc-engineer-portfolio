"use client";
import { useRef } from "react";
import { Play } from "lucide-react";
import { storyVideo } from "@/content/videos";
import { base } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { usePlayer } from "@/components/ui/VideoModal";
import { Magnetic } from "@/components/ui/Magnetic";

export function Film() {
  const ref = useRef<HTMLElement>(null);
  const play = usePlayer();
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".pin", start: "top top", end: "bottom bottom", scrub: 0.5 }, defaults: { ease: "power1.inOut" } });
      tl.fromTo(".film-frame", { clipPath: "inset(24% 30% 24% 30%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0)
        .fromTo(".film-img", { scale: 1.5, xPercent: -26 }, { scale: 1, xPercent: 0, duration: 1 }, 0)
        .fromTo(".film-l1", { xPercent: 34, "--w": 62 }, { xPercent: 0, "--w": 86, duration: 1 }, 0)
        .fromTo(".film-l2", { xPercent: 78, "--w": 62 }, { xPercent: 0, "--w": 86, duration: 1 }, 0)
        .fromTo(".film-l3", { xPercent: 12, "--w": 62 }, { xPercent: 0, "--w": 86, duration: 1 }, 0)
        .fromTo(".film-action", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.72)
        .set({}, {}, 1.35);
    });
  }, { scope: ref });

  const line = { "--w": 86 } as React.CSSProperties;
  return (
    <section id="story-film" ref={ref} data-opaque className="front bg-navy" aria-labelledby="film-title">
      <div className="pin" style={{ "--len": "1700px" } as React.CSSProperties}><div className="scene motion-reduce:!py-0 motion-reduce:min-h-svh">
        <div className="film-frame absolute inset-0 overflow-hidden" data-cursor="Play" onClick={() => play(storyVideo)}>
          <img src={`${base}/video/story-still.webp`} alt="" width={1280} height={720} loading="lazy" decoding="async" className="film-img size-full object-cover object-[80%_40%] wide:object-[100%_30%]" />
          <div className="film-shade absolute inset-0 narrow:bg-[linear-gradient(0deg,#0a1124_0%,#0a1124_46%,transparent_72%)]" />
        </div>
        <div className="gutter pointer-events-none relative flex h-full flex-col justify-end pb-12 motion-reduce:min-h-svh wide:justify-center wide:pb-0">
          <h2 id="film-title" className="type-xl">
            <span className="film-l1 block w-fit" style={line}>The journey</span>{" "}
            <span className="film-l2 block w-fit" style={line}>behind The</span>{" "}
            <span className="film-l3 block w-fit text-yellow" style={line}>PPC Engineer.</span>
          </h2>
          <div className="film-action pointer-events-auto mt-8 flex flex-col items-start gap-6 wide:mt-10">
            <p className="max-w-sm text-lg">{storyVideo.description}</p>
            <Magnetic>
              <button onClick={() => play(storyVideo)} className="btn btn-solid"><Play size={20} fill="currentColor" aria-hidden /><span>Play the film</span></button>
            </Magnetic>
          </div>
        </div>
      </div></div>
      </section>
  );
}
