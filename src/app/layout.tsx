import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { CommandConsole } from "@/components/CommandConsole";
import { KaitoOrb } from "@/components/KaitoOrb";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { ACTIVE_TEMPLATE, PREVIEW_KEY, TEMPLATE_ALIASES, TEMPLATES } from "@/config/templates";
import { PROFILE } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const bigShoulders = Big_Shoulders({ subsets: ["latin"], variable: "--font-big-shoulders" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

const title = `${PROFILE.name} — ${PROFILE.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${PROFILE.name}` },
  description: PROFILE.subheadline,
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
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
  icons: { icon: `/icon-${TEMPLATES[ACTIVE_TEMPLATE].tone}.svg` },
};

const tone = TEMPLATES[ACTIVE_TEMPLATE].tone;
const themeColors = { ember: ["#0A0809", "#F3ECE3"], cool: ["#08090C", "#EEF2F8"] }[tone];

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: themeColors[0] },
    { media: "(prefers-color-scheme: light)", color: themeColors[1] },
  ],
};

// One rule per template, so switching is just an attribute change on <html>.
const templateCss = Object.entries(TEMPLATES)
  .map(
    ([id, t]) =>
      `html[data-template="${id}"]{--blur:${t.blur};--radius:${t.radius};--accent-dark:${t.accent.dark};--accent-light:${t.accent.light};--on-accent-dark:${t.onAccent.dark};--on-accent-light:${t.onAccent.light}}`,
  )
  .join("");

// Applies a ?template=blue preview before paint.
const tones = Object.fromEntries(Object.entries(TEMPLATES).map(([id, t]) => [id, t.tone]));
const applyPreview = `try{var a=${JSON.stringify(TEMPLATE_ALIASES)},t=${JSON.stringify(tones)},q=new URLSearchParams(location.search).get("template"),v=q||sessionStorage.getItem("${PREVIEW_KEY}"),id=a[v]||v;if(t.hasOwnProperty(id)){var d=document.documentElement;d.dataset.template=id;d.dataset.tone=t[id];sessionStorage.setItem("${PREVIEW_KEY}",id)}}catch(e){}`;

// Runs before paint so returning visitors never see the intro flash.
const skipIntro = `try{if(sessionStorage.getItem("st-preloaded"))document.documentElement.setAttribute("data-preloaded","")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-template={ACTIVE_TEMPLATE}
      data-tone={tone}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${bigShoulders.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* The site ships its own dark mode; this stops Dark Reader rewriting it before React loads. */}
        <meta name="darkreader-lock" />
        <style dangerouslySetInnerHTML={{ __html: templateCss }} />
        <script dangerouslySetInnerHTML={{ __html: applyPreview }} />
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
