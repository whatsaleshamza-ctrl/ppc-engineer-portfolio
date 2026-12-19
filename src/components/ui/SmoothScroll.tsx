"use client";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { base } from "@/content/site";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

type Api = { to: (id: string) => void; stop: () => void; start: () => void };
const Ctx = createContext<Api>({ to: () => {}, stop: () => {}, start: () => {} });
export const useScroll = () => useContext(Ctx);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    const ready = document.fonts?.ready.then(() => ScrollTrigger.refresh());
    void ready;
    if (!matchMedia(MOTION_OK).matches) return;
    const l = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: false });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); l.destroy(); lenis.current = null; };
  }, []);

  const to = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY + Number(el.dataset.offset ?? 0);
    // Resume first: restarting later (when the menu closes) would cancel the journey
    lenis.current?.start();
    if (lenis.current) lenis.current.scrollTo(top, { duration: 1.5, force: true });
    else window.scrollTo({ top });
    history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);
    // Move keyboard focus along with the view
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }, []);
  const stop = useCallback(() => lenis.current?.stop(), []);
  const start = useCallback(() => lenis.current?.start(), []);

  // Arriving from another page with a hash
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => to(id), 450);
    return () => clearTimeout(t);
  }, [to]);

  return <Ctx.Provider value={{ to, stop, start }}>{children}</Ctx.Provider>;
}

/** In-page link that respects pinned scenes and still works without JavaScript. */
export function ScrollLink({ to: id, children, ...rest }: { to: string; children: ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { to } = useScroll();
  return (
    <a
      href={`${base}/#${id}`}
      {...rest}
      onClick={(e) => {
        rest.onClick?.(e);
        if (document.getElementById(id) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); to(id); }
      }}
    >
      {children}
    </a>
  );
}
