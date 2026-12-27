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

export type ProjectCategory = "AI & Systems" | "Full-Stack" | "Design & Motion";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tagline: string;
  badge?: string;
  /** Which coded UI preview the card and modal show. */
  preview?: "agent" | "booking";
  /** Screenshot shown instead of a coded preview; the card then spans the full width. */
  image?: { src: string; alt: string };
  /** Clicking the card opens `links.live` straight away instead of the details popup. */
  direct?: boolean;
  highlightsLabel: string;
  highlights: string[];
  stack: string[];
  /** Optional public links. Leave empty to hide the buttons. */
  links?: { repo?: string; live?: string };
}

/** Add new projects to this array; numbering and filters update automatically. */
export const PROJECTS: Project[] = [
  {
    id: "exhibit",
    title: "Exhibition",
    subtitle: "Interactive Design Showcase",
    category: "Design & Motion",
    tagline: "Six interactive pieces and a few studies in black and chrome: design you can move and touch.",
    badge: "New",
    image: { src: "/projects/exhibit.jpg", alt: "Opening screen of Samir's interactive exhibition" },
    direct: true,
    highlightsLabel: "Highlights",
    highlights: ["Six interactive pieces", "Four poster studies", "Black and chrome art direction"],
    stack: ["TypeScript", "Vite", "Canvas", "Lenis"],
    links: { live: "https://samir-exhibit.netlify.app" },
  },
  {
    id: "tether",
    title: "Tether",
    subtitle: "One-Button Arcade Game",
    category: "Design & Motion",
    tagline: "Let go, fly, latch on: a tiny orbit game that keeps getting harder for as long as you last.",
    badge: "Playable",
    image: { src: "/projects/tether.jpg", alt: "Home screen of the Tether arcade game" },
    direct: true,
    highlightsLabel: "Highlights",
    highlights: ["Three difficulty modes", "Under 10 KB compressed, no runtime libraries", "Sound generated in code"],
    stack: ["TypeScript", "Vite", "Canvas", "Web Audio"],
    links: { repo: "https://github.com/tsamir999/tether", live: "https://tether-orb.netlify.app" },
  },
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
    period: "2026 — Present",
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
  email: "samirtamangnexus@gmail.com",
  location: PROFILE.location,
};

/** Entries with an empty href stay hidden until you paste a URL. */
export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/tsamir999" },
  { label: "Instagram", href: "https://www.instagram.com/_samquan.7/" },
  { label: "LinkedIn", href: "" }, // PLACEHOLDER
];

export interface Song {
  title: string;
  artist: string;
  /** Spotify track page. */
  url: string;
  /** Cover art served by Spotify. */
  cover: string;
}

const track = (title: string, artist: string, id: string, image: string): Song => ({
  title,
  artist,
  url: `https://open.spotify.com/track/${id}`,
  cover: `https://i.scdn.co/image/ab67616d00001e02${image}`,
});

export const SONGS: Song[] = [
  track("Always Somewhere", "Scorpions", "6e0fSmFcJ7dQb0wFSOUeSU", "ab9ec104e0f9c1e420e8bf89"),
  track("Vienna", "Billy Joel", "4U45aEWtQhrm8A5mxPaFZ7", "6ce61113662ecf693b605ee5"),
  track("In a Broken Dream", "Rod Stewart, Python Lee Jackson", "0Td7xaK000gEdP06n6aSi7", "e83e226f206edceb1bf7eb38"),
  track("Lover, You Should've Come Over", "Jeff Buckley", "6Jv7kjGkhY2fT4yuBF3aTz", "afc2d1d2c8703a10aeded0af"),
  track("Everybody Here Wants You", "Jeff Buckley", "2bcvooA6HEmVUneEGJnNZD", "488ec830a779ebab921a705c"),
  track("The End Of The World", "SIENNA SPIRO", "5TD9DWILo3k2FG7GmxyXML", "30f4e9f1df826d5d2da6af34"),
  track("Do I Wanna Know?", "Arctic Monkeys", "5FVd6KXrgO9B3JPmC8OPst", "4ae1c4c5c45aabe565499163"),
  track("Lovesong", "Adele", "1KpLYVqnB135VCNbdLymNx", "827945d7638c464bca9fc647"),
  track("Like a Tattoo", "Sade", "4PEGwWH4tL6H7dGl4uVSPg", "ee65bbd54f993b5f01d5c511"),
];

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];
