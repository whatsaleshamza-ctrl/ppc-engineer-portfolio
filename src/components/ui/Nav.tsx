"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { nav, site } from "@/content/site";
import { Magnetic } from "./Magnetic";
import { ScrollLink, useScroll } from "./SmoothScroll";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const { stop, start } = useScroll();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 300); last = y; }
      setSolid(y > 40);
      let current = "home";
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) { start(); return; }
    stop();
    document.body.style.overflow = "hidden";
    const links = () => [toggle.current!, ...menu.current!.querySelectorAll<HTMLElement>("a")];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (e.key === "Tab") {
        const l = links(), first = l[0], lastEl = l[l.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, start, stop]);

  return (
    <header>
      <motion.div
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid && !open ? "bg-navy" : ""}`}
        animate={{ y: hidden && !open ? "-105%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onFocus={() => setHidden(false)}
      >
        <div className="gutter flex h-[4.75rem] items-center justify-between gap-6 text-paper">
          <ScrollLink to="home" className="flex items-center gap-3 font-bold leading-none" onClick={() => setOpen(false)}>
            <Mark />
            <span className="whitespace-nowrap text-[1.0625rem]">{site.name}<span className="block pt-1 text-[0.8125rem] font-normal text-mist">{site.title}</span></span>
          </ScrollLink>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <ScrollLink key={n.id} to={n.id} aria-current={active === n.id ? "true" : undefined} className="relative py-2 text-[0.9875rem] font-medium">
                {n.label}
                {active === n.id && <motion.span layoutId="nav-mark" className="absolute inset-x-0 bottom-0 h-[3px] bg-yellow" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              </ScrollLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Magnetic><ScrollLink to="contact" onClick={() => setOpen(false)} className="btn btn-solid !min-h-11 !px-5 !text-[0.9875rem]">Let’s Talk</ScrollLink></Magnetic>
            <button
              ref={toggle} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-[3px] border-[1.5px] border-current lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <motion.span className="absolute inset-x-0 top-0 h-[2px] bg-current" animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }} />
                <motion.span className="absolute inset-x-0 bottom-0 h-[2px] bg-current" animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }} />
              </span>
            </button>
          </div>
        </div>
      </motion.div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu" ref={menu}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-navy-2 px-5 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
          >
            <nav aria-label="Mobile">
              {nav.map((n, i) => (
                <span key={n.id} className="block overflow-clip">
                  <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ delay: 0.12 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                    <ScrollLink to={n.id} onClick={() => setOpen(false)} className="type-lg flex items-center justify-between border-b border-line py-3.5" style={{ "--w": 84 } as React.CSSProperties}>
                      {n.label}<ArrowRight aria-hidden className="text-yellow" />
                    </ScrollLink>
                  </motion.span>
                </span>
              ))}
            </nav>
            <p className="pt-8 text-mist">UK, USA, Canada and the Middle East</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Mark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden>
      <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="5.2 2.915" />
      <path d="M13 26V10.500h6.200a5 5 0 0 1 0 10H13" fill="none" stroke="#ffe11a" strokeWidth="3.6" />
    </svg>
  );
}
