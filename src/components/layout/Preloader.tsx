"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { markReady } from "@/lib/hooks";
import { lockScroll } from "@/lib/scroll";
import { EASE } from "@/lib/utils";

const STORAGE_KEY = "st-preloaded";
const HOLD_MS = 1900;
const NAME = PROFILE.name.split(" ")[0].toUpperCase();

/** Name rises, two lines meet in a spark, then the screen parts where they met. */
export function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const skip =
      document.documentElement.hasAttribute("data-preloaded") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (skip) {
      markReady();
      return;
    }

    const unlock = lockScroll();
    let unlocked = false;
    const release = () => {
      if (!unlocked) unlock();
      unlocked = true;
    };

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Storage can be blocked; the intro simply replays next time.
      }
      release();
      setLeaving(true);
      markReady();
    }, HOLD_MS);

    return () => {
      window.clearTimeout(timer);
      release();
    };
  }, []);

  if (done) return null;

  const part = { duration: 0.8, ease: EASE, delay: 0.15 };

  return (
    <div aria-hidden="true" className={`preloader fixed inset-0 z-[80] ${leaving ? "pointer-events-none" : ""}`}>
      <motion.div
        className="absolute inset-x-0 top-0 h-[calc(50%+1px)] bg-bg"
        animate={{ y: leaving ? "-100%" : "0%" }}
        transition={part}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-bg"
        animate={{ y: leaving ? "100%" : "0%" }}
        transition={part}
        onAnimationComplete={() => leaving && setDone(true)}
      />

      <motion.div
        className="absolute inset-0"
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <div className="absolute inset-x-0 bottom-1/2 flex justify-center overflow-hidden pb-3">
          {Array.from(NAME).map((letter, index) => (
            <motion.span
              key={index}
              className="name-letter"
              style={{ fontSize: "min(22vw, 30svh)" }}
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 + index * 0.07 }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Two lines reach in from the edges and meet in the middle. */}
        {(["left-0 origin-left bg-gradient-to-r", "right-0 origin-right bg-gradient-to-l"] as const).map((side) => (
          <motion.div
            key={side}
            className={`absolute top-1/2 h-px w-1/2 from-transparent to-accent ${side}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
          />
        ))}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="size-2 rounded-full bg-fg shadow-[0_0_30px_12px_var(--accent)]"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 2.2, 1] }}
            transition={{ duration: 0.45, delay: 1.4 }}
          />
        </div>

        <motion.p
          className="eyebrow absolute inset-x-0 top-[calc(50%+1.5rem)] px-6 text-center"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          {PROFILE.role}
        </motion.p>
      </motion.div>
    </div>
  );
}
