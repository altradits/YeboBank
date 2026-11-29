"use client";

import React, { useEffect } from "react";
import { useRevealAll } from "@/components/ui/useReveal";
import SiteNav from "@/components/landing/SiteNav";
import OrbitalHero from "@/components/landing/OrbitalHero";
import FeatureSections from "@/components/landing/FeatureSections";
import { Lightning } from "@/components/landing/Highlights";
import InvestSection from "@/components/landing/InvestSection";
import Converter from "@/components/landing/Converter";
import TrustStrip from "@/components/landing/TrustStrip";
import FaqSection from "@/components/landing/FaqSection";
import { ClosingCTA, SiteFooter } from "@/components/landing/Footer";

export default function HomePage() {
  useRevealAll();
  useEffect(() => {
    // 2050 theme: dark system + future layer while landing is mounted.
    const root = document.documentElement;
    const prevTheme = root.dataset.theme ?? "light";
    root.dataset.theme = "dark";
    document.body.classList.add("landing-page", "landing-2050");
    const meta = document.querySelector('meta[name="theme-color"]');
    const prevColor = meta?.getAttribute("content") ?? null;
    meta?.setAttribute("content", "#020604");
    return () => {
      root.dataset.theme = prevTheme;
      document.body.classList.remove("landing-page", "landing-2050");
      if (meta && prevColor) meta.setAttribute("content", prevColor);
    };
  }, []);
  return (
    <div style={{ '--maxw': '1680px' } as React.CSSProperties}>
      <div className="landing-above-fold">
        <SiteNav />
        <OrbitalHero />
      </div>
      <TrustStrip />
      <FeatureSections />
      <Lightning />
      <InvestSection />
      <Converter />
      <FaqSection />
      <ClosingCTA />
      <SiteFooter />
    </div>
  );
}
