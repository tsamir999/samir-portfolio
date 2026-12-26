/**
 * Original artwork: organic strands (the person) and circuit traces (the machine)
 * reaching toward the same spark.
 */
const STRANDS = Array.from({ length: 22 }, (_, index) => {
  const offset = index - 10.5;
  const y = 400 + offset * 34;
  const sway = Math.sin(index * 1.7) * 90;
  return `M-40 ${y} C 180 ${y + sway}, 320 ${400 - sway * 0.8 + offset * 6}, ${566 - Math.abs(offset) * 3} ${400 + offset * 2.4}`;
});

const TRACES = Array.from({ length: 16 }, (_, index) => {
  const offset = index - 7.5;
  const y = 400 + offset * 46;
  const bend = 880 - Math.abs(offset) * 14 + (index % 3) * 46;
  const end = 400 + offset * 5;
  return {
    d: `M1240 ${y} H${bend} L${bend - Math.abs(y - end) * 0.6} ${end} H${636 + Math.abs(offset) * 6}`,
    node: { x: bend, y },
  };
});

export function PhilosophyArt() {
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <radialGradient id="spark">
          <stop offset="0" style={{ stopColor: "var(--art-core)" }} />
          <stop offset="0.12" style={{ stopColor: "var(--art-glow)" }} />
          <stop offset="0.45" style={{ stopColor: "var(--art-deep)" }} stopOpacity="0.45" />
          <stop offset="1" style={{ stopColor: "var(--art-deep)" }} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="strand" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="0">
          <stop offset="0" style={{ stopColor: "var(--art-deep)" }} stopOpacity="0.75" />
          <stop offset="1" style={{ stopColor: "var(--art-line)" }} />
        </linearGradient>
        <linearGradient id="trace" gradientUnits="userSpaceOnUse" x1="1200" y1="0" x2="600" y2="0">
          <stop offset="0" style={{ stopColor: "var(--art-trace)" }} stopOpacity="0.6" />
          <stop offset="1" style={{ stopColor: "var(--art-ink)" }} />
        </linearGradient>
      </defs>

      <g fill="none" stroke="url(#strand)" strokeWidth="3.4">
        {STRANDS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="none" stroke="url(#trace)" strokeWidth="2.2">
        {TRACES.map((trace) => (
          <path key={trace.d} d={trace.d} />
        ))}
      </g>
      <g style={{ fill: "var(--art-ink)" }}>
        {TRACES.map((trace) => (
          <circle key={trace.d} cx={trace.node.x} cy={trace.node.y} r="5" />
        ))}
      </g>
      <circle cx="600" cy="400" r="300" fill="url(#spark)" />
    </svg>
  );
}
