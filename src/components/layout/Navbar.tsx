"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { handleAnchor, lockScroll } from "@/lib/scroll";
import { cn, EASE } from "@/lib/utils";

export function Navbar() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setCompact(latest > 80 && latest >= previous);
  });

  useEffect(() => {
    if (!open) return;
    const unlock = lockScroll();
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
        <nav
          aria-label="Main"
          className={cn(
            "glass flex w-full items-center justify-between rounded-full pr-2 pl-5 transition-all duration-500",
            compact ? "max-w-3xl py-1.5" : "max-w-5xl py-2.5",
          )}
        >
          <a href="#home" onClick={handleAnchor("home", () => setOpen(false))} className="font-display text-lg font-bold">
            {PROFILE.monogram}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={handleAnchor(id)}
                  className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              onClick={handleAnchor("contact", () => setOpen(false))}
              className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-accent"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              Let&apos;s Talk
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex size-9 items-center justify-center rounded-full border border-line md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="glass glass-strong fixed inset-0 z-40 flex flex-col justify-center px-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="space-y-4">
              {NAV_LINKS.map(({ label, id }, index) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, duration: 0.5, ease: EASE }}
                >
                  <a
                    href={`#${id}`}
                    onClick={handleAnchor(id, () => setOpen(false))}
                    className="flex items-baseline gap-4 font-display text-4xl font-semibold"
                  >
                    <span className="font-mono text-xs text-accent">0{index + 1}</span>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
