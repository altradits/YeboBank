"use client";

import React, { useEffect } from "react";
import { useRevealAll } from "@/components/ui/useReveal";
import SiteNav from "@/components/landing/SiteNav";
import Hero from "@/components/landing/Hero";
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
    document.body.classList.add("landing-page");
    return () => document.body.classList.remove("landing-page");
  }, []);
  return (
    <div style={{ '--maxw': '1680px' } as React.CSSProperties}>
      <div className="landing-above-fold">
        <SiteNav />
        <Hero />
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
