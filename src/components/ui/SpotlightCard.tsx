"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Quiet panel whose fill and edge light up under the pointer. */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div onPointerMove={onPointerMove} className={cn("panel rounded-glass group/spot relative h-full", className)}>
      <span
        aria-hidden="true"
        className="spotlight rounded-glass pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
      />
      <span
        aria-hidden="true"
        className="spotlight-edge rounded-glass pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
