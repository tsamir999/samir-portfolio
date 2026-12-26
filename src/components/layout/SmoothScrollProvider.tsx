"use client";

import { MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { useReducedMotionPreference } from "@/lib/hooks";
import { registerLenis } from "@/lib/scroll";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    // Read directly: the hook still reports false during the first effect pass.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.1 });
    const update = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    registerLenis(lenis);

    return () => {
      registerLenis(null);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, [reduced]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
