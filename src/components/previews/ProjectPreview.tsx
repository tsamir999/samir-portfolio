"use client";

import { useInView } from "framer-motion";
import { CalendarCheck, Database, FileText, Mail, Mic } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/portfolio";
import { useReducedMotionPreference } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/** Cycles 0..length-1 while visible, until the visitor picks a step. */
function useAutoStep(length: number, delay: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotionPreference();
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (!inView || reduced || picked) return;
    const timer = setInterval(() => setStep((value) => (value + 1) % length), delay);
    return () => clearInterval(timer);
  }, [inView, reduced, picked, length, delay]);

  const pick = (next: number) => {
    setPicked(true);
    setStep(next);
  };

  return { ref, step, pick };
}

const frameClass =
  "flex h-60 flex-col overflow-hidden rounded-xl border border-line bg-bg/70 text-left font-mono text-[11px]";

// The card disables pointer events on the preview, so controls opt back in.
const controlClass = "pointer-events-auto rounded-full border px-2.5 py-1 transition-colors";

function WindowBar({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2 text-muted">
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-accent" />
        <span className="ml-1.5 text-body">{title}</span>
      </span>
      <span>{note}</span>
    </div>
  );
}

const AGENT_STATES = [
  { label: "Listening", command: "“Open my editor”", action: "wake word → app launcher" },
  { label: "Thinking", command: "“What's on today?”", action: "local model → calendar" },
  { label: "Acting", command: "“Check the weather”", action: "tool call → weather" },
];

// Whole numbers: long decimals get shortened by the browser and break hydration.
const BARS = Array.from({ length: 36 }, (_, index) => Math.round(25 + Math.abs(Math.sin(index * 1.7)) * 75));

function AgentPreview() {
  const { ref, step, pick } = useAutoStep(AGENT_STATES.length, 3200);
  const state = AGENT_STATES[step];

  return (
    <div ref={ref} className={frameClass}>
      <WindowBar title="kaito · agent" note="concept preview" />
      <div className="flex flex-1 flex-col justify-between gap-2 p-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,var(--accent)_45%,transparent_75%)] ring-1 ring-accent/40">
            <Mic className="size-3.5 text-on-accent" />
          </span>
          <div className="min-w-0">
            <p className="text-accent">{state.label}…</p>
            <p className="truncate text-sm text-fg">{state.command}</p>
          </div>
        </div>

        <div className="flex h-14 items-center gap-[3px]" aria-hidden="true">
          {BARS.map((height, index) => (
            <span
              key={index}
              className="wave-bar flex-1 rounded-full bg-accent/80"
              style={{ height: `${height}%`, animationDelay: `${(index % 9) * -0.13}s` }}
            />
          ))}
        </div>

        <p className="truncate text-muted">{state.action}</p>

        <div className="flex flex-wrap gap-1.5">
          {AGENT_STATES.map((item, index) => (
            <button
              key={item.label}
              type="button"
              data-preview-control
              aria-pressed={index === step}
              onClick={() => pick(index)}
              className={cn(
                controlClass,
                index === step ? "border-accent text-accent" : "border-line text-body",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const BOOKING_STEPS = [
  { label: "Booking", icon: CalendarCheck, lines: ["Room 204 · 2 nights", "Guest form validated", "Status: confirmed"] },
  { label: "MySQL", icon: Database, lines: ["pool.get_connection()", "INSERT INTO bookings …", "COMMIT"] },
  { label: "PDF", icon: FileText, lines: ["ReportLab canvas", "receipt.pdf generated", "Totals and stay dates"] },
  { label: "Email", icon: Mail, lines: ["SMTP session opened", "Receipt attached", "Confirmation sent"] },
];

function BookingPreview() {
  const { ref, step, pick } = useAutoStep(BOOKING_STEPS.length, 2600);
  const active = BOOKING_STEPS[step];

  return (
    <div ref={ref} className={frameClass}>
      <WindowBar title="hotel · workflow" note="sample data" />
      <div className="flex flex-1 flex-col justify-between gap-3 p-3">
        <ol className="flex items-center">
          {BOOKING_STEPS.map(({ label, icon: Icon }, index) => (
            <li key={label} className={cn("flex items-center", index > 0 && "flex-1")}>
              {index > 0 && <span className={cn("h-px flex-1", index <= step ? "bg-accent" : "bg-line")} />}
              <button
                type="button"
                data-preview-control
                aria-pressed={index === step}
                aria-label={`Show ${label} step`}
                onClick={() => pick(index)}
                className={cn(
                  "pointer-events-auto flex size-9 items-center justify-center rounded-full border transition-colors",
                  index === step && "border-accent bg-accent text-on-accent",
                  index < step && "border-accent text-accent",
                  index > step && "border-line text-muted",
                )}
              >
                <Icon className="size-4" />
              </button>
            </li>
          ))}
        </ol>

        <div className="flex-1 rounded-lg border border-line p-3">
          <p className="mb-2 text-accent">
            {step + 1}. {active.label}
          </p>
          <ul className="space-y-1.5 text-body">
            {active.lines.map((line) => (
              <li key={line} className="truncate">
                <span className="text-muted">›</span> {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({ kind }: { kind: NonNullable<Project["preview"]> }) {
  return kind === "agent" ? <AgentPreview /> : <BookingPreview />;
}
