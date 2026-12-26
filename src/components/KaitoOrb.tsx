"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { VaporType } from "@/components/VaporType";
import { lockScroll } from "@/lib/scroll";

export const WAKE_EVENT = "kaito:wake";
const POINTS = 900;

/** A rotating particle sphere that bulges toward the pointer and bursts on click. */
function Orb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvas.clientWidth;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Fibonacci sphere: evenly spread points.
    const points = Array.from({ length: POINTS }, (_, index) => {
      const y = 1 - (index / (POINTS - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = index * 2.39996;
      return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius };
    });

    const accent = getComputedStyle(canvas).color;
    const pointer = { x: 0, y: 0 };
    let burstAt = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      const time = still ? 0 : now / 1000;
      const burst = still ? 0 : Math.max(0, 1 - (now - burstAt) / 900);
      const spin = time * 0.5;
      context.clearRect(0, 0, size, size);
      context.fillStyle = accent;

      for (const point of points) {
        const x = point.x * Math.cos(spin) - point.z * Math.sin(spin);
        const z = point.x * Math.sin(spin) + point.z * Math.cos(spin);
        const ripple = Math.sin(point.y * 6 + time * 3) * 0.04;
        const reach = Math.max(0, x * pointer.x + point.y * pointer.y) * 0.18;
        const scale = size * 0.3 * (1 + ripple + reach + burst * burst * 0.6);
        const depth = (z + 1.6) / 2.6;
        context.globalAlpha = 0.2 + depth * 0.8;
        context.beginPath();
        context.arc(size / 2 + x * scale, size / 2 + point.y * scale, 0.5 + depth * 1.4, 0, Math.PI * 2);
        context.fill();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / size - 0.5) * 2));
      pointer.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / size - 0.5) * 2));
    };
    const onDown = () => {
      burstAt = performance.now();
    };

    window.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="size-72 text-accent sm:size-96" />;
}

function Overlay({ onClose }: { onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();
    closeButton.current?.focus();
    return () => {
      unlock();
      previous?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="KAITO orb"
      data-lenis-prevent
      className="fixed inset-0 z-[75] flex flex-col items-center justify-center bg-bg/95 px-6 text-center backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
        // Only one control, so keep focus on it.
        if (event.key === "Tab") event.preventDefault();
      }}
    >
      <button
        ref={closeButton}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 flex size-10 items-center justify-center rounded-full border border-line hover:border-accent"
      >
        <X className="size-4" />
      </button>
      <Orb />
      <p className="mt-4 font-display text-3xl font-semibold sm:text-5xl">
        <VaporType lines={["You woke KAITO."]} duration={1.6} />
      </p>
      <p className="mt-4 max-w-md text-body">
        This orb is a teaser animation. The real assistant is still in active development.
      </p>
      <p className="mt-2 font-mono text-xs text-muted">Move around it · click to pulse · Esc to close</p>
    </motion.div>
  );
}

/** Hidden surprise: type "kaito" anywhere, or run `wake` in the console. */
export function KaitoOrb() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    let typed = "";
    const wake = () => setOpen(true);
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea") || event.ctrlKey || event.metaKey || event.key.length !== 1) return;
      typed = (typed + event.key.toLowerCase()).slice(-5);
      if (typed === "kaito") wake();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(WAKE_EVENT, wake);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(WAKE_EVENT, wake);
    };
  }, []);

  return <AnimatePresence>{open && <Overlay onClose={close} />}</AnimatePresence>;
}
