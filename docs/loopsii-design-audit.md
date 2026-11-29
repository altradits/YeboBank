# Loopsii.com — Element-by-Element Design Audit
Source: https://loopsii.com/ (Astro SSR, fetched 29 Nov 2026, ~371 KB HTML)
Purpose: record every observable design decision, then port the discipline (not the brand) to YeboBank.

## 1. Design tokens
- **Palette (CSS vars):** `--color-main:#c4f041` (acid lime, primary action/energy), `--color-lime-light:#e0f661` (highlight), `--color-apricot:#f3bd77`, `--color-coral:#fa8e66` (warm accents), `--color-sky:#bce6fa`, `--color-steel:#9ec3d5`, `--color-sage:#aac2aa` (cool neutrals), `--color-grey:#f0f0f0` (section alt), `#f6f6f4` / `#fafafa` (card washes), `--color-border:silver`, `--color-black:#000`, `--color-white:#fff`, copy ink `#1c1c1a` (warm near-black, not pure black), muted `#73736e / #9e9e96 / #6b6b66`.
- **Usage rule:** one loud color per moment. Lime = CTA/energy, sky/sage/apricot = illustration fills, warm black + grey = text. Never two saturated fills adjacent without a neutral gap.
- **Type:** Saans VF (display + body, wght 300–900, tight tracking −0.02em), Caveat VF (handwritten annotations only), Geist Mono (labels, eyebrows, data). H1 ~ clamp(48–110px), line-height 0.95–1.0; section H2 ~ clamp(28–56px); body 15–17px/1.5; micro-labels 11–12px mono uppercase.
- **Geometry:** pills for CTAs (`rounded-full`), cards `rounded-10/14/15/20`, chips `rounded-full`. Hairlines `1px` (`bg-border`, `bg-current/20`) everywhere instead of shadows. Shadows rare; depth comes from layering + color blocks.
- **Spacing:** section rhythm `py-section` ≈ 120px desktop / 80px mobile; container `px-cont` ≈ 40px desktop / 16–20 mobile; 12-col grid (`main-grid`), generous gaps (60–136px between bands).

## 2. Global chrome
- **Progress ticker:** thin top bar with `000 %` loader that fills on scroll — doubles as page progress.
- **Nav (floating card):** white `rounded-20` floating bar, centered, max-width ~910px, `px-30 py-30`. Left: wordmark. Center: exactly 3 text links (Why Loopsii / Features / Pricing). Right: single black pill CTA. No dropdowns, no icons, no second CTA. Links use **weight-hover** (font-weight 400→600 shift, no color change).
- **Legal strip (inside nav zone):** socials left (LinkedIn / X / Instagram as plain text links), `© Loopsii 2026` under them, Privacy + Terms right-aligned. Sets the footer tone early: minimal, text-only.

## 3. Buttons (signature interaction)
- **Structure:** `.btn_text-wrapper` = `rounded-full px-30 py-18`, white text; background stack = black solid base + 4 absolutely-positioned color layers (sage → sky → apricot → lime) with staggered `clip-path` wipe on hover.
- **Behavior:** rest = black pill; hover = colors sweep through in sequence ending on lime with ink text; focus-visible = 2px outline offset. Sizes: default 18px vertical pad, small variant for nav.
- **Lesson:** one primary button style site-wide; hover is a *color story*, not a lift (no translate/scale).

## 4. Hero (split-grid, not centered)
- **Layout:** full viewport height (`h-(--screen-h)`), two rows. Top row: 12-col grid — H1 spans 8 cols left (`One app for / your [rotating word]`), supporting H2 spans 4 cols right, bottom-aligned (`self-end`, max 20em). Hairline divider under the row.
- **Rotating word:** `hero_titles` vertical rotator cycling 11 nouns (invoices → time tracking → client calls → proposals → QA rounds → recordings → contracts → follow-ups → clients → deliverables → projects). One word visible, ink color, same size as headline.
- **Bottom row:** geometric mosaic (`hero-el`, 21-col grid) of flat SVG shapes — squares, circles, quarter-arcs, arches, diamonds, triangles — filled with the six accents. Pure decoration, no product shot. Grid hairlines (`grid-lines`) behind it.
- **Copy discipline:** H1 is 4 words + 1 rotating noun; H2 is one sentence (value prop + mechanism). No eyebrow pill, no dual CTA above the fold.

## 5. Problem / distraction section
- **Pattern:** sticky-scroll narrative (`h-[calc(var(--screen-h)*3)]`): headline `Too many things pulling you away from the work that actually matters` with parenthetical `( )` framing device; floating objection chips (`Forgot to start the timer`, `Where's that file?`, `Did I send that invoice?`…) drift at different parallax speeds (`--px * --wave`).
- **Payoff row:** `That's why Loopsii exists` + single CTA. Problem → bridge → CTA in one viewport sequence.

## 6. Product demo (scroll-pinned dashboard)
- **Desktop:** pinned 3D-tilted app frame (`adm-*` vars: perspective 130cqw, tilt 2, zoom 0.8–1.12) with chrome bar (26px), side plates, labeled modules: Scope / Feedback / Money / Closing / Deal / Communication / Kickoff / Balance.
- **Module cards:** white `rounded-10 p-15`, mono micro-labels (`label-loop.svg` tag), status pills (`Needs input`, `awaiting your reply`, `Paid $3,200 / Awaiting $1,850 / Overdue $980`), tabular numerals, 1px borders. Invoice card shows line items + subtotal + `Create + send` / `Mark as paid` actions.
- **Mobile:** same content reflows to stacked cards (separate `dashboard` section, `min-[1024px]:hidden` swap) — no horizontal scroll, no tiny iframe.

## 7. Comparison band ("Your workflow shouldn't cost this much")
- **Pattern:** `the copy-paste tax` hand-annotation + table-like rows pitting Notion/Docs/tasks (greyed, struck) vs Loopsii (lime row). One row per competitor, hairline separators, no cards-in-cards.

## 8. Feature grid (#features)
- **Structure:** 3 meta-groups (`Turn a conversation into a project` / `Keep every project moving` / `Wrap up, deliver, and get paid` + `Know what's coming next`), each with 3–6 items (Clients & projects, Proposal builder, Agreements, Client portal, Screen recordings, Ask Loopsii, AI Meeting Assistant, Time tracking, Gantt, Dictation, Change requests, Time reports, Invoices, Deliverables, Pre-meeting briefs, Pipeline, Income goals, Capacity check).
- **Item card:** white, small SVG glyph, 2-line title + 1-line description, hairline top rule. No icon-in-rounded-square repetition — glyphs differ per item.

## 9. Testimonials (#testimonials)
- **Carousel:** `aria-roledescription=carousel`, heading `Heard from the early ones.`, cards with quote (2–3 sentences), name + role (`Isabel Moranta, Design director`). Muted track, one highlighted card. Non-auto-playing; arrow controls.

## 10. Pricing (#pricing)
- **Model:** `One Plan. Everything included.` Toggle Monthly ($12/mo, lime) / Yearly ($10/mo billed $120, sky, `Save 17%` pill). Amount in display type, period in small copy, note in mono.
- **Checklist:** `What's included` — 6 plain checkmark rows (Unlimited projects/clients/time, recordings + AI summaries, dictation, tasks/invoices/clients, AI assistant). CTA `Try it free for 14 days` + arrow glyph. No tiers, no comparison matrix.

## 11. Roadmap + waitlist + FAQ
- **Roadmap:** sticky tall section (`h-4x viewport`) with lit progress markers (`roadmap-lit-*`), items: `No fake launch dates. Just the actual plan.` Honest status labels, no dates invented.
- **Waitlist:** single email field + black pill CTA on grey wash.
- **FAQ (#faq):** `Good questions, straight answers.` 7 items, accordion, schema.org FAQPage JSON-LD. Answers are 1–3 sentences, plainspoken (`No. Loopsii for Mac records on your Mac, so your client sees just you.`). No marketing filler.

## 12. Outro + footer
- **Outro:** full-viewport video band (`footer-dual.mp4`) with centered CTA `Go back to doing the work` + `Sign up for free`.
- **Footer:** repeats the nav-legal pattern — socials + © left, Privacy/Terms right, on white. No sitemap columns, no newsletter, no badge wall.

## 13. Motion + a11y system
- **Easing:** `--ease:.8s cubic-bezier(.84,0,.16,1)` (expo-out), `--fast-ease:.6s` same curve; color fades `.4s ease-out`.
- **Scroll:** pinned scenes, parallax multipliers per layer, clip-path text reveals (`Title` module), weight-hover links. Respects reduced motion (pinned sections collapse to static stacks).
- **A11y:** sr-only H1 + aria-hidden visual headline, labelled carousel, labelled FAQ anchors, focus-visible rings, warm-black-on-white contrast ≥ 12:1, mono labels never below 11px.

## 14. What YeboBank adopts (mapped, not copied)
| Loopsii device | YeboBank translation |
|---|---|
| 3-link floating white nav + 1 CTA | Slim dark-glass pill: 6 links kept but de-emphasized; single gold primary CTA, sign-in as text |
| Black pill + 4-color hover sweep | Forest pill + gold/emerald sweep on hover (brand-safe) |
| Split hero (H1 left, H2 right-bottom, hairline) | Verb left, supporting sentence right-bottom, live-rate hairline meta row |
| Geometric mosaic band | Thin gold/emerald mosaic hairline strip under hero (no mascot) |
| Scroll-pinned demo + status pills | Keep sticky phone; add mono micro-labels + status pills to vault/STK cards |
| One-plan pricing + checklist | Converter footnote → "One rate" panel: 0% fee + live BTC rate + checklist |
| Testimonial carousel | Factual trust strip (47 counties / agents / yield) — no invented quotes |
| FAQ accordion + JSON-LD | Real FAQ (testnet, fees, M-Pesa, custody) + JSON-LD |
| Section rhythm 120/80 + hairlines | Standardize `.sec` padding + `.hairline` dividers |
| Weight-hover links, expo easing, reduced-motion | Port easing vars + `prefers-reduced-motion` guard |
