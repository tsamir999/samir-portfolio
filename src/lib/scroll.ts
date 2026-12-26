"use client";

import type Lenis from "lenis";

let lenis: Lenis | null = null;
let locks = 0;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
  if (locks > 0) lenis?.stop();
}

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) {
    // Lenis honours the section's CSS scroll-margin-top, so no extra offset.
    lenis.scrollTo(target, { force: true });
  } else {
    target.scrollIntoView();
  }
}

/** Freeze page scrolling while an overlay is open. Returns the unlock function. */
export function lockScroll() {
  locks += 1;
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
  return () => {
    locks -= 1;
    if (locks === 0) {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  };
}

/** Click handler for in-page anchors; keeps the href as a no-JS fallback. */
export function handleAnchor(id: string, after?: () => void) {
  return (event: React.MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    after?.();
    // Wait a frame so any scroll lock is released first.
    requestAnimationFrame(() => scrollToId(id));
  };
}
