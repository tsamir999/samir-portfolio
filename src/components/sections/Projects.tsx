"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState, type PointerEvent } from "react";
import { ProjectPreview } from "@/components/previews/ProjectPreview";
import { ProjectModal } from "@/components/sections/ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";
import { useMediaQuery } from "@/lib/hooks";
import { cn, EASE } from "@/lib/utils";

type Filter = "All" | ProjectCategory;
const FILTERS: Filter[] = ["All", "AI & Systems", "Full-Stack", "Design & Motion"];

const pad = (value: number) => String(value).padStart(2, "0");
const numberOf = (project: Project) => pad(PROJECTS.indexOf(project) + 1);

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const canTilt = useMediaQuery("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 32 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 32 });
  const directUrl = project.direct ? project.links?.live : undefined;
  const titleClass = "text-left after:absolute after:inset-0";
  const heading = (
    <>
      {project.title}
      <span className="block text-xl font-normal text-muted">{project.subtitle}</span>
    </>
  );

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    // Feeds the spotlight glare.
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    if (!canTilt) return;
    rotateX.set(((event.clientY - rect.top) / rect.height - 0.5) * -4);
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 4);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      data-cursor="view"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="glass rounded-glass group relative flex h-full flex-col p-5 transition-colors focus-within:border-accent hover:border-accent sm:p-7"
    >
      <span
        aria-hidden="true"
        className="spotlight rounded-glass pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-sm text-muted">
          <span className="text-accent">{numberOf(project)}</span> / {pad(PROJECTS.length)}
        </p>
        {project.badge && (
          <p className="rounded-full border border-accent px-3 py-1 font-mono text-[11px] text-accent">
            {project.badge}
          </p>
        )}
      </div>

      <div className={cn(project.image ? "md:grid md:grid-cols-[1.35fr_1fr] md:items-center md:gap-8" : "flex flex-1 flex-col")}>
        {project.preview && (
          <div className="pointer-events-none relative z-10 mt-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.02]">
            <ProjectPreview kind={project.preview} />
          </div>
        )}
        {project.image && (
          <div className="pointer-events-none relative z-10 mt-5 aspect-video overflow-hidden rounded-xl border border-line">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 768px) 640px, 90vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-105"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col">
          <h3 className="mt-7 font-display text-3xl font-semibold">
            {directUrl ? (
              <a href={directUrl} target="_blank" rel="noopener noreferrer" className={titleClass}>
                {heading}
                <span className="sr-only"> (opens the site in a new tab)</span>
              </a>
            ) : (
              <button type="button" onClick={onOpen} aria-haspopup="dialog" className={titleClass}>
                {heading}
              </button>
            )}
          </h3>
          <p className="mt-4 text-body">{project.tagline}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full bg-surface px-3 py-1 font-mono text-xs text-body">
                {tech}
              </li>
            ))}
          </ul>

          <p className="mt-auto flex items-center gap-1.5 pt-8 text-sm font-medium" aria-hidden="true">
            {directUrl ? "Visit the site" : "View details"}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = PROJECTS.filter((project) => filter === "All" || project.category === filter);

  return (
    <section id="projects" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Work" title="Selected Projects" />

        <div role="group" aria-label="Filter projects" className="panel mb-8 inline-flex flex-wrap gap-1 rounded-3xl p-1 sm:rounded-full">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm transition-colors",
                filter === item ? "text-on-accent" : "text-body hover:text-fg",
              )}
            >
              {filter === item && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-accent" />
              )}
              <span className="relative">{item}</span>
            </button>
          ))}
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout
                className={cn("min-w-0", project.image && "md:col-span-2")}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <ProjectCard project={project} onOpen={() => setSelected(project)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            key={selected.id}
            project={selected}
            index={numberOf(selected)}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
