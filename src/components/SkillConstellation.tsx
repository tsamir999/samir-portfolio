"use client";

import { useEffect, useRef, useState } from "react";
import { SKILLS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface Star {
  label: string;
  group: number;
  /** Where the node sits on its cluster's ring. */
  angle: number;
  phase: number;
}

/** Each category gets its own slice of the sky, so clusters stay readable. */
const STARS: Star[] = SKILLS.flatMap((group, groupIndex) =>
  group.items.map((label, index) => {
    const angle = (index / group.items.length) * Math.PI * 2 + groupIndex;
    return {
      label,
      group: groupIndex,
      angle,
      phase: index * 1.9 + groupIndex,
    };
  }),
);

const LINK_DISTANCE = 190;

/** An interactive skill network: nodes drift, link up, and lean toward the pointer. */
export function SkillConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);

  useEffect(() => {
    activeRef.current = active;
    canvasRef.current?.dispatchEvent(new Event("repaint"));
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1e4, y: -1e4 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;

    const draw = (now: number) => {
      const time = motion.matches ? 0 : now / 1000;
      const style = getComputedStyle(canvas);
      const ink = style.color;
      const accent = style.getPropertyValue("--accent");
      // Clusters sit side by side when there is room, otherwise they stack.
      const roomy = width >= 640;

      context.clearRect(0, 0, width, height);
      const points = STARS.map((star) => {
        const centre = (star.group + 0.5) / SKILLS.length;
        const baseX = roomy ? centre + Math.cos(star.angle) * 0.11 : 0.5 + Math.cos(star.angle) * 0.34;
        const baseY = roomy ? 0.5 + Math.sin(star.angle) * 0.36 : centre + Math.sin(star.angle) * 0.11;
        let x = baseX * width + Math.sin(time * 0.6 + star.phase) * (roomy ? 9 : 4);
        let y = baseY * height + Math.cos(time * 0.5 + star.phase) * (roomy ? 9 : 4);
        const dx = pointer.x - x;
        const dy = pointer.y - y;
        const distance = Math.hypot(dx, dy);
        const pull = Math.max(0, 1 - distance / 160);
        x += dx * pull * 0.25;
        y += dy * pull * 0.25;
        return { ...star, x, y, pull };
      });

      context.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK_DISTANCE) continue;
          const lit = activeRef.current === a.group && a.group === b.group;
          const energy = Math.max(a.pull, b.pull);
          context.strokeStyle = lit || energy > 0.1 ? accent : ink;
          context.globalAlpha = (1 - distance / LINK_DISTANCE) * (lit ? 0.9 : 0.25 + energy * 0.6);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      context.font = `${roomy ? 12 : 11}px ${style.fontFamily}`;
      context.textAlign = "center";
      for (const point of points) {
        const lit = activeRef.current === point.group;
        const dimmed = activeRef.current !== null && !lit;
        context.globalAlpha = dimmed ? 0.35 : 1;
        context.fillStyle = lit || point.pull > 0.2 ? accent : ink;
        context.beginPath();
        context.arc(point.x, point.y, 3 + point.pull * 4 + (lit ? 1.5 : 0), 0, Math.PI * 2);
        context.fill();
        context.fillStyle = ink;
        context.fillText(point.label, point.x, point.y - 10);
      }
      context.globalAlpha = 1;
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (!visible || motion.matches) draw(performance.now());
      else frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      sync();
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (motion.matches) draw(0);
    };
    const onLeave = () => {
      pointer.x = -1e4;
      pointer.y = -1e4;
      if (motion.matches) draw(0);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    visibility.observe(canvas);
    const theme = new MutationObserver(sync);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    canvas.addEventListener("repaint", sync);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    motion.addEventListener("change", sync);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      theme.disconnect();
      canvas.removeEventListener("repaint", sync);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="panel rounded-glass overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-5">
        <p className="eyebrow">Neural map</p>
        <div role="group" aria-label="Highlight a skill group" className="flex flex-wrap gap-2">
          {SKILLS.map((group, index) => (
            <button
              key={group.category}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive((value) => (value === index ? null : index))}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition-colors",
                active === index ? "border-accent text-accent" : "border-line text-body hover:border-accent",
              )}
            >
              {group.category}
            </button>
          ))}
        </div>
      </div>
      {/* The same skills are listed as text in the cards above. */}
      <canvas ref={canvasRef} aria-hidden="true" className="block h-[30rem] w-full font-mono text-body sm:h-80" />
    </div>
  );
}
