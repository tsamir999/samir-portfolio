"use client";

import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, type PointerEvent } from "react";
import { ChromaWaves } from "@/components/ChromaWaves";
import { NameWall } from "@/components/NameWall";
import { ChromeCross } from "@/components/ui/ChromeCross";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { VaporType } from "@/components/VaporType";
import { ACTIVE_TEMPLATE, TEMPLATES } from "@/config/templates";
import { PROFILE } from "@/data/portfolio";
import { useIsReady } from "@/lib/hooks";
import { handleAnchor } from "@/lib/scroll";
import { EASE } from "@/lib/utils";

export function Hero() {
  const ready = useIsReady();
  const section = useRef<HTMLElement>(null);
  const centre = useRef<HTMLDivElement>(null);
  const firstName = PROFILE.name.split(" ")[0];
  const { backdrop } = TEMPLATES[ACTIVE_TEMPLATE];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(centre.current, {
        yPercent: 22,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => media.revert();
  }, []);

  // The ember glow trails the pointer.
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--gx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--gy", `${event.clientY - rect.top}px`);
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { delay, duration: 0.7, ease: EASE },
  });

  return (
    <section
      id="home"
      ref={section}
      onPointerMove={onPointerMove}
      className="relative flex min-h-svh flex-col overflow-hidden px-5 pt-24 pb-20 sm:px-10"
    >
      {backdrop === "aurora" ? (
        <ChromaWaves />
      ) : (
        <div aria-hidden="true" className={`backdrop-${backdrop} pointer-events-none absolute inset-0`} />
      )}
      <div aria-hidden="true" className="ember pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,var(--bg))]"
      />

      <motion.div {...fadeUp(0.1)} className="hero-reveal relative flex items-center justify-between gap-4">
        <p className="eyebrow flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-accent motion-safe:animate-pulse" aria-hidden="true" />
          {PROFILE.role}
        </p>
        <p className="hidden font-mono text-xs tracking-[0.2em] text-muted uppercase md:block">
          {PROFILE.location}
        </p>
      </motion.div>

      <div ref={centre} className="relative flex flex-1 flex-col items-center justify-center py-6 text-center">
        <div className="relative w-full max-w-7xl">
          <NameWall name={firstName} play={ready} />
          <ChromeCross className="absolute -top-10 right-0 size-9 sm:-top-2 rotate-12 drop-shadow-lg sm:size-16" />
          <ChromeCross className="absolute bottom-0 left-0 size-7 max-sm:hidden -rotate-12 drop-shadow-lg sm:size-10" />
        </div>
        <h1 className="mt-4 w-full max-w-4xl font-display text-[clamp(1.5rem,3.4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          <VaporType lines={[PROFILE.headline.join(" ")]} play={ready} duration={1.8} />
        </h1>
      </div>

      <div className="relative grid items-end gap-6 text-center md:grid-cols-[1fr_auto_1fr] md:text-left">
        <motion.p {...fadeUp(0.5)} className="hero-reveal mx-auto max-w-sm text-body md:mx-0">
          {PROFILE.subheadline}
        </motion.p>

        <div className="hidden flex-col items-center gap-1 text-muted md:flex" aria-hidden="true">
          <span className="font-mono text-[11px] tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown className="size-4 motion-safe:animate-bounce" />
        </div>

        <motion.div
          {...fadeUp(0.65)}
          className="hero-reveal flex flex-wrap items-center justify-center gap-3 md:justify-end"
        >
          <MagneticButton strength={0.15}>
            <a
              href="#contact"
              onClick={handleAnchor("contact")}
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium"
            >
              Let&apos;s Talk <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#projects"
              onClick={handleAnchor("projects")}
              className="group inline-flex items-center gap-3 rounded-full bg-accent py-2 pr-7 pl-2 font-semibold text-on-accent shadow-[0_14px_44px_-10px_var(--accent)]"
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-current/30 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
              Explore Work
            </a>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
