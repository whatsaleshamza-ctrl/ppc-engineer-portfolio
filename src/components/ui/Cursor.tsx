"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

/** A label that follows the pointer over anything with data-cursor. The real cursor stays. */
export function Cursor() {
  const [label, setLabel] = useState("");
  const x = useSpring(useMotionValue(0), { stiffness: 500, damping: 38, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 500, damping: 38, mass: 0.5 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX); y.set(e.clientY);
      setLabel((e.target as Element | null)?.closest?.<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  return (
    <motion.div className="cursor" style={{ x, y }} aria-hidden>
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            className="absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center size-24 rounded-full bg-yellow text-navy font-bold"
            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 380, damping: 26 }}
          >{label}</motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
