"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // Mobile address bars resize the viewport constantly; don't re-measure for that.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Keep in step with the motion-safe variant in globals.css. Very short screens get the calm layout too. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference) and (min-height: 500px)";
export { gsap, ScrollTrigger, SplitText, useGSAP };
