import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import type { CSSProperties, ReactNode } from "react";
import { CommandConsole } from "@/components/CommandConsole";
import { KaitoOrb } from "@/components/KaitoOrb";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { ACTIVE_TEMPLATE, TEMPLATES } from "@/config/templates";
import { PROFILE } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

const title = `${PROFILE.name} — ${PROFILE.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${PROFILE.name}` },
  description: PROFILE.subheadline,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: PROFILE.name,
    title,
    description: PROFILE.subheadline,
    locale: "en_US",
  },
  twitter: { card: "summary", title, description: PROFILE.subheadline },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090C" },
    { media: "(prefers-color-scheme: light)", color: "#F5F6F8" },
  ],
};

const template = TEMPLATES[ACTIVE_TEMPLATE];
const templateVars = {
  "--blur": template.blur,
  "--radius": template.radius,
  "--accent-dark": template.accent.dark,
  "--accent-light": template.accent.light,
  "--on-accent-dark": template.onAccent.dark,
  "--on-accent-light": template.onAccent.light,
} as CSSProperties;

// Runs before paint so returning visitors never see the intro flash.
const skipIntro = `try{if(sessionStorage.getItem("st-preloaded"))document.documentElement.setAttribute("data-preloaded","")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      style={templateVars}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: skipIntro }} />
        <noscript>
          <style>{`.preloader{display:none!important}.vapor-text{opacity:1!important}.hero-reveal,main [style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SmoothScrollProvider>
            <a
              href="#main"
              className="sr-only z-[110] rounded-full bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              Skip to content
            </a>
            <Preloader />
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
            <CommandConsole />
            <KaitoOrb />
            <CustomCursor />
            <NoiseOverlay />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
