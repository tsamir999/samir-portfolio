export type TemplateId = "obsidian-glass" | "frosted-minimal" | "studio-contrast";

export interface Template {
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
  "obsidian-glass": {
    blur: "24px",
    radius: "1.5rem",
    accent: { dark: "#60A5FA", light: "#2563EB" },
    onAccent: { dark: "#0B1120", light: "#FFFFFF" },
    backdrop: "aurora",
  },
  "frosted-minimal": {
    blur: "40px",
    radius: "2rem",
    accent: { dark: "#9DB4D6", light: "#3B5B8C" },
    onAccent: { dark: "#070709", light: "#FFFFFF" },
    backdrop: "plain",
  },
  "studio-contrast": {
    blur: "12px",
    radius: "0.625rem",
    accent: { dark: "#7FB0FF", light: "#1D4ED8" },
    onAccent: { dark: "#070709", light: "#FFFFFF" },
    backdrop: "grid",
  },
};

export const ACTIVE_TEMPLATE: TemplateId = "obsidian-glass"; // Owner-only code config
