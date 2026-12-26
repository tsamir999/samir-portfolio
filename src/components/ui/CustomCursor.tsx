"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/lib/hooks";

export function CustomCursor() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  return enabled ? <Cursor /> : null;
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 34, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 320, damping: 34, mass: 0.6 });
  const [mode, setMode] = useState<"default" | "hover" | "view">("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    const onMove = (event: PointerEvent) => {
      root.classList.add("has-cursor");
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target as Element;
      if (target.closest("[data-preview-control]")) setMode("hover");
      else if (target.closest('[data-cursor="view"]')) setMode("view");
      else if (target.closest("a, button, input, textarea")) setMode("hover");
      else setMode("default");
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  const size = mode === "view" ? 76 : mode === "hover" ? 48 : 32;

  return (
    <div aria-hidden="true" className={visible ? "opacity-100" : "opacity-0"}>
      <motion.div className="pointer-events-none fixed top-0 left-0 z-[100]" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="glass flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[11px] tracking-widest text-fg"
          animate={{ width: size, height: size }}
          transition={{ duration: 0.25 }}
          style={{ backdropFilter: "blur(4px)" }}
        >
          {mode === "view" && "VIEW"}
        </motion.div>
      </motion.div>
      {mode !== "view" && (
        <motion.div className="pointer-events-none fixed top-0 left-0 z-[101]" style={{ x, y }}>
          <div className="size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
        </motion.div>
      )}
    </div>
  );
}
