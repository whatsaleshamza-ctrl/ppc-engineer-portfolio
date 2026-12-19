"use client";
import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { stage } from "@/lib/stage";
import { Engine } from "./Engine";

/** Default export so it can be split into its own chunk and loaded after the text. */
export default function EngineCanvas({ still }: { still: boolean }) {
  const [running, setRunning] = useState(true);
  const [lite] = useState(() => window.innerWidth < 820 || (navigator.hardwareConcurrency ?? 8) <= 4);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      stage.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      stage.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    // Stop the render loop whenever an opaque section covers the canvas
    const check = () => {
      const covered = [...document.querySelectorAll<HTMLElement>("[data-opaque]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 0 && r.bottom >= window.innerHeight;
      });
      stage.visible = !covered;
      setRunning(!covered);
    };
    const timer = window.setInterval(check, 160);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.clearInterval(timer); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <Canvas
      flat
      dpr={[1, lite ? 1.3 : 1.75]}
      frameloop={still ? "demand" : running ? "always" : "never"}
      camera={{ fov: 35, near: 0.1, far: 80, position: [0, 0, 11] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      // Reading shader errors back forces the page to wait for the GPU
      onCreated={({ gl }) => { gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production"; }}
      aria-hidden
    >
      <Engine lite={lite} still={still} />
    </Canvas>
  );
}
