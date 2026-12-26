"use client";

import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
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
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { delay, duration: 0.8, ease: EASE },
  });

  return (
    <section
      id="home"
      ref={section}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
    >
      <div
        aria-hidden="true"
        className={`backdrop-${TEMPLATES[ACTIVE_TEMPLATE].backdrop} pointer-events-none absolute inset-0`}
      />
      <span
        ref={watermark}
        aria-hidden="true"
        className="watermark pointer-events-none absolute top-[14%] font-display text-[30vw] leading-none font-bold tracking-tighter select-none"
      >
        {firstName}
      </span>

      <div className="relative">
        <motion.p {...fadeUp(0)} className="hero-reveal eyebrow mb-6">
          {PROFILE.role}
        </motion.p>

        <h1 className="font-display text-[clamp(2.4rem,8vw,6.5rem)] leading-[1.02] font-semibold tracking-tight">
          {PROFILE.headline.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="hero-reveal block"
                initial={{ y: "115%" }}
                animate={ready ? { y: "0%" } : undefined}
                transition={{ delay: 0.1 + index * 0.12, duration: 0.9, ease: EASE }}
              >
                {line}{" "}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p {...fadeUp(0.4)} className="hero-reveal mx-auto mt-6 max-w-2xl text-base text-muted sm:text-lg">
          {PROFILE.subheadline}
        </motion.p>

        <motion.div {...fadeUp(0.55)} className="hero-reveal mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton>
            <a
              href="#projects"
              onClick={handleAnchor("projects")}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-medium text-on-accent"
            >
              Explore Work <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#contact"
              onClick={handleAnchor("contact")}
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium"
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
