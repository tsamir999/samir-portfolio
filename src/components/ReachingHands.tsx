/**
 * Two hands reaching for the same spark, after Michelangelo's "Creation of Adam".
 * The PNGs are used as masks so the hands pick up the template's colours.
 */
const HANDS = [
  { side: "left", position: "left-0", toTip: "90deg", edge: "to right" },
  { side: "right", position: "right-0", toTip: "270deg", edge: "to left" },
] as const;

export function ReachingHands() {
  return (
    <div aria-hidden="true" className="relative aspect-[736/245] w-[max(100%,34rem)] max-w-[150svh] shrink-0">
      {HANDS.map(({ side, position, toTip, edge }) => (
        <div key={side} data-hand={side} className={`absolute inset-y-0 w-1/2 ${position}`}>
          {/* Fades the arm out so it never ends in a hard cut. */}
          <div
            className="h-full w-full"
            style={{ maskImage: `linear-gradient(${edge}, transparent, #000 22%)` }}
          >
            <div
              className="h-full w-full"
              style={{
                background: `linear-gradient(${toTip}, var(--art-ink) 68%, var(--art-glow) 92%)`,
                maskImage: `url(/art/hand-${side}.png)`,
                maskSize: "100% 100%",
              }}
            />
          </div>
        </div>
      ))}

      {/* The spark sits between the two fingertips. */}
      <div className="absolute top-1/2 left-[52%] -translate-x-1/2 -translate-y-1/2">
        <div data-spark className="relative flex size-24 items-center justify-center sm:size-40">
          <div className="absolute inset-0 animate-pulse rounded-full bg-[radial-gradient(circle,var(--art-glow),color-mix(in_srgb,var(--art-deep)_40%,transparent)_35%,transparent_70%)] opacity-70" />
          <div className="absolute h-px w-full bg-gradient-to-r from-transparent via-(--art-core) to-transparent" />
          <div className="absolute h-3/4 w-px bg-gradient-to-b from-transparent via-(--art-core) to-transparent" />
          <div className="size-1.5 rounded-full bg-(--art-core) shadow-[0_0_18px_6px_var(--art-glow)]" />
        </div>
      </div>
    </div>
  );
}
