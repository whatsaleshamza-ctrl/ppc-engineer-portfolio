"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { embedUrl, watchUrl, type Video } from "@/content/videos";
import { useScroll } from "./SmoothScroll";

const Ctx = createContext<(v: Video) => void>(() => {});
export const usePlayer = () => useContext(Ctx);

export function VideoProvider({ children }: { children: ReactNode }) {
  const [video, setVideo] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { stop, start } = useScroll();
  const close = useCallback(() => setVideo(null), []);

  useEffect(() => {
    const d = dialog.current!;
    if (video) {
      if (!d.open) d.showModal(); // native dialog: traps focus and restores it on close
      stop();
    } else start();
  }, [video, stop, start]);

  return (
    <Ctx.Provider value={setVideo}>
      {children}
      <dialog
        ref={dialog}
        aria-label={video?.title ?? "Video player"}
        className="m-0 h-dvh w-dvw max-h-none max-w-none bg-transparent p-0 text-paper backdrop:bg-transparent"
        onCancel={(e) => { e.preventDefault(); close(); }}
        data-lenis-prevent
      >
        <AnimatePresence onExitComplete={() => dialog.current?.close()}>
          {video && (
            <motion.div
              key={video.id}
              className="absolute inset-0 grid place-items-center bg-navy/95 p-4 md:p-10"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
              onClick={(e) => e.target === e.currentTarget && close()}
            >
              <motion.div
                className="w-full max-w-[min(72rem,calc((100dvh-13rem)*1.777))]"
                initial={{ clipPath: "inset(48% 0% 48% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ clipPath: "inset(48% 0% 48% 0%)" }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-4 flex items-start justify-between gap-6">
                  <p className="text-lg font-semibold leading-snug md:text-2xl">{video.title}</p>
                  <button onClick={close} aria-label="Close video" className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow text-navy transition-transform hover:rotate-90"><X /></button>
                </div>
                <iframe
                  className="aspect-video w-full bg-black"
                  src={embedUrl(video)}
                  title={video.title}
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                <a href={watchUrl(video)} target="_blank" rel="noreferrer" className="link mt-4 inline-flex items-center gap-1.5">
                  Not playing? Watch on YouTube <ArrowUpRight size={18} aria-hidden />
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </Ctx.Provider>
  );
}
