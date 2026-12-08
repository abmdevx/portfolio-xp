import type { Metadata, Viewport } from "next";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { ThemeProvider } from "@/components/layout/theme-provider";
import { NekoCat } from "@/components/neko/neko-cat";
import { NekoProvider } from "@/components/neko/neko-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { profile } from "@/data/profile";

import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} — React & React Native Developer`,
  description:
    "Portfolio of Abdullah Bin Mughira, a React & React Native developer building offline-first, animation-rich and performant products for web and mobile. Log on to explore.",
  icons: { icon: "/icon.svg" },
  authors: [{ name: profile.name, url: profile.socials.github }],
  openGraph: {
    title: `${profile.name} — React & React Native Developer`,
    description: profile.tagline,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

/**
 * Picks the display mode before first paint, so there is no flash: reduced motion → plain stacked
 * page, big screens → the pinned desktop, everything else → intro animation + stacked windows.
 * The scene controller keeps these classes up to date afterwards.
 */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* disableTransitionOnChange keeps CSS transitions from fighting the circular reveal */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <TooltipProvider>
            <NekoProvider>
              <NekoCat />
              {children}
              <Toaster position="top-center" />
            </NekoProvider>
          </TooltipProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
