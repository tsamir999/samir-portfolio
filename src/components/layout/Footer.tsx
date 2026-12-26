"use client";

import { ArrowUp } from "lucide-react";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { NAV_LINKS, PROFILE, PROJECTS } from "@/data/portfolio";
import { handleAnchor } from "@/lib/scroll";

export function Footer() {
  return (
    <footer className="border-t border-line px-5 pt-16 pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-bold">{PROFILE.monogram}</p>
            <p className="mt-3 max-w-xs text-sm text-body">{PROFILE.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow mb-4">Navigation</h2>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={handleAnchor(id)} className="text-muted hover:text-fg">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow mb-4">Selected Work</h2>
            <ul className="space-y-2 text-sm">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a href="#projects" onClick={handleAnchor("projects")} className="text-muted hover:text-fg">
                    {project.title} {project.subtitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow mb-4">Socials</h2>
            <SocialLinks />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p>
            © {PROFILE.year} · Designed and built by {PROFILE.name}
          </p>
          <p className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" aria-hidden="true" />
            {PROFILE.availability}
          </p>
          <a href="#home" onClick={handleAnchor("home")} className="flex items-center gap-1.5 hover:text-fg">
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
