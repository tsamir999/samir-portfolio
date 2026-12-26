"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { ReachingHands } from "@/components/ReachingHands";
import { PHILOSOPHY } from "@/data/portfolio";

export function Philosophy() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      section.current?.style.setProperty("height", "300svh");

      // A card opens to full screen, the hands reach in, the spark lights the words.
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
        .fromTo('[data-hand="left"]', { xPercent: -34 }, { xPercent: 5, ease: "power1.inOut", duration: 1.3 }, 0.2)
        .fromTo('[data-hand="right"]', { xPercent: 34 }, { xPercent: -5, ease: "power1.inOut", duration: 1.3 }, 0.2)
        .fromTo("[data-title]", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.9)
        .fromTo("[data-spark]", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, ease: "back.out(3)", duration: 0.35 }, 1.35)
        .fromTo("[data-copy]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 1.5)
        .fromTo("[data-word]", { "--lit": 0 }, { "--lit": 1, ease: "none", stagger: 0.04 }, 1.6)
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
          className="on-dark rounded-glass relative flex min-h-[64svh] w-[94%] flex-col items-center justify-center gap-6 overflow-hidden py-16 shadow-2xl sm:gap-10"
        >
          <ReachingHands />

          {/* Title and quote share one cell, so one hands over to the other in place. */}
          <div className="grid w-full max-w-3xl place-items-center px-6 text-center *:col-start-1 *:row-start-1">
            <p
              data-title
              aria-hidden="true"
              className="font-display text-3xl font-bold tracking-[0.14em] text-fg uppercase opacity-0 sm:text-5xl"
            >
              The Philosophy
            </p>
            <div data-copy>
              <p className="eyebrow mb-4">The Philosophy</p>
              <p className="font-display text-[clamp(1.35rem,2.6vw,2.25rem)] leading-snug font-medium text-fg">
                {PHILOSOPHY.split(" ").map((word, index) => (
                  <span key={index} data-word>
                    {word}{" "}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
