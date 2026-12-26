"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { PHILOSOPHY } from "@/data/portfolio";

export function Philosophy() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      section.current?.style.setProperty("height", "240svh");

      gsap
        .timeline({
          scrollTrigger: { trigger: section.current, start: "top 70%", end: "bottom bottom", scrub: 0.5 },
        })
        .fromTo(
          panel.current,
          { width: "84%", height: "64svh", borderRadius: 40 },
          { width: "100%", height: "100svh", borderRadius: 0, ease: "none", duration: 1 },
        )
        .fromTo("[data-word]", { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.08 }, 0.25);

      return () => section.current?.style.removeProperty("height");
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={section} aria-label="Philosophy" className="relative my-12">
      <div className="sticky top-0 flex min-h-svh items-center justify-center overflow-hidden">
        <div
          ref={panel}
          className="glass rounded-glass flex min-h-[64svh] w-[92%] items-center justify-center px-6 py-16"
        >
          <p className="max-w-4xl text-center font-display text-[clamp(1.6rem,4.2vw,3.5rem)] leading-tight font-medium">
            {PHILOSOPHY.split(" ").map((word, index) => (
              <span key={index} data-word>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
