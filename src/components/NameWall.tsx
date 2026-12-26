"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { EASE } from "@/lib/utils";

const HEAVY = 850;
const LIGHT = 140;
/** Pointer distance (px) at which a letter stops reacting. */
const REACH = 320;

/** The giant name. Letters breathe at rest and thin out as the pointer passes. */
export function NameWall({ name, play }: { name: string; play: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = [...element.querySelectorAll<HTMLElement>("[data-letter]")];
    const weights = letters.map(() => HEAVY);
    const pointer = { x: -1e4, y: -1e4 };
    let frame = 0;

    const tick = (now: number) => {
      // Read every position first, then write, to avoid layout thrash.
      const centres = letters.map((letter) => {
        const rect = letter.getBoundingClientRect();
        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      });
      centres.forEach((centre, index) => {
        const near = Math.max(0, 1 - Math.hypot(pointer.x - centre.x, (pointer.y - centre.y) * 0.5) / REACH);
        const breathe = Math.sin(now / 900 - index * 0.8) * 50;
        const target = HEAVY + breathe - near * (HEAVY - LIGHT);
        weights[index] += (target - weights[index]) * 0.12;
        letters[index].style.fontVariationSettings = `"wght" ${Math.round(weights[index])}`;
      });
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    // Only animate while the name is on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    visibility.observe(element);
    window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={root}>
      <p className="sr-only">{name}</p>
      <div aria-hidden="true" className="flex w-full justify-center select-none">
        {[...name.toUpperCase()].map((letter, index) => (
          <span key={index} className="flex flex-1 justify-center overflow-hidden">
            <motion.span
              className="hero-reveal block"
              initial={{ y: "105%" }}
              animate={play ? { y: "0%" } : undefined}
              transition={{ delay: index * 0.08, duration: 1, ease: EASE }}
            >
              <span data-letter className="name-letter block">
                {letter}
              </span>
            </motion.span>
          </span>
        ))}
      </div>
    </div>
  );
}
