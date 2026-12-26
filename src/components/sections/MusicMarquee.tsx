import { Music2 } from "lucide-react";
import { SONGS } from "@/data/portfolio";

// Repeat short lists so one half is always wider than the screen.
const COPIES = Math.max(1, Math.ceil(8 / Math.max(SONGS.length, 1)));

export function MusicMarquee() {
  if (SONGS.length === 0) return null;

  return (
    <section aria-label="On repeat" className="pb-24">
      <p className="eyebrow mb-5 text-center">On repeat</p>
      <div className="marquee marquee-pausable">
        <div className="marquee-track" style={{ "--duration": "40s" } as React.CSSProperties}>
          {Array.from({ length: COPIES * 2 }, (_, copy) => (
            // Only the first copy is exposed to assistive tech and keyboard users.
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 gap-3 pr-3">
              {SONGS.map((song) => {
                const content = (
                  <>
                    <Music2 className="size-4 text-accent" aria-hidden="true" />
                    <span className="font-medium">{song.title}</span>
                    <span className="text-muted">{song.artist}</span>
                  </>
                );
                const className = "glass flex items-center gap-3 rounded-full px-5 py-3 text-sm whitespace-nowrap";
                return (
                  <li key={song.title}>
                    {song.url ? (
                      <a
                        href={song.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={copy > 0 ? -1 : undefined}
                        className={className}
                      >
                        {content}
                      </a>
                    ) : (
                      <span className={className}>{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
