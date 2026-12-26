"use client";

import { animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { markReady } from "@/lib/hooks";
import { lockScroll } from "@/lib/scroll";
import { EASE } from "@/lib/utils";

const STORAGE_KEY = "st-preloaded";

export function Preloader() {
  const [count, setCount] = useState(0);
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

    const controls = animate(0, 100, {
      duration: 1.1,
      ease: "easeInOut",
      onUpdate: (value) => setCount(Math.round(value)),
      onComplete: () => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // Storage can be blocked; the intro simply replays next time.
        }
        release();
        setLeaving(true);
        markReady();
      },
    });

    return () => {
      controls.stop();
      release();
    };
  }, []);

  if (done) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="preloader fixed inset-0 z-[80] flex flex-col items-center justify-center gap-6 bg-bg"
      animate={{ y: leaving ? "-100%" : "0%" }}
      transition={{ duration: 0.7, ease: EASE }}
      onAnimationComplete={() => leaving && setDone(true)}
    >
      <div className="glass rounded-glass px-12 py-8 text-center">
        <p className="font-display text-6xl font-bold">{PROFILE.monogram}</p>
        <p className="mt-4 font-mono text-sm tabular-nums text-muted">
          {String(count).padStart(2, "0")}
        </p>
      </div>
    </motion.div>
  );
}
