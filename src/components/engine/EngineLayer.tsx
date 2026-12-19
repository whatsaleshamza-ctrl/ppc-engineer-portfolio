"use client";
import dynamic from "next/dynamic";
import { MOTION_OK } from "@/lib/gsap";
import { Component, useEffect, useState, type ReactNode } from "react";

const EngineCanvas = dynamic(() => import("./EngineCanvas"), { ssr: false });

/** If WebGL is missing, the page still works: the engine just isn't drawn. */
class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

const hasWebGL = () => {
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
};

export function EngineLayer() {
  const [mode, setMode] = useState<"wait" | "run" | "still" | "off">("wait");

  useEffect(() => {
    const start = () => setMode(!hasWebGL() ? "off" : matchMedia(MOTION_OK).matches ? "run" : "still");
    // Let the headline paint first
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 900 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className={`engine-layer ${mode === "still" ? "is-still" : ""}`} aria-hidden>
      {(mode === "run" || mode === "still") && <Guard><EngineCanvas still={mode === "still"} /></Guard>}
    </div>
  );
}
