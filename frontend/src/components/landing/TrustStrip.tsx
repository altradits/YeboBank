"use client";

import type { ReactNode } from "react";

// Trust strip (Loopsii §9): factual figures from the app's own data.
// No invented testimonials — every number is already stated elsewhere on-page.

const CELLS: { value: ReactNode; label: string }[] = [
  { value: <>47</>, label: "Kenyan counties covered" },
  { value: <><em>0%</em> fee</>, label: "Cross-border exchange" },
  { value: <><em>5.2%</em></>, label: "Simulated vault yield" },
  { value: <>30<em>s</em></>, label: "To open free account" },
];

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="YeboBank at a glance">
      <div className="wrap">
        {CELLS.map((c) => (
          <div key={c.label} className="trust-cell reveal">
            <span className="t-val">{c.value}</span>
            <span className="t-label">{c.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
