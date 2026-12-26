import { ArrowUpRight } from "lucide-react";
import { SOCIALS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {SOCIALS.map(({ label, href }) => (
        <li key={label}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {label}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex rounded-full border border-dashed border-line px-4 py-2 text-sm text-muted">
              {label}
              <span className="sr-only"> (link coming soon)</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
