"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { PhilosophyArt } from "@/components/PhilosophyArt";
import { PHILOSOPHY } from "@/data/portfolio";

export function Philosophy() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      section.current?.style.setProperty("height", "300svh");

      // A small blurred card with a title opens into a full-screen scene.
      gsap
        .timeline({
          scrollTrigger: { trigger: section.current, start: "top 60%", end: "bottom bottom", scrub: 0.6 },
        })
        .fromTo(
          "[data-panel]",
          { width: "62%", height: "58svh", borderRadius: 32 },
          { width: "100%", height: "100svh", borderRadius: 0, ease: "power1.inOut", duration: 1 },
          0.2,
        )
        .fromTo("[data-art]", { filter: "blur(16px)", scale: 1.25 }, { filter: "blur(0px)", scale: 1, duration: 1 }, 0.2)
        .fromTo("[data-title]", { opacity: 1, scale: 1 }, { opacity: 0, scale: 1.25, duration: 0.45 }, 0.55)
        .fromTo("[data-copy]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 1.05)
        .fromTo("[data-word]", { "--lit": 0 }, { "--lit": 1, ease: "none", stagger: 0.04 }, 1.2)
        .to({}, { duration: 0.3 });

      return () => section.current?.style.removeProperty("height");
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={section} aria-label="Philosophy" className="relative my-12">
      <div className="sticky top-0 flex min-h-svh items-center justify-center overflow-hidden">
        <div
          data-panel
          className="on-dark rounded-glass relative flex min-h-[64svh] w-[94%] items-center justify-center overflow-hidden px-6 py-16 shadow-2xl"
        >
          <div data-art className="absolute inset-0">
            <PhilosophyArt />
          </div>
          {/* Darkens the centre so the words stay readable over the art. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_center,color-mix(in_srgb,var(--art-bg)_72%,transparent),transparent)]"
          />

          <p
            data-title
            aria-hidden="true"
            className="pointer-events-none absolute z-10 px-4 text-center font-display text-4xl font-bold tracking-[0.12em] text-fg uppercase opacity-0 sm:text-6xl"
          >
            The Philosophy
          </p>

          <div data-copy className="relative max-w-4xl text-center">
            <p className="eyebrow mb-6">The Philosophy</p>
            <p className="font-display text-[clamp(1.5rem,3.6vw,3rem)] leading-snug font-medium text-fg">
              {PHILOSOPHY.split(" ").map((word, index) => (
                <span key={index} data-word>
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
