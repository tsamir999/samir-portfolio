export type TemplateId = "ember-chrome" | "obsidian-glass" | "frosted-minimal" | "studio-contrast";

export interface Template {
  /** Colour family: warm red or cool blue. Palettes live in globals.css. */
  tone: "ember" | "cool";
  /** Backdrop blur used by every glass surface. */
  blur: string;
  /** Corner radius of cards and panels. */
  radius: string;
  /** Accent colour per theme. */
  accent: { dark: string; light: string };
  /** Text colour placed on top of the accent (kept at WCAG AA). */
  onAccent: { dark: string; light: string };
  /** Hero background treatment. */
  backdrop: "aurora" | "plain" | "grid";
}

export const TEMPLATES: Record<TemplateId, Template> = {
  "ember-chrome": {
    tone: "ember",
    blur: "24px",
    radius: "1.5rem",
    accent: { dark: "#FF5A45", light: "#B4231A" },
    onAccent: { dark: "#190503", light: "#FFFFFF" },
    backdrop: "aurora",
  },
  "obsidian-glass": {
    tone: "cool",
    blur: "24px",
    radius: "1.5rem",
    accent: { dark: "#60A5FA", light: "#2563EB" },
    onAccent: { dark: "#0B1120", light: "#FFFFFF" },
    backdrop: "aurora",
  },
  "frosted-minimal": {
    tone: "cool",
    blur: "40px",
    radius: "2rem",
    accent: { dark: "#9DB4D6", light: "#3B5B8C" },
    onAccent: { dark: "#070709", light: "#FFFFFF" },
    backdrop: "plain",
  },
  "studio-contrast": {
    tone: "cool",
    blur: "12px",
    radius: "0.625rem",
    accent: { dark: "#7FB0FF", light: "#1D4ED8" },
    onAccent: { dark: "#070709", light: "#FFFFFF" },
    backdrop: "grid",
  },
};

/** Short names accepted by the env var, the ?template= link and the console. */
export const TEMPLATE_ALIASES: Record<string, TemplateId> = {
  red: "ember-chrome",
  blue: "obsidian-glass",
};

export function resolveTemplate(value: string | undefined): TemplateId | undefined {
  const key = value?.trim().toLowerCase() ?? "";
  if (Object.hasOwn(TEMPLATE_ALIASES, key)) return TEMPLATE_ALIASES[key];
  return Object.hasOwn(TEMPLATES, key) ? (key as TemplateId) : undefined;
}

/**
 * The published look. Change it without touching code by setting
 * NEXT_PUBLIC_TEMPLATE to "red" or "blue" (e.g. in Netlify), then redeploying.
 */
export const ACTIVE_TEMPLATE: TemplateId = resolveTemplate(process.env.NEXT_PUBLIC_TEMPLATE) ?? "ember-chrome";

export const PREVIEW_KEY = "st-template";

/** Switch this browser tab only; the published default is unaffected. */
export function previewTemplate(id: TemplateId) {
  document.documentElement.dataset.template = id;
  document.documentElement.dataset.tone = TEMPLATES[id].tone;
  try {
    sessionStorage.setItem(PREVIEW_KEY, id);
  } catch {
    // Private mode: the switch still applies until reload.
  }
}
