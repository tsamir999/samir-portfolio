"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { ProjectPreview } from "@/components/previews/ProjectPreview";
import type { Project } from "@/data/portfolio";
import { lockScroll } from "@/lib/scroll";
import { EASE } from "@/lib/utils";

interface ProjectModalProps {
  project: Project;
  index: string;
  onClose: () => void;
}

export function ProjectModal({ project, index, onClose }: ProjectModalProps) {
  const dialog = useRef<HTMLDivElement>(null);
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

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    if (event.key !== "Tab") return;

    // Keep focus inside the dialog.
    const items = dialog.current?.querySelectorAll<HTMLElement>("a[href], button");
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const links = [
    { label: "Source code", href: project.links?.repo },
    { label: "Live demo", href: project.links?.live },
  ].filter((link) => link.href);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      onKeyDown={onKeyDown}
    >
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        data-lenis-prevent
        className="glass glass-strong rounded-glass relative max-h-[88svh] w-full max-w-2xl overflow-y-auto overscroll-contain p-6 sm:p-10"
        initial={{ y: 40, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 40, scale: 0.97 }}
        transition={{ duration: 0.45, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full border border-line hover:border-accent"
        >
          <X className="size-4" />
        </button>

        <p className="eyebrow">
          {index} · {project.category}
        </p>
        <h3 id="project-modal-title" className="mt-3 pr-8 font-display text-3xl font-semibold sm:text-4xl">
          {project.title} <span className="text-muted">{project.subtitle}</span>
        </h3>
        {project.badge && (
          <p className="mt-4 inline-block rounded-full border border-accent px-3 py-1 font-mono text-xs text-accent">
            {project.badge}
          </p>
        )}
        <p className="mt-4 text-lg text-body">{project.tagline}</p>

        {project.preview && (
          <div className="mt-6">
            <ProjectPreview kind={project.preview} />
          </div>
        )}

        <h4 className="eyebrow mt-8 mb-4">{project.highlightsLabel}</h4>
        <ul className="space-y-2.5">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3 text-body">
              <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>

        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full border border-line px-3 py-1 font-mono text-xs">
              {tech}
            </li>
          ))}
        </ul>

        {links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
