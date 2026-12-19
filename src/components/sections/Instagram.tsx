"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { posts, postUrl, type Post } from "@/content/instagram";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Kinetic } from "@/components/ui/Kinetic";

/**
 * The headline and link always render, so a blocked embed still leaves a
 * useful card. Instagram's own player loads only when the card comes near.
 */
function PostCard({ post }: { post: Post }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!near || loaded) return;
    const t = setTimeout(() => setSlow(true), 9000);
    return () => clearTimeout(t);
  }, [near, loaded]);

  return (
    <article className="group">
      <div ref={ref} className="relative h-[34rem] overflow-hidden bg-navy transition-transform duration-700 ease-out-expo group-hover:-translate-y-2">
        <div className="absolute inset-0 flex flex-col justify-between p-6 text-paper" aria-hidden={loaded}>
          <p className="type-voice text-3xl">{post.headline}</p>
          {slow && !loaded && <a href={postUrl(post)} target="_blank" rel="noreferrer" className="btn btn-solid w-fit">See it on Instagram</a>}
        </div>
        {near && (
          <iframe
            src={`${postUrl(post)}embed/`} title={`Instagram post: ${post.headline}`} scrolling="no" allow="encrypted-media; picture-in-picture" allowFullScreen
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 size-full bg-white transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
      <p className="mt-5 font-semibold text-ink-soft">{post.topic}</p>
      <h3 className="mt-1 text-xl font-bold leading-snug md:text-2xl">{post.headline}</h3>
      <a href={postUrl(post)} target="_blank" rel="noreferrer" className="link mt-3 inline-flex items-center gap-1.5 font-semibold">Open on Instagram<span className="sr-only">: {post.headline}</span><ArrowUpRight size={18} aria-hidden /></a>
    </article>
  );
}

export function Instagram() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
      [0, -110, 60].forEach((y, i) => {
        gsap.fromTo(`.ig-col-${i}`, { y: 110 + y * -0.4 }, { y, ease: "none", scrollTrigger: { trigger: ".ig-grid", start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
      });
    });
  }, { scope: ref });

  const columns = [0, 1, 2].map((c) => posts.filter((_, i) => i % 3 === c));
  return (
    <section id="insights" ref={ref} data-opaque className="paper-grid front text-navy" aria-labelledby="insights-title">
      <div className="gutter pb-32 pt-28 md:pb-52 md:pt-40">
        <Kinetic id="insights-title" className="type-xl max-w-[12ch]">I share what I’m learning</Kinetic>
        <div className="ig-grid mt-16 grid gap-x-8 gap-y-16 md:mt-28 md:grid-cols-2 lg:grid-cols-3">
          {columns.map((c, i) => (
            <div key={i} className={`ig-col-${i} space-y-16`}>
              {c.map((p) => <PostCard key={p.code} post={p} />)}
              {i === 2 && (
                <a href={site.social.instagram} target="_blank" rel="noreferrer" className="group flex min-h-64 flex-col justify-between bg-yellow p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-2">
                  <ArrowUpRight size={44} aria-hidden className="self-end transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1.5" />
                  <span><span className="block text-3xl font-extrabold leading-none">@theppcengineer</span><span className="mt-2 block text-lg">Follow along on Instagram</span></span>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
