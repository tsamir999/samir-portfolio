"use client";

import { cubicBezier } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { useReducedMotionPreference } from "@/lib/hooks";
import { cn, EASE } from "@/lib/utils";

interface VaporTypeProps {
  /** Each entry renders as its own block line. Words still wrap naturally. */
  lines: readonly string[];
  /** Condensation starts when this turns true; text stays hidden until then. */
  play?: boolean;
  /** Seconds for the mist to settle. */
  duration?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  fromX: number;
  fromY: number;
  delay: number;
  phase: number;
}

const ease = cubicBezier(...EASE);
/** Room around the text for mist to drift in, in CSS pixels. */
const PAD_Y = 48;
/** No wider than the page gutter, so the canvas never causes sideways scroll. */
const PAD_X = 20;
const MAX_PARTICLES = 9000;

function sampleGlyphs(root: HTMLElement, canvas: HTMLCanvasElement) {
  const box = root.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = box.width + PAD_X * 2;
  const height = box.height + PAD_Y * 2;
  canvas.width = Math.ceil(width * dpr);
  canvas.height = Math.ceil(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context || box.width === 0) return null;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Paint every word exactly where the browser laid it out.
  let fontSize = 16;
  root.querySelectorAll<HTMLElement>("[data-glyph]").forEach((word) => {
    const style = getComputedStyle(word);
    const rect = word.getBoundingClientRect();
    fontSize = parseFloat(style.fontSize);
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if ("letterSpacing" in context && style.letterSpacing !== "normal") {
      context.letterSpacing = style.letterSpacing;
    }
    const text = word.textContent ?? "";
    const ascent = context.measureText(text).fontBoundingBoxAscent;
    context.fillText(text, rect.left - box.left + PAD_X, rect.top - box.top + PAD_Y + ascent);
  });

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  let step = Math.max(1, Math.round((fontSize > 40 ? 3 : 1.5) * dpr));
  let targets: [number, number][] = [];
  do {
    targets = [];
    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        if (data[(y * canvas.width + x) * 4 + 3] > 120) targets.push([x / dpr, y / dpr]);
      }
    }
    step += 1;
  } while (targets.length > MAX_PARTICLES);

  const spread = Math.min(90, fontSize * 1.2);
  const particles: Particle[] = targets.map(([x, y]) => ({
    x,
    y,
    fromX: x + (Math.random() - 0.5) * spread,
    fromY: y + Math.random() * spread * 0.55,
    delay: (x / width) * 0.25 + Math.random() * 0.2,
    phase: Math.random() * Math.PI * 2,
  }));

  return { context, particles, width, height, size: (step - 1) / dpr };
}

/** Text whose glyphs condense out of drifting mist, then sharpen into real DOM text. */
export function VaporType({ lines, play = true, duration = 1.6, className }: VaporTypeProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"pending" | "forming" | "done">("pending");
  const reduced = useReducedMotionPreference();
  const content = lines.join("\n");

  useEffect(() => {
    const root = textRef.current;
    const canvas = canvasRef.current;
    if (!play || !root || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let cancelled = false;

    const collapse = () => {
      canvas.width = 0;
      canvas.height = 0;
      canvas.style.width = "0";
      canvas.style.height = "0";
    };

    const finish = () => {
      cancelAnimationFrame(frame);
      collapse();
      setPhase("done");
    };

    const start = () => {
      if (cancelled) return;
      const scene = sampleGlyphs(root, canvas);
      if (!scene) {
        finish();
        return;
      }
      const { context, particles, width, height, size } = scene;
      const color = getComputedStyle(root).color;
      let startedAt: number | null = null;
      setPhase("forming");

      const draw = (now: number) => {
        startedAt ??= now;
        const elapsed = (now - startedAt) / 1000;
        const overall = elapsed / duration;

        context.clearRect(0, 0, width, height);
        context.fillStyle = color;
        for (const particle of particles) {
          const progress = Math.min(1, Math.max(0, (overall - particle.delay) / 0.55));
          if (progress === 0) continue;
          const settled = ease(progress);
          const drift = (1 - settled) * 7;
          const x =
            particle.fromX + (particle.x - particle.fromX) * settled +
            Math.sin(elapsed * 2.4 + particle.phase) * drift;
          const y =
            particle.fromY + (particle.y - particle.fromY) * settled +
            Math.cos(elapsed * 1.8 + particle.phase) * drift;
          const dot = size * (1 + (1 - settled) * 0.9);
          context.globalAlpha = 0.15 + settled * 0.85;
          context.fillRect(x, y, dot, dot);
        }

        // Crossfade to the crisp text near the end.
        if (overall >= 0.85) setPhase("done");
        if (elapsed < duration + 0.5) frame = requestAnimationFrame(draw);
        else collapse();
      };

      frame = requestAnimationFrame(draw);
    };

    // A resize moves the glyphs, so skip straight to the settled text.
    const initialWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === initialWidth) return;
      cancelled = true;
      finish();
    };
    window.addEventListener("resize", onResize);
    document.fonts.ready.then(start);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, [play, content, duration]);

  const shown = reduced ? "done" : phase;

  return (
    <span className={cn("relative block", className)}>
      <span ref={textRef} data-phase={shown} className="vapor-text">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className="block">
            {line.split(" ").map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                <span data-glyph>{word}</span>{" "}
              </Fragment>
            ))}
          </span>
        ))}
      </span>
      <canvas
        ref={canvasRef}
        width={0}
        height={0}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute transition-opacity duration-500",
          shown === "done" && "opacity-0",
        )}
        style={{ left: -PAD_X, top: -PAD_Y }}
      />
    </span>
  );
}
