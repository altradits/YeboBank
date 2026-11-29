import type { Metadata } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./brand-2050.css";
import { RateProvider } from "@/lib/rate-context";
import DemoBanner from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "YeboBank — Demo (test sats only, no real money)",
  description:
    "Open-source demo of a Bitcoin savings concept for Kenya on test networks. Simulated interest, test sats only, no real money.",
};

// Applies the persisted theme before first paint (no flash). Default: dark.
// Kit §10: persisted as `yebo-theme` by the TopBar toggle.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('yebo-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="dark">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#020604" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.7.0/dist/tabler-icons.min.css"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <DemoBanner />
        <RateProvider>{children}</RateProvider>
      </body>
    </html>
  );
}
