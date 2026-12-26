"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { ChromeCross } from "@/components/ui/ChromeCross";
import { MARQUEE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const REPEAT = 4;
/** Percent of the track per second when the page is still. */
const BASE_SPEED = 1.6;

function Strip({ text, outline }: { text: string; outline?: boolean }) {
  // Two identical halves make the -50% loop seamless.
  return (
    <div className="overflow-hidden">
      <div data-track className="flex w-max will-change-transform">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {Array.from({ length: REPEAT }, (_, index) => (
              <span
                key={index}
                className={cn(
                  "flex items-center gap-10 pr-10 font-display text-4xl font-bold whitespace-nowrap uppercase sm:text-6xl",
                )}
              >
                <span className={cn(outline && "outline-text")}>{text}</span>
                <ChromeCross className="size-[0.95em]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function KineticMarquee() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const tracks = gsap.utils.toArray<HTMLElement>("[data-track]");
      const setters = tracks.map((track) => gsap.quickSetter(track, "xPercent"));
      const offsets = tracks.map((_, index): number => (index % 2 ? -25 : 0));
      const wrap = gsap.utils.wrap(-50, 0);
      let boost = 0;
      let direction = 1;

      const trigger = ScrollTrigger.create({
        trigger: section.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          direction = self.direction;
          boost = Math.min(Math.abs(self.getVelocity()) / 220, 8);
        },
      });

      // Scroll velocity speeds the strips up, then eases back to cruising.
      const tick = (_time: number, delta: number) => {
        if (!trigger.isActive) return;
        const seconds = delta / 1000;
        boost *= Math.pow(0.04, seconds);
        setters.forEach((set, index) => {
          const heading = index % 2 ? 1 : -1;
          offsets[index] = wrap(offsets[index] + heading * direction * BASE_SPEED * (1 + boost) * seconds);
          set(offsets[index]);
        });
      };

      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    });

    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  }, []);

  return (
    <section ref={section} className="border-y border-line py-8">
      <p className="sr-only">{MARQUEE.join(". ")}</p>
      <div aria-hidden="true" className="space-y-3 motion-reduce:hidden">
        <Strip text={MARQUEE[0]} />
        <Strip text={MARQUEE[1]} outline />
      </div>
      <div aria-hidden="true" className="hidden px-5 text-center font-display text-3xl font-bold uppercase motion-reduce:block">
        {MARQUEE.join(" — ")}
      </div>
    </section>
  );
}
