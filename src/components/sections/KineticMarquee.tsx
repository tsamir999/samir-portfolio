import { MARQUEE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const REPEAT = 4;

function Strip({ text, reverse }: { text: string; reverse?: boolean }) {
  // Two identical halves make the -50% loop seamless.
  return (
    <div className={cn("marquee", reverse && "marquee-reverse")}>
      <div className="marquee-track" style={{ "--duration": "36s" } as React.CSSProperties}>
        {[0, 1].map((half) => (
          <div key={half} aria-hidden="true" className="flex shrink-0">
            {Array.from({ length: REPEAT }, (_, index) => (
              <span
                key={index}
                className={cn(
                  "px-6 font-display text-4xl font-bold whitespace-nowrap uppercase sm:text-6xl",
                  reverse && "watermark",
                )}
              >
                {text} <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function KineticMarquee() {
  return (
    <section className="space-y-3 border-y border-line py-8">
      <p className="sr-only">{MARQUEE.join(". ")}</p>
      <div className="motion-reduce:hidden">
        <Strip text={MARQUEE[0]} />
        <Strip text={MARQUEE[1]} reverse />
      </div>
      <div aria-hidden="true" className="hidden px-5 text-center font-display text-3xl font-bold uppercase motion-reduce:block">
        {MARQUEE.join(" — ")}
      </div>
    </section>
  );
}
