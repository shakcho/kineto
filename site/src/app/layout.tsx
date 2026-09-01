import type { Metadata } from "next";
import {
  DM_Sans,
  Fraunces,
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Manrope,
  Outfit,
  Playfair_Display,
  Space_Grotesk,
  Space_Mono,
} from "next/font/google";

import "@/styles/globals.css";
import { Providers } from "@/components/site/providers";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

const fontDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Alternate display face exposed by the theme editor.
const fontGeo = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-geo",
  display: "swap",
});

/* -------------------------------------------------------------------------------------------------
 * Theme Studio font library.
 *
 * These are the faces a visitor can swap in live. `preload: false` keeps them out of the document
 * head — the @font-face rules ship, but the actual woff2 is only fetched when someone selects the
 * font, so the default page load still pays for four families, not eleven.
 *
 * Each exposes its own CSS variable; the studio swaps `--font-user-*` to point at one of them.
 * Keep this list in sync with FONTS in site/src/lib/theme-tokens.ts.
 *
 * next/font loaders must each be called and assigned to their own module-scope const — the SWC
 * plugin rewrites them at build time and can't follow them into an array literal.
 * ----------------------------------------------------------------------------------------------- */
const fontPlayfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: false,
});

const fontInstrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
  preload: false,
});

const fontOutfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  preload: false,
});

const fontDmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: false,
});

const fontManrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: false,
});

const fontPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

const fontSpaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
  preload: false,
});

const studioFontVars = [
  fontPlayfair.variable,
  fontInstrument.variable,
  fontOutfit.variable,
  fontDmSans.variable,
  fontManrope.variable,
  fontPlexMono.variable,
  fontSpaceMono.variable,
].join(" ");

export const metadata: Metadata = {
  title: "Kineto — a foundation for your React design system",
  description:
    "Built on shadcn/ui, Kineto gives you accessible React components, editable theme tokens, and shared motion presets for a design system you own.",
};

// Set an explicitly saved dark theme before paint. The site otherwise opens in its warm light theme.
const themeScript = `(function(){try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} ${fontGeo.variable} ${studioFontVars}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">
        <a
          href="#main-content"
          className="fixed left-3 top-3 z-50 -translate-y-20 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
