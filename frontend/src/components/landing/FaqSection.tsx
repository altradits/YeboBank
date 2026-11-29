"use client";

import { useState } from "react";

// FAQ accordion (Loopsii §11): short, plainspoken answers + FAQPage JSON-LD.
// Every answer reflects the demo's real behavior (test sats, no real money).

const ITEMS: { q: string; a: string }[] = [
  {
    q: "Is this real money?",
    a: "No. YeboBank is an open-source demo running on test networks. Every balance, yield figure, and conversion uses simulated test sats — nothing here moves real funds.",
  },
  {
    q: "How do deposits from M-Pesa work?",
    a: "In the demo, a deposit simulates an STK push: you enter an amount, confirm with your PIN flow, and test sats land in your vault instantly. No real M-Pesa charge happens.",
  },
  {
    q: "What does the 5.2% vault yield mean?",
    a: "It is a simulated rate showing how locked test sats would grow with monthly compounding. It demonstrates the mechanic, not a promised return.",
  },
  {
    q: "Do I need a smartphone or internet?",
    a: "For the app, yes — but the agent network is designed so cash members can save and withdraw through neighbourhood agents across all 47 counties without a phone of their own.",
  },
  {
    q: "What is a Lightning address?",
    a: "An email-like way to receive Bitcoin over Lightning, such as wanjiku@yebobank.com. Anyone can pay it from any Lightning wallet, with no border delays or fees.",
  },
  {
    q: "Who holds my savings?",
    a: "In this demo, custody is simulated. The production vision is self-custody with group-voted chamas: every transaction visible to members, payouts released only by vote.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ITEMS.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };

  return (
    <section className="sec faq-sec" id="faq" aria-labelledby="faq-h">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 className="h2" id="faq-h">
            Questions.
            <br />
            <span className="gold-accent">Straight answers.</span>
          </h2>
          <p className="lead">
            What the demo does, what it simulates, and what it never touches.
          </p>
        </div>
        <div className="faq-list reveal d1">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="faq-item" data-open={isOpen}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  id={`faq-q-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {item.q}
                  <i className="ti ti-plus" aria-hidden="true" />
                </button>
                <div
                  className="faq-a"
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                >
                  <div className="faq-a-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
