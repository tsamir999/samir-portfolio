/**
 * All personal content lives here.
 * Search for "PLACEHOLDER" to find everything that still needs your details.
 */

export const PROFILE = {
  name: "Samir Tamang",
  monogram: "ST.",
  role: "Full-Stack Developer & AI Engineer",
  standing: "3rd Year, Bachelor's in Artificial Intelligence",
  location: "Kathmandu, Nepal",
  headline: ["Building Systems", "That Think & Act."],
  subheadline:
    "Full-Stack Developer & 3rd-year AI student based in Kathmandu — crafting local AI agents, automation tools, and high-performance web applications.",
  tagline: "Engineering intelligent systems and full-stack software that does real work.",
  availability: "Open to opportunities",
  year: 2026,
};

export const BIO = [
  "I build software end to end — Python backends, relational data, authentication, and interfaces that hold up under real use. Those full-stack foundations are what let me take an idea from schema to shipped.",
  "I'm in the third year of a Bachelor's in Artificial Intelligence, and my focus is local AI agents: models that run on your own machine, understand context, and take action. I care about practical engineering over demos.",
];

export const PHILOSOPHY =
  "I don't build software just to answer prompts — I engineer systems that understand context, automate real work, and feel effortless to use.";

export const MARQUEE = ["Intelligent Systems", "Engineered to Act."];

export const SKILLS = [
  {
    category: "AI & LLMs",
    items: ["Local AI", "Ollama", "Qwen3", "LLMs", "Intelligent Agents", "Automation"],
  },
  {
    category: "Backend & Web",
    items: ["Python", "Flask", "MySQL", "MVC Architecture", "Jinja2", "REST/SMTP"],
  },
  {
    category: "Frontend & Tools",
    items: ["HTML5", "CSS3", "ReportLab", "Werkzeug", "Git/GitHub"],
  },
];

export type ProjectCategory = "AI & Systems" | "Full-Stack";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tagline: string;
  badge?: string;
  /** Which coded UI preview the card and modal show. */
  preview?: "agent" | "booking";
  highlightsLabel: string;
  highlights: string[];
  stack: string[];
  /** Optional public links. Leave empty to hide the buttons. */
  links?: { repo?: string; live?: string };
}

/** Add new projects to this array; numbering and filters update automatically. */
export const PROJECTS: Project[] = [
  {
    id: "kaito",
    title: "KAITO",
    subtitle: "Personal AI Desktop Assistant",
    category: "AI & Systems",
    tagline: "Jarvis-inspired local AI desktop companion built to execute tasks, not just chat.",
    badge: "In Active Development",
    preview: "agent",
    highlightsLabel: "Scope — in active development",
    highlights: [
      "Local LLM inference with Ollama and Qwen3",
      "Voice and wake-word interaction",
      "Desktop automation and app launcher",
      "Gmail, Calendar and weather integrations",
      "Interactive central AI orb interface",
    ],
    stack: ["Python", "Ollama", "Qwen3", "Voice AI", "Desktop Automation"],
    links: { repo: "", live: "" }, // PLACEHOLDER
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking",
    subtitle: "Management System",
    category: "Full-Stack",
    preview: "booking",
    tagline: "End-to-end academic web platform built for real booking workflows and backend reliability.",
    highlightsLabel: "Highlights",
    highlights: [
      "Flask MVC architecture",
      "MySQL connection pooling",
      "Werkzeug authentication",
      "Dynamic Jinja2 templates",
      "ReportLab PDF receipts",
      "SMTP email notifications",
    ],
    stack: ["Python", "Flask", "MySQL", "Jinja2", "ReportLab", "SMTP"],
    links: { repo: "", live: "" }, // PLACEHOLDER
  },
];

export const EXPERIENCE = [
  {
    period: "2026 — Present",
    title: "Independent Builder — KAITO (Personal AI Desktop Assistant)",
    description:
      "Architecting a local-first AI desktop assistant with voice interaction, tool automation, and an interactive orb interface.",
  },
  {
    period: "2025 — Present",
    title: "Bachelor's in Artificial Intelligence (3rd Year)",
    description:
      "Core focus on AI systems, LLMs, Python engineering, and full-stack database applications.",
  },
  {
    period: "2025",
    title: "Academic Engineering — Full-Stack Web Systems (Hotel Booking Management System)",
    description:
      "Delivered the Hotel Booking Management System using Flask MVC, MySQL pooling, PDF generation, and SMTP workflows.",
  },
];

export const CONTACT = {
  email: "[YOUR_EMAIL]", // PLACEHOLDER
  location: PROFILE.location,
};

/** PLACEHOLDER: paste full profile URLs. Empty entries render as inactive. */
export const SOCIALS = [
  { label: "GitHub", href: "" },
  { label: "LinkedIn", href: "" },
  { label: "Instagram", href: "" },
  { label: "X", href: "" },
];

/** PLACEHOLDER: replace with your own tracks. `url` is optional. */
export const SONGS: { title: string; artist: string; url?: string }[] = [
  { title: "Your Track One", artist: "Artist Name", url: "" },
  { title: "Your Track Two", artist: "Artist Name", url: "" },
  { title: "Your Track Three", artist: "Artist Name", url: "" },
];

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];
