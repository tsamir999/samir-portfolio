"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Terminal, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { WAKE_EVENT } from "@/components/KaitoOrb";
import { previewTemplate, resolveTemplate } from "@/config/templates";
import { CONTACT, NAV_LINKS, PROJECTS, SKILLS, SOCIALS } from "@/data/portfolio";
import { lockScroll, scrollToId } from "@/lib/scroll";
import { EASE } from "@/lib/utils";

const SECTIONS = [...NAV_LINKS.map((link) => link.id), "records"];
const QUICK = ["help", "projects", "skills", "contact", "theme", "template red", "template blue", "wake"];
const WELCOME = ["Scripted site console (not an AI). Type `help` to see commands."];

function Panel({ onClose }: { onClose: () => void }) {
  const [log, setLog] = useState<string[]>(WELCOME);
  const [value, setValue] = useState("");
  const { resolvedTheme, setTheme } = useTheme();
  const input = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();
    input.current?.focus();
    return () => {
      unlock();
      previous?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    output.current?.scrollTo({ top: output.current.scrollHeight });
  }, [log]);

  const goTo = (id: string) => {
    onClose();
    // Wait a frame so the scroll lock is released first.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
  };

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    const print = (...lines: string[]) => setLog((current) => [...current, `› ${raw.trim()}`, ...lines]);

    if (command === "help") {
      print(`go <${SECTIONS.join("|")}>`, "projects · skills · contact · socials", "theme · template <red|blue> · wake · clear · exit");
    } else if (command.startsWith("go ") && SECTIONS.includes(command.slice(3))) {
      goTo(command.slice(3));
    } else if (command === "projects") {
      print(...PROJECTS.map((p) => `${p.title} ${p.subtitle}${p.badge ? ` [${p.badge}]` : ""}`));
    } else if (command === "skills") {
      print(...SKILLS.map((group) => `${group.category}: ${group.items.join(", ")}`));
    } else if (command === "contact") {
      print(CONTACT.email, "`go contact` opens the form.");
    } else if (command === "socials") {
      print(...SOCIALS.filter((s) => s.href).map((s) => `${s.label}: ${s.href}`));
    } else if (command === "theme") {
      const next = resolvedTheme === "light" ? "dark" : "light";
      setTheme(next);
      print(`Switched to ${next} mode.`);
    } else if (command.startsWith("template ")) {
      const id = resolveTemplate(command.slice(9));
      if (id) previewTemplate(id);
      print(id ? `Previewing ${id} in this tab.` : "Try `template red` or `template blue`.");
    } else if (command === "wake") {
      onClose();
      requestAnimationFrame(() => window.dispatchEvent(new Event(WAKE_EVENT)));
    } else if (command === "clear") {
      setLog(WELCOME);
    } else if (command === "exit") {
      onClose();
    } else {
      print(`Unknown command: ${command}. Try \`help\`.`);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    run(value);
    setValue("");
  };

  return (
    <motion.div
      className="fixed inset-0 z-[65] flex items-end justify-center bg-black/55 p-3 sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command console"
        data-lenis-prevent
        className="glass glass-strong rounded-glass w-full max-w-xl overflow-hidden font-mono text-sm"
        initial={{ y: 32, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 32, scale: 0.97 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <p className="text-muted">st · console</p>
          <button type="button" onClick={onClose} aria-label="Close console" className="text-muted hover:text-fg">
            <X className="size-4" />
          </button>
        </div>
        <div ref={output} role="log" className="h-64 space-y-1 overflow-y-auto overscroll-contain p-4 text-body">
          {log.map((line, index) => (
            <p key={index} className={line.startsWith("›") ? "text-accent" : "break-words"}>
              {line}
            </p>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {QUICK.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => run(command)}
              className="rounded-full border border-line px-3 py-1 text-xs text-body hover:border-accent hover:text-accent"
            >
              {command}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line px-4 py-3">
          <span className="text-accent" aria-hidden="true">
            ›
          </span>
          <input
            ref={input}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-label="Command"
            placeholder="type a command"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-fg outline-none placeholder:text-muted"
          />
        </form>
      </motion.div>
    </motion.div>
  );
}

/** Ctrl+K / ⌘K command console with a floating launcher. */
export function CommandConsole() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command console"
        aria-haspopup="dialog"
        className="glass fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full px-4 py-3 text-sm text-body transition-colors hover:border-accent hover:text-accent"
      >
        <Terminal className="size-4" aria-hidden="true" />
        <kbd className="hidden font-mono text-xs sm:inline">Ctrl K</kbd>
      </button>
      <AnimatePresence>{open && <Panel onClose={close} />}</AnimatePresence>
    </>
  );
}
