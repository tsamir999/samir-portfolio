"use client";

import { useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Music2, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { VaporType } from "@/components/VaporType";
import { SONGS } from "@/data/portfolio";
import { useReducedMotionPreference } from "@/lib/hooks";

// Repeat short lists so one half is always wider than the screen.
const COPIES = Math.max(1, Math.ceil(8 / Math.max(SONGS.length, 1)));
const CYCLE_MS = 4500;

const controlClass =
  "flex size-9 items-center justify-center rounded-full border border-line text-body transition-colors hover:border-accent hover:text-accent";

export function MusicMarquee() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.4 });
  const reduced = useReducedMotionPreference();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const cycling = inView && !paused && !engaged && !reduced && SONGS.length > 1;

  useEffect(() => {
    if (!cycling) return;
    const timer = setTimeout(() => setIndex((value) => (value + 1) % SONGS.length), CYCLE_MS);
    return () => clearTimeout(timer);
  }, [cycling, index]);

  if (SONGS.length === 0) return null;
  const current = SONGS[index];
  const step = (by: number) => setIndex((value) => (value + by + SONGS.length) % SONGS.length);

  return (
    <section ref={section} aria-label="On repeat" className="pb-24">
      <p className="eyebrow mb-5 text-center">On repeat</p>

      <div
        className="mx-auto mb-10 max-w-3xl px-5 text-center"
        onPointerEnter={() => setEngaged(true)}
        onPointerLeave={() => setEngaged(false)}
        onFocus={() => setEngaged(true)}
        onBlur={() => setEngaged(false)}
      >
        <p className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
          <VaporType key={index} lines={[current.title]} play={inView} duration={1.3} />
        </p>
        <p className="mt-2 text-body">{current.artist}</p>
        <div className="mt-5 flex justify-center gap-2">
          <button type="button" onClick={() => step(-1)} aria-label="Previous track" className={controlClass}>
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Resume cycling tracks" : "Pause cycling tracks"}
            className={`${controlClass} motion-reduce:hidden`}
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next track" className={controlClass}>
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div className="marquee marquee-pausable">
        <div className="marquee-track" style={{ "--duration": "40s" } as React.CSSProperties}>
          {Array.from({ length: COPIES * 2 }, (_, copy) => (
            // Only the first copy is exposed to assistive tech and keyboard users.
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 gap-3 pr-3">
              {SONGS.map((song) => {
                const content = (
                  <>
                    <Music2 className="size-4 text-accent" aria-hidden="true" />
                    <span className="font-medium">{song.title}</span>
                    <span className="text-muted">{song.artist}</span>
                  </>
                );
                const className = "panel flex items-center gap-3 rounded-full px-5 py-3 text-sm whitespace-nowrap";
                return (
                  <li key={song.title}>
                    {song.url ? (
                      <a
                        href={song.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={copy > 0 ? -1 : undefined}
                        className={className}
                      >
                        {content}
                      </a>
                    ) : (
                      <span className={className}>{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
