"use client";

import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import { ChromaWaves } from "@/components/ChromaWaves";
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
  const watermark = useRef<HTMLSpanElement>(null);
  const firstName = PROFILE.name.split(" ")[0].toUpperCase();
  const { backdrop } = TEMPLATES[ACTIVE_TEMPLATE];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(watermark.current, {
        yPercent: 45,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => media.revert();
  }, []);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { delay, duration: 0.7, ease: EASE },
  });

  return (
    <section
      id="home"
      ref={section}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
    >
      {backdrop === "aurora" ? (
        <ChromaWaves />
      ) : (
        <div aria-hidden="true" className={`backdrop-${backdrop} pointer-events-none absolute inset-0`} />
      )}
      {/* Scrim: keeps the type sharp over the light. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--bg)_72%,transparent),color-mix(in_srgb,var(--bg)_25%,transparent)_75%),linear-gradient(to_bottom,transparent_70%,var(--bg))]"
      />
      <span
        ref={watermark}
        aria-hidden="true"
        className="watermark pointer-events-none absolute top-[12%] font-display text-[30vw] leading-none font-bold tracking-tighter select-none"
      >
        {firstName}
      </span>

      <div className="relative w-full max-w-6xl">
        <motion.p {...fadeUp(0)} className="hero-reveal eyebrow mb-7">
          {PROFILE.role}
        </motion.p>

        <h1 className="font-display text-[clamp(2.4rem,8vw,6.5rem)] leading-[1.02] font-semibold tracking-tight">
          <VaporType lines={PROFILE.headline} play={ready} duration={1.8} />
        </h1>

        <motion.p {...fadeUp(0.5)} className="hero-reveal mx-auto mt-7 max-w-2xl text-base text-body sm:text-lg">
          {PROFILE.subheadline}
        </motion.p>

        <motion.div {...fadeUp(0.65)} className="hero-reveal mt-10 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton>
            <a
              href="#projects"
              onClick={handleAnchor("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-9 py-4 text-base font-semibold text-on-accent shadow-[0_10px_40px_-8px_var(--accent)]"
            >
              Explore Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </MagneticButton>
          <MagneticButton strength={0.15}>
            <a
              href="#contact"
              onClick={handleAnchor("contact")}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-body transition-colors hover:text-fg"
            >
              Let&apos;s Talk <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      <div className="absolute bottom-6 flex flex-col items-center gap-1 text-muted" aria-hidden="true">
        <span className="font-mono text-[11px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className="size-4 motion-safe:animate-bounce" />
      </div>
    </section>
  );
}
