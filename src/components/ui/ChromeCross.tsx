"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/** One arm of an original gothic cross, pointing up from the centre. */
const ARM =
  "M-7-7C-6-18-7-24-11-29C-18-27-23-32-21-38C-17-35-13-36-12-40C-8-38-4-42 0-49C4-42 8-38 12-40C13-36 17-35 21-38C23-32 18-27 11-29C7-24 6-18 7-7Z";

/** Polished-silver ornament; the dark rim keeps it readable on light and dark. */
export function ChromeCross({ className }: { className?: string }) {
  const id = useId();

  return (
    <svg viewBox="-52 -52 104 104" aria-hidden="true" className={cn("inline-block shrink-0", className)}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="-40" y1="-48" x2="34" y2="48">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.25" stopColor="#a9adb5" />
          <stop offset="0.45" stopColor="#f6f6f8" />
          <stop offset="0.62" stopColor="#585b63" />
          <stop offset="0.8" stopColor="#d9dbe0" />
          <stop offset="1" stopColor="#7b7e86" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`} stroke="#1d1e22" strokeWidth="2.4" strokeLinejoin="round">
        {[0, 90, 180, 270].map((turn) => (
          <path key={turn} d={ARM} transform={`rotate(${turn})`} />
        ))}
        <circle r="11" />
      </g>
      <path d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z" fill="#1d1e22" />
    </svg>
  );
}
