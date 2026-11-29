# YeboBank Brand Kit

**Version 7.0 · The 2050 Edition — the single source of truth for how YeboBank looks, moves, speaks, and behaves.**

This document serves everyone who touches the brand: designers, developers, marketers, founders,
sales teams, agents, and community contributors. If a decision about YeboBank's presentation isn't
covered here, propose an addition — don't invent a one-off.

v7.0 was extracted from the live product at <https://yebobank.vercel.app/> and rebuilt for the
next twenty-five years: dark-first deep-space UI, Inter Tight display voice, live-data hero,
and one theme system across landing and app. Previous versions' rules stand except where this
edition explicitly overrides them (§2.4, §3, §4, §6, §7, §10).

Framework references: [Material Design 3](https://m3.material.io/) (type roles, motion tokens,
state layers, theming), [Material 1](https://m1.material.io/#) (ink-and-paper depth metaphor),
and [Google Design](https://design.google/) (clarity-first product storytelling). We borrow their
*systems*, never their look — YeboBank is Kenyan, warm, and forest-and-gold, not Google-blue.

---

## 1. Brand Foundations

### Vision

YeboBank is an open-source Bitcoin savings bank for Kenya. Every design decision should
communicate **financial confidence**, **community trust**, and **technological clarity** —
without feeling foreign, corporate, or inaccessible.

### Mission

Give low-income earners a way to pool capital, grow savings, and protect their money from
inflation — through cash agents they already know, chamas they already run, and rails
(M-Pesa, Lightning) they already use.

### Brand personality

| Trait          | Means                                        | Never means                    |
|----------------|----------------------------------------------|--------------------------------|
| Trustworthy    | Qualified promises, visible math, receipts   | Stiff, legalistic, cold        |
| Neighbourly    | Speaks like a knowledgeable friend           | Slang-heavy, unprofessional    |
| Precise        | Mono digits, exact sats, live rates          | Jargon walls, dev-speak        |
| Grounded       | Kenyan references, earth-tone palette        | Safari clichés, poverty tropes |
| Quietly modern | Motion with purpose, dark-first UI           | Flashy, neon, crypto-bro       |

### Who uses this kit

- **Designers** — §3–§9 (color, type, shape, motion, components)
- **Developers** — §10 (implementation tokens), plus every table's CSS variables
- **Marketers & sales** — §11–§12 (voice, messaging, boilerplates)
- **Founders & partners** — §1, §12 (story, one-liners, brand protection)

---

## 2. Brand Name & Logo

### 2.1 Name rules

- **YeboBank** — one word, camel case, always. Never: Yebo Bank, yebobank (prose), YEBOBANK, Yebo-Bank.
- In URLs and code: `yebobank` (all lowercase, no separator).
- Tagline: **"Save in Bitcoin. Spend in shillings."** Agent variant: *"Cash in and out, down the street."*

### 2.2 The mark — The Chevron

The logomark is an upward-opening **chevron** (∧) in gold on a deep navy rounded square.
Two bold strokes converge at a bright peak, expressing a single idea: *your savings rise*.

The shape is a combination mark — the geometric icon pairs with the "YeboBank" wordmark in
all nav, footer, and marketing contexts. The icon alone serves as the app icon and favicon.

**Design rationale:**
- **Upward convergence** → savings growing over time; inflation beaten
- **Deep navy field** → institutional authority, trust, long-term thinking
- **Gold gradient** (bright crown → brand gold → deep amber) → value, Bitcoin, premium
- **Peak cap** (solid gold circle at apex) → the high point; a goal reached; money compounding
- **Open base** → honest; nothing hidden; the books are open (consistent with §11 transparency voice)

**Construction (40 × 40 viewBox):**

| Element       | Spec                                                                              |
|---------------|-----------------------------------------------------------------------------------|
| Canvas        | 40 × 40 px viewBox · `rx="9"` rounded square                                     |
| Background    | Linear gradient `#080D1E → #111828` (NW → SE, deep navy)                         |
| Ambient glow  | Radial `#C49020` at 20% opacity, centered at apex `(20, 11)`, spread `22 × 18`   |
| Chevron path  | `M8 31 L20 11 L32 31` · open path, no fill                                       |
| Stroke        | `url(gold-gradient)` · `stroke-width="5.5"` · `stroke-linecap="round"` · `stroke-linejoin="round"` |
| Gold gradient | 3-stop top→bottom: `#F0CC58` (0%) → `#C49020` (58%) → `#8A5E08` (100%)          |
| Peak cap      | Circle at `(20, 11)` · `r="3"` · fill `#F0CC58` (brightest gold, apex marker)   |

**Wordmark (v7.0):** "YeboBank" in Inter 700, `letter-spacing: -0.02em`, placed to the right
of the mark at `gap: 11px`. Playfair Display is retired from the wordmark and reserved for
heritage accents only (Mlinzi steward headers, investor statements).

### 2.3 Logo variants

| Variant                | Usage                                                    | Background        |
|------------------------|----------------------------------------------------------|-------------------|
| Mark + wordmark        | Nav bars, footers, marketing headers                     | Dark or light     |
| Mark only (icon)       | App icon, favicon, browser tab, avatar, embossed items   | Navy (canonical)  |
| Wordmark only          | Co-branded slide decks, press kit after mark appears     | Any               |
| On light background    | Light-theme nav — navy bg sits on cream/white naturally; no change needed | Ivory / white |

### 2.4 Favicon

The favicon is the same 40 × 40 SVG mark. It omits the ambient glow overlay (saves bytes; irrelevant at 16 × 16) but is otherwise identical to the in-app mark:

- Chevron `stroke-width="5.5"` → renders as ~2.2 px arms at 16 × 16 display size
- Peak cap `r="3"` → renders as ~1.2 px solid dot — visible and distinctive at the apex
- 3-stop gold gradient preserved — even at small sizes the top-to-bottom warmth reads
- Declared `purpose: "any maskable"` in `site.webmanifest`
- Files: `frontend/public/favicon.svg` · `frontend/public/site.webmanifest`

**Favicon simplification principle (from favicon best-practice guidelines):**
> *"Simplicity is the key to an effective favicon."* Replace intricate elements with a bold, high-contrast version. At 16 × 16 only the chevron and its gold cap need to read — and they do.

### 2.5 Minimum size & clear space

- Minimum mark size: **20 px** rendered height (mark-only)
- Minimum combination: **140 px wide** (mark + wordmark)
- Clear space: equal to the mark's rendered height on all four sides
- Never scale below 16 px (the favicon floor)

### 2.6 Do / Don't

| Do                                                        | Don't                                                        |
|-----------------------------------------------------------|--------------------------------------------------------------|
| Use the `LogoMark` component (`ui/LogoMark.tsx`) in-app  | Redraw or rasterise the mark outside these files             |
| Pair the navy mark with the cream/white wordmark on dark  | Place the navy mark on a navy page background                |
| Keep both arms symmetrical — `x1=8`, `x2=32`, apex `x=20`| Alter proportions or flatten the apex angle                  |
| Use only the four defined gold stops for any gold element | Add glow effects, drop shadows, or outline strokes externally|
| Reserve lime for UI data indicators only                  | Reintroduce lime into the logomark                           |

---

## 3. Color

### 3.0 The 2050 space palette (v7.0 — dark is the default theme)

Extracted from the live product and deepened for the next era. Page backgrounds go
near-black with a green cast; text goes warm white; gold and emerald carry all emphasis:

| Token        | Dark (default)              | Light (toggle)              | Usage                          |
|--------------|-----------------------------|-----------------------------|--------------------------------|
| `--ivory`    | `#020604` (space black)     | `#F8FAF8`                   | Page background                |
| `--surface`  | `#0A1410`                   | `#FFFFFF`                   | Cards, modals                  |
| `--surface-2`| `#0C1811`                   | `#F2F7F4`                   | Raised panels                  |
| `--text`     | `#EAF3EC`                   | `#071911`                   | Primary text                   |
| `--muted`    | `rgba(200,225,208,.72)`     | `#334D3F`                   | Secondary text                 |
| `--border`   | `rgba(120,220,160,.14)`     | `rgba(10,40,25,.12)`        | Hairlines, dividers            |
| `--gold-text`| `#E3B93C` (signal gold)     | `#785400`                   | Gold text, prices, emphasis    |
| `--emerald`  | `#4ADE80` (signal emerald)  | `#108A4F`                   | Success, live, growth          |

Rules: one luminous accent per viewport — gold for value, emerald for life. Never solid
white surfaces in dark mode (exception: QR quiet zones, which must stay scannable).
Never purple/blue gradients, never glow-everywhere: a single ambient radial at the top
of the landing page is the only atmospheric wash.

### 3.1 Brand palette

Light mode values shown; dark mode overrides in parentheses where they differ.

| Name         | Light hex  | Dark hex   | CSS variable     | M3 role equivalent        | Usage                                    |
|--------------|------------|------------|------------------|---------------------------|------------------------------------------|
| Ink          | `#040C07`  | `#040C07`  | `--ink`          | surface (dark)            | Primary dark page background             |
| Forest Deep  | `#0A3020`  | `#0A3020`  | `--forest`       | surface-variant           | Button bg on light sections, authority   |
| Forest Mid   | `#1A5C3C`  | `#1A5C3C`  | `--forest-mid`   | primary-container         | App btn-primary base (dark mode boosts to emerald-deep) |
| Emerald      | `#077A3C`  | `#1CB460`  | `--emerald-deep` | primary                   | Success, savings growth, section CTAs (dark) |
| Lime         | `#96C244`  | `#96C244`  | `--lime`         | secondary                 | Live indicators, M-Pesa/Agents CTAs, section accents |
| Gold         | `#A87400`  | `#A87400`  | `--gold`         | tertiary                  | Premium CTAs (Lightning, ClosingCTA), Bitcoin |
| Gold Soft    | `#C49020`  | `#BCA030`  | `--gold-soft`    | tertiary-container        | Gold on dark sections, hover states       |
| Gold Text    | `#785400`  | `#BEA040`  | `--gold-text`    | on-tertiary-container     | Gold on light backgrounds, accent text   |
| Terra        | `#BC5016`  | `#BC5016`  | `--terra`        | error/warning             | Warnings, destructive actions             |

**Logo palette (mark-specific — separate from the site UI palette):**

| Name        | Hex        | Role in mark                                           |
|-------------|------------|--------------------------------------------------------|
| Navy Deep   | `#080D1E`  | Background gradient start — deepest navy               |
| Navy Mid    | `#111828`  | Background gradient end — warm dark navy               |
| Gold Crown  | `#F0CC58`  | Chevron apex, peak cap — brightest, catches light first|
| Gold Brand  | `#C49020`  | Chevron midpoint — the canonical brand gold            |
| Gold Amber  | `#8A5E08`  | Chevron base — deep warm amber for gradient depth      |

### 3.2 Neutral scale

| Token       | Dark mode                 | Light mode                | Usage               |
|-------------|---------------------------|---------------------------|---------------------|
| `--text`    | `#F0EDE6`                 | `#1A2419`                 | Primary text        |
| `--muted`   | `rgba(240,237,230,.72)`   | `rgba(26,36,25,.72)`      | Secondary text      |
| `--soft`    | `rgba(240,237,230,.45)`   | `rgba(26,36,25,.45)`      | Tertiary text       |
| `--surface` | `rgba(255,255,255,.04)`   | `rgba(255,255,255,.82)`   | Card surfaces       |
| `--border`  | `rgba(255,255,255,.09)`   | `rgba(26,36,25,.14)`      | Borders, dividers   |

### 3.3 State layers (M3 pattern)

Interactive surfaces communicate state with a translucent overlay of the content color —
never by swapping to an unrelated color:

| State    | Overlay opacity | Example                                        |
|----------|-----------------|------------------------------------------------|
| Hover    | 8%              | `rgba(255,255,255,.08)` on dark card actions   |
| Focus    | 12% + 2px ring  | Ring color = the component's accent            |
| Pressed  | 12%             | Combine with `scale(0.98)` where tactile       |
| Dragged  | 16%             | Reserved for future reorder interactions       |
| Disabled | content at 38%  | Never remove the element; dim it               |

### 3.4 Usage rules

- **Gold** for primary CTAs only — one gold button per viewport.
- **Emerald** for success, savings growth, and confirmation states.
- **Lime** for live data, indicators, and secondary highlights — never for text on gold, never gold text on lime (contrast fails).
- Dark sections use `rgba` overlays, never opaque fills — maintain depth.
- Money-in is always emerald; money-out is neutral or terra, never red-alarm.

### 3.5 Accessibility

- Body text ≥ 4.5:1 contrast against its background; large display text ≥ 3:1.
- Interactive targets ≥ 44×44px on touch.
- Color never carries meaning alone: pair with icon or label (credit ✓ + emerald, debit ✕ + neutral).

---

## 4. Typography

### 4.1 Font stack

| Role    | Font                    | Variable         | CSS var name      | Fallback   |
|---------|-------------------------|------------------|-------------------|------------|
| Display | **Inter Tight**         | `--font-display` | `--font-inter`    | sans-serif |
| Body    | **Inter**               | `--font-body`    | `--font-inter`    | sans-serif |
| Mono    | **JetBrains Mono**      | `--font-mono`    | `--font-jetbrains`| monospace  |
| Heritage| **Playfair Display**    | —                | `--font-playfair` | serif      |

All fonts are self-hosted via `@fontsource-variable` with `display: swap` — zero layout shift,
zero render-blocking requests.

**Why these fonts (v7.0):** Inter Tight at 800 weight with `-0.03em` tracking is the voice of
2050 — engineered, confident, legible from a 4-inch phone to a billboard. Inter carries body
with the same neutrality at every size. JetBrains Mono renders sats, Lightning addresses, and
rates with technical precision (tabular digits ensure balances never jitter). Playfair Display
steps back to heritage duty: wordmark-adjacent lockups, Mlinzi steward headers, investor
statements — anywhere the brand needs to feel custodial rather than orbital.

### 4.2 Type scale (M3 role naming)

Mapped to Material 3's display/headline/title/body/label roles so any designer or dev familiar
with Material can navigate instantly:

| M3 role        | YeboBank token | Size                        | Font             | Weight  | Usage                          |
|----------------|----------------|-----------------------------|------------------|---------|--------------------------------|
| Display Large  | Hero H1        | `clamp(54px, 9.5vw, 124px)` | Inter Tight      | 800     | Landing hero headline          |
| Headline Large | Section H2     | `clamp(30px, 4.4vw, 46px)`  | Inter Tight      | 800     | Feature section headings       |
| Headline Small | Page title     | 24–32px                     | Inter Tight      | 700     | App page titles                |
| Title Medium   | Card title     | 16–17px                     | Inter            | 600     | Card headings, modal titles    |
| Body Large     | Lead           | 18px                        | Inter            | 400     | First paragraph of sections    |
| Body Medium    | Body           | 15–16px                     | Inter            | 400     | All body copy, card text       |
| Label Large    | Button         | 15px                        | Inter            | 600     | Button labels                  |
| Label Medium   | Kicker         | 13–14px                     | Mono             | 500     | Kickers, stat labels, nav      |
| Label Small    | Micro          | 10–12px                     | Mono             | 400–500 | Timestamps, footnotes, readouts|

### 4.3 Weight & spacing conventions

- `800` display headings, hero numerals (sat counter, inflation comparison) · `700` logotype,
  bold stats, buttons · `600` card titles, emphasis · `500` nav items · `400` body.
- Display headings `letter-spacing: -0.03em to -0.045em` (Inter Tight earns its name);
  body text default (`0`); mono data `-0.02em to 0.01em`; all-caps labels `0.06em–0.1em`,
  kickers up to `0.22em`.
- Numbers that change (balances, rates) always in mono — layout never shifts.

---

## 5. Shape & Space

### 5.1 Spacing scale — base unit 4px

| Token | Value | Usage                                      |
|-------|-------|--------------------------------------------|
| `xs`  | 4px   | Icon padding, micro gaps                   |
| `sm`  | 8px   | Inline element gaps                        |
| `md`  | 16px  | Default padding, card insets               |
| `lg`  | 24px  | Section sub-gaps, form rows                |
| `xl`  | 40px  | Between major elements                     |
| `2xl` | 64px  | Section padding (tablet)                   |
| `3xl` | 104px | Section padding (desktop), two-column gaps |

### 5.2 Shape scale (border radius)

| Token      | Value  | M3 equivalent | Usage                            |
|------------|--------|---------------|----------------------------------|
| `--r-sm`   | 8px    | small         | Tags, chips, small inputs        |
| `--r-md`   | 14px   | medium        | Cards, modal surfaces            |
| `--r-lg`   | 22px   | large         | Feature panels, large containers |
| `--r-pill` | 999px  | full          | Buttons, badges, pill chips      |

Rule of thumb: the bigger the surface, the bigger the radius. Never mix radii on sibling elements.

### 5.3 Elevation & depth (Material 1 heritage)

YeboBank's dark theme expresses elevation the M1 "ink on paper" way — higher surfaces are
*lighter overlays*, not bigger shadows:

| Level | Surface treatment                      | Example                    |
|-------|----------------------------------------|----------------------------|
| 0     | `--ink` background                     | Page background            |
| 1     | `rgba(255,255,255,.04)` + border       | Cards                      |
| 2     | `rgba(255,255,255,.07)`                | Hovered action tiles       |
| 3     | Solid dark + `box-shadow` + color glow | ATM card, modals, tooltips |

Light theme inverts to soft shadows on ivory. Shadows never exceed `0 14px 44px rgba(0,0,0,.55)`.

---

## 6. Motion

Adapted from [M3 motion](https://m3.material.io/styles/motion/overview/how-it-works): motion is
for *comprehension* — showing where things come from and go — never decoration.

### 6.1 Easing tokens

| Token                | Curve                            | Use                                 |
|----------------------|----------------------------------|-------------------------------------|
| Emphasized (default) | `cubic-bezier(0.2, 0, 0, 1)`    | Reveals, modals, anything on-screen |
| Expo (v7.0)          | `cubic-bezier(0.84, 0, 0.16, 1)`| Hero moments, accordions, showcase  |
| Standard             | `ease-out`                       | Hover states, small transitions     |
| Exit                 | `ease-in` (accelerate)           | Elements leaving the screen         |

### 6.2 Duration tokens

| Token  | Value     | Use                                        |
|--------|-----------|--------------------------------------------|
| short  | 150–200ms | Hover, focus, state layers                 |
| medium | 300–400ms | Modals, dropdowns, chips                   |
| long   | 500–700ms | Section reveals, page-level transitions    |
| count  | 1400ms    | Count-up numerals (cubic easing)           |

### 6.3 House patterns

- Page reveals: `opacity 0→1`, `translateY 24px→0`, `0.6s ease-out`; stagger with `.d1/.d2/.d3` (+0.1s each).
- Transition patterns (M3): **fade-through** for tab/filter swaps; **container transform** for
  card→detail (the card visually becomes the page); **shared-axis Y** for step flows (deposit → PIN → done).
- Pulse rings 2.4–2.8s infinite (agent map); bolt breathe 2.4s drop-shadow oscillation.
- Orbital canvas (v7.0 hero): one rAF loop, DPR-capped at 2, paused offscreen and when
  the tab hides; mouse parallax lerped at 0.045, pointer-fine only.
- Exits always animate (v7.0): modals and menus play a 180ms ease-in exit via
  delayed unmount — nothing may snap shut.
- Scroll/pointer handlers coalesce to one state flush per frame; wheel deltas accumulate,
  never drop.
- `prefers-reduced-motion`: count-ups jump to final value; pulses, parallax, and canvas
  loops stop (one static frame); reveals become plain fades; enter/exit animations collapse
  to near-instant.

---

## 7. Components

### 7.1 Buttons

| Variant       | Class         | Dark-section bg              | Light-section bg | Text      | Usage                                     |
|---------------|---------------|------------------------------|------------------|-----------|-------------------------------------------|
| Primary       | `.btn-primary`| `#1CB460` (bright emerald)   | `#0A3020` (forest)| `#fff`   | Save, Chama, Trust CTAs; in-app confirms  |
| Gold          | `.btn-gold`   | `#C49020` (gold-soft)        | `#A87400` (gold) | `#1A0E00` | Lightning, ClosingCTA; one per viewport   |
| Lime          | `.btn-lime`   | `#96C244`                    | `#6A9C28`        | `#fff`    | M-Pesa, Agents CTAs; live/active actions  |
| Ghost on dark | `.btn-ghost.on-dark` | transparent + `rgba(255,255,255,.35)` border | — | 85% white | Secondary landing actions |
| Ghost         | `.btn-ghost`  | transparent + var(--border)  | same             | var(--text)| App secondary actions                    |
| Destructive   | `.btn-ghost` + terra styling | — | — | terra | Always confirm-gated |
| Hero          | `.hero-btn`   | Frosted glass `rgba(255,255,255,.06)` | `#0A3020` solid (in `#inflation`) | var | Hero + Inflation CTA |

**Button principle:** No glow, no gradient on button surfaces, no outsized shadows. One gold button per scroll viewport for the primary CTA; emerald for savings/growth flows; lime for mobile/location/active flows. Hover = subtle lift `translateY(-2px)` + one shade brighter, nothing more.

**Landing section CTA map (page order):**
| Section    | Variant   | Label                      |
|------------|-----------|----------------------------|
| Hero       | hero-btn  | Open a free account        |
| Inflation  | hero-btn  | Protect my savings with sats |
| Save       | primary   | Start saving today         |
| M-Pesa     | lime      | Deposit via M-Pesa         |
| Chama      | primary   | Start or join a chama      |
| Agents     | lime      | Find agents near me        |
| Lightning  | gold      | Get your Lightning address  |
| Trust      | primary   | Open a trusted account     |
| ClosingCTA | gold      | Open account               |

**Button groups** (per [M3 button groups](https://m3.material.io/components/button-groups/overview)):
related choices render as a connected segmented control (`.seg`) — single-select, one option
always active, used for KES/sats, M-Pesa/Lightning, time ranges. Independent actions get
separate buttons with 8–12px gaps; never more than one gold button per group.

### 7.2 Cards

Surface/border per §5.3 level 1. Radius `--r-md`. Padding `20px 22px` (standard), `28px 30px`
(feature). A card is one idea: one stat, one action, one entity.

### 7.3 Inputs & forms

`.input` — filled style, `--r-sm`+ radius, border `--border`, focus ring per §3.3. Labels above,
never placeholder-only. Amounts: `inputMode="decimal"`, mono rendering, live ↕ conversion line
underneath (KES ↔ sats always visible).

### 7.4 Modals

One purpose per modal, 2–3 fields max (see QuickActionModal). Overlay `rgba(12,36,24,.55)` dark /
`rgba(0,0,0,.75)` in dark theme. Close via ×, overlay tap, and Esc. Actions row: primary right,
ghost cancel left (`.modal-actions` is row-reversed).

### 7.5 Navigation

**Landing nav (v7.0 — floating dark-glass pill, 6 product shortcuts + live price):**

| Label   | Action                         | Theme            |
|---------|--------------------------------|------------------|
| Send    | Opens product modal (send)     | Gold             |
| Save    | Opens product modal (savings)  | Emerald          |
| Deposit | Opens product modal (M-Pesa)   | Lime             |
| Pool    | Opens product modal (chama)    | Gold             |
| Invest  | Opens product modal (invest)   | Emerald          |
| Convert | Anchors to `#convert`         | —                |

Link hover shifts font weight (500→700), never color. Right side holds the live BTC price
pill (mono, gold, green pulse dot), one gold **Open Account** CTA, and a quiet text
**Sign In** — a single loud CTA per viewport per §3.4. Mobile collapses to a slide-down
panel with the same six shortcuts; open and close both animate.

**App nav:** Sidebar (desktop) groups: Wallet / Grow / Account, with role-gated Mlinzi Console. Bottom nav
(≤900px): max 6 items, icons + 9px labels. Everyday money actions (deposit/withdraw/send/lock)
are **inline quick actions, not routes** — no button on a dashboard leads outside that dashboard.

### 7.6 Chips, badges, tooltips

Pills (`--r-pill`), mono labels. Status badges: emerald=confirmed, gold=pending, terra=failed.
Tooltips: dark solid surface + 1px accent ring (see `.kenya-tip`), never browser-default.

### 7.7 Signature components

- **ATM card** — the brand centerpiece: forest-to-gold gradient (`#050A06 → #0A2016 → #1C1200`),
  gold chip, mono balance with KES/sats toggle, glow orbs. Variants: dashboard / full / compact.
- **Agent map** — all 47 Kenya county boundaries (geoBoundaries ADM1) in a `440 × 557.7` SVG.
  Counties tappable with per-county agent counts; "Find agents near me" uses geolocation +
  haversine ranking. City hubs pulse.
- **WhatsApp bar** — conversation belongs to WhatsApp (`#25D366` accent allowed here only);
  money actions stay in YeboBank.
- **Social icons (footer)** — six platforms with animated tooltip pills: Facebook (`#1877F2`),
  Twitter/X (`#1A8CD8`), Instagram (`#E4405F`), LinkedIn (`#0A66C2`), TikTok (`#010101`),
  YouTube (`#FF0000`). Each platform's brand color appears only on hover — default state is
  neutral white circle. Implemented as `.social-wrapper` in `globals.css`.
- **Orbital hero (v7.0)** — full-viewport canvas: starfield, three orbit rings, five
  gold/emerald sats, pulsing core. Kicker pill (mono, tracked, live dot), Inter Tight
  headline (`Money at light speed.`), one-line sub, dual CTA, live meta strip
  (BTC/USD · sats per KES · 0% fee · feed source — all real rate-context data, never
  mocked), animated scroll cue.
- **Trust strip (v7.0)** — four factual cells with hairline separators (counties · fee ·
  yield · signup time). No invented testimonials, ever.
- **One-rate panel (v7.0)** — converter footnote upgraded: `One rate. Everything included.`
  checklist + live BTC rate note. Single-plan pricing energy, zero fee story.
- **FAQ accordion (v7.0)** — plainspoken answers + schema.org FAQPage JSON-LD. First item
  open by default; plus-icon rotates 45° on open; grid-rows animation with the expo curve.
- **Dark app shell (v7.0)** — every authenticated route renders in the space palette by
  default (§3.0); phone mockups and QR codes keep intentional white surfaces.

---

## 8. Iconography

Library: **Tabler Icons** (`@tabler/icons-webfont` v3.7.0), `ti-*` classes — clean 2px line style
matching the brand. Sizes: 16–18px inline · 20–24px buttons · 28–32px feature cards.
Icons always accompany, never replace, labels in navigation and buttons (except bottom nav +
label). One icon per concept, reused everywhere (deposit is always `ti-arrow-down`).

---

## 9. Illustration & Data Viz

Feature sections use **inline SVG only** (crisp at all DPRs, themeable):
Savings = vault dial with gold bolts · M-Pesa = phone with STK screen · Chama = lotus petal ring ·
Agents = real Kenya county map · Lightning = golden bolt + arc particles.

Charts: minimal — one accent series color, hairline grid, mono axis labels, no 3D, no legends
when one series. Growth is emerald/lime; deposits gold. Value vs contributed uses two weights
of the same hue family, never two clashing hues.

---

## 10. Theming (implementation)

Per [material-web theming](https://github.com/material-components/material-web/blob/main/docs/theming/README.md),
every themable decision is a CSS custom property — components read tokens, never hex:

- Themes switch via `data-theme` on `<html>`; persisted to `localStorage` as `yebo-theme`
  by the TopBar toggle; a `<head>` script applies the persisted value before first paint
  (no flash). Implemented in `frontend/src/app/layout.tsx`.
- Dark (default, v7.0) = deep-space black-green (§3.0); light = ivory/cream + deep forest,
  same warmth, available via toggle. The landing page always mounts dark.
- Adding a themed style: define the dark value on `:root`/`[data-theme="dark"]` and the
  light value under `[data-theme="light"]`; never hardcode a hex in a component
  (exceptions: ATM card face, WhatsApp green, phone mockups, and QR quiet zones, which are
  invariant across themes).
- 2050 layer lives in `frontend/src/app/brand-2050.css`: global dark polish unscoped,
  landing-only rules under `body.landing-2050`.
- New colors enter this document *before* they enter the codebase.

---

## 11. Voice & Tone

**Principle:** direct, honest, warm. YeboBank speaks like a knowledgeable neighbour, not a bank.

- Active voice, short sentences. Explain jargon immediately (sats = satoshis = fractions of Bitcoin).
- Acknowledge the real problem (inflation eats savings) without being preachy.
- Reference real Kenyan life: chai, matatu, M-Pesa, chama, duka, mwakala. Light Swahili greetings
  (Habari, Karibu) in-app are welcome; full sentences stay in the user's chosen language.
- Financial promises always qualified: "~5.2% APY", "projections, not guarantees."
- Celebrate community: "local agents," "your chama," "your neighbourhood."

**Never say:** "revolutionary / disruptive / paradigm shift" · "HODL" or crypto-Twitter slang ·
"cutting-edge blockchain technology" · absolute return guarantees · fear-based inflation panic.

**Microcopy patterns:** buttons are verbs ("Lock savings", not "Submit") · errors say what to do
next, never blame ("Couldn't get your location — tap your county instead") · success confirms the
consequence ("Locked 50,000 sats for 5 years. Interest starts accruing now.").

---

## 12. Messaging for Marketing, Sales & Founders

**One-liner:** YeboBank turns everyday shillings into Bitcoin-backed savings — through the shop
down the street.

**Boilerplate (short):** YeboBank is an open-source Bitcoin savings bank for Kenya. Save in
Bitcoin, spend in shillings: top up with M-Pesa or cash at a local agent, lock savings that
outpace inflation, pool capital with your chama, and invest alongside a trusted fund steward.

**Pillars — proof:**

| Pillar                    | Proof point                                                  |
|---------------------------|--------------------------------------------------------------|
| Protection from inflation | Savings held in sats; KES value shown live                   |
| Community capital         | Chamas with votes, shared locks, transparent stakes          |
| Cash-first accessibility  | Agent network across all 47 counties; no smartphone needed   |
| Honest yield              | "~5.2% APY from real yield" — always qualified               |

**Compliance line (mandatory near any investment claim):** *Friends & family pilot — figures are
projections, not guarantees. Not a public offer. Pending CBK regulatory approval.*

---

## 14. Platform Architecture

### 14.1 Four-user model

YeboBank serves four distinct user groups, each with a purpose-built dashboard, isolated routes,
and a role-locked navigation. No user sees another role's UI unless they hold that role.

| User Group | Primary Goal | Entry Point | Route prefix |
|------------|--------------|-------------|--------------|
| **Customer** | Save in sats, earn yield, transact via M-Pesa/Lightning, join chamas | Phone + M-Pesa OTP | `/dashboard` |
| **Agent** | Serve unbanked customers, earn commission on cash-in/out | Registration + float deposit | `/agent` |
| **Investor** | Monthly yield from Mlinzi's investment pool | Access request → Mlinzi approval | `/invest` |
| **Mlinzi** | Deploy pool capital, manage investors, earn management fee | Pre-approved appointment | `/mlinzi` |

### 14.2 User journeys

#### Customer

1. Sign up with phone → M-Pesa OTP verification.
2. Dashboard: balance, stats row (locked / interest / APY), quick actions.
3. Deposit via M-Pesa STK Push or Lightning invoice.
4. Lock savings → earn ~5.2% APY (2% fee on yield, only if positive).
5. Create or join a chama; contribute, vote, invite.
6. Send instantly via Lightning to any wallet.
7. Withdraw to M-Pesa at any time.
8. Notifications: chama votes, join requests, deposit confirmations.

#### Agent

1. Register → provide business details + deposit working float.
2. Dashboard: float, reserve, commission earned, till number.
3. Look up customer by phone → verify identity → cash in / cash out.
4. Assisted service: deposit/withdraw/send on behalf of verified customer (access-code required).
5. Manage float: top up via Lightning invoice; move excess to time-locked reserve.
6. Commissions credited automatically (0.5% per transaction).
7. Panic button: triggers silent alarm + freezes transfers; reactivation requires codes from contacts.

#### Investor

1. Request access via `/invest` (provide relationship context).
2. Mlinzi reviews and approves/declines in `/mlinzi/access`.
3. View position: principal (KES + sats at entry), current value, total return.
4. Read monthly statements (append-only: opening → return → fee → closing).
5. Use FI Calculator: set annual expenses, FI rate, assumed return.
6. Request withdrawal → Mlinzi must approve; may be delayed if capital is illiquid.

#### Mlinzi (Fund Steward)

1. Dashboard: total AUM (KES + sats), investor count, fee earned, own position.
2. Deploy capital: M-Pesa, Lightning, or virtual one-time-CVV card.
3. Manage investors: add positions, post monthly statements.
4. Approve/decline access requests; set relationship type.
5. Approve/decline withdrawal requests; set expected delivery date.
6. Track income sources: real-estate, bonds, T-bills, funds + annual return %.
7. Virtual card: auto-rotating CVV (default 15 min) prevents subscriptions.

### 14.3 Route table

| Route | Customer | Agent | Investor | Mlinzi | Notes |
|-------|:--------:|:-----:|:--------:|:------:|-------|
| `/` (landing) | ✓ | ✓ | ✓ | ✓ | Public |
| `/login` / `/register` | ✓ | ✓ | ✓ | ✓ | Public |
| `/dashboard` | ✓ | ✓ | ✓ | ✓ | All authenticated users |
| `/savings` | ✓ | ✓ | ✓ | ✓ | |
| `/savings/lock` | ✓ | ✓ | ✓ | ✓ | |
| `/savings/{id}` | ✓ | ✓ | ✓ | ✓ | |
| `/chama` | ✓ | ✓ | ✓ | ✓ | |
| `/chama/create` | ✓ | ✓ | ✓ | ✓ | |
| `/chama/discover` | ✓ | ✓ | ✓ | ✓ | |
| `/chama/portfolio` | ✓ | ✓ | ✓ | ✓ | |
| `/chama/{id}` | ✓ | ✓ | ✓ | ✓ | |
| `/agent` | ✗ | ✓ | ✗ | ✗ | `isAgent: true` required |
| `/agent/settings` | ✗ | ✓ | ✗ | ✗ | |
| `/invest` | ✓* | ✓* | ✓ | ✓ | *if `accessStatus === "accepted"` |
| `/invest/settings` | ✓* | ✓* | ✓ | ✓ | |
| `/mlinzi` | ✗ | ✗ | ✗ | ✓ | `role === "mlinzi"` only |
| `/mlinzi/*` | ✗ | ✗ | ✗ | ✓ | Isolated; middleware redirects all others |
| `/history` | ✓ | ✓ | ✓ | ✓ | |
| `/settings` | ✓ | ✓ | ✓ | ✓ | |

### 14.4 Dashboard specifications

#### Customer dashboard (`/dashboard`)

- **Balance card (ATM Card)** — total available in KES/sats with toggle; action grid.
- **Stats row** — locked savings (sats), interest earned (KES), target APY (%).
- **Quick actions** — Deposit, Withdraw, Send, Lock Savings, Chamas (all modals).
- **Notifications** — chama votes, join requests, deposit confirmations.
- **Recent activity** — last 5 transactions; "View all" → `/history`.

#### Agent dashboard (`/agent`)

- **Float header** — working float (KES), today's earnings, KES/Sats toggle.
- **Customer lookup panel** — phone/ID search → Cash In / Cash Out buttons.
- **Reserve card** — locked amount, countdown to unlock, "Manage Reserve" CTA.
- **Bento stats** — customers served today, avg transaction time, commission growth %.
- **Transaction ledger** — recent operations with ID, customer, type, amount, commission, status.
- **Panic button** — bottom of sidebar; triggers silent alarm, freezes transfers.

#### Investor dashboard (`/invest`)

- **Position card** — principal (sats + KES at entry), current value, total return %.
- **Monthly statements** — append-only list; opening / return / fee / closing.
- **FI Calculator** — annual expenses, FI rate, assumed return → target, coverage, years to FI.
- **Actions** — Request withdrawal (submits to Mlinzi queue).

#### Mlinzi dashboard (`/mlinzi`)

- **Pool overview cards** — AUM (KES + sats), income sources count, investors count, fee earned.
- **Quick-action grid** — Deploy, Investors, Access Requests, Withdrawals, Income, Virtual Card.
- **My position** — Mlinzi's own investment: principal, current value, monthly statements.
- **FI Calculator** — same as investor, for Mlinzi's own planning.
- **Recent activity** — latest deployments, statement postings, approved withdrawals.

### 14.5 Investment model

- Pool composition: all investor capital custodied 1:1 in sats.
- Yield: Mlinzi deploys into income-producing assets (real-estate, bonds, T-bills, funds).
- Distribution: monthly — returns calculated, 2% management fee deducted, remainder pro-rata.
- Statements: append-only; each month shows opening → return → fee → closing.
- Withdrawals: Mlinzi-approved; may be delayed if capital is illiquid.

### 14.6 Security model

| Control | Implementation |
|---------|---------------|
| Role-based access | Middleware checks `role` + `accessStatus`; unknown paths redirect |
| Transaction PIN | Required for withdrawals, sends, and sensitive actions |
| Append-only ledger | Every transaction immutable; nothing deleted or silently edited |
| Mlinzi isolation | Routes hidden from all non-Mlinzi users |
| Reserve time-lock | Agent reserve: PIN + 15-min delay before release |
| Panic system | Multi-tier contacts; reactivation requires codes from all required contacts |

---

## 13. Governance

- This file (`BRANDKIT.md`) is the source of truth; the codebase implements it.
- Changes ship as PRs that update **both** the kit and the code in the same change.
- Version bumps: minor for additions, major for token changes (colors, fonts, radii).
- When in doubt: calmer, warmer, fewer elements. If a design needs a new color to work,
  the design is wrong.

### Version history

| Version | Change summary                                                                 |
|---------|--------------------------------------------------------------------------------|
| 1.0     | Initial brand system: forest-and-gold palette, Syne + DM Sans + JetBrains Mono |
| 2.0     | Component library expansion: ATM card, agent map, chama ledger, section pairs  |
| 3.0     | **Font refresh** — Syne → Playfair Display (editorial authority), DM Sans → Inter (neutral clarity). Letter-spacing recalibrated for serif. Button system quieted: no glows, professional lift-on-hover. Social footer (6 platforms). Developer attribution in footer. |
| 3.1     | **Logo system** — Y-Bolt mark fully documented (construction table, variants, do/don'ts). Favicon refined: 5.2 stroke width, 3-stop gold gradient, 4-layer node with outer lime glow. Webmanifest updated to `"purpose": "any maskable"`. BRANDKIT §2 expanded to cover all logo treatments and minimum-size rules. |
| 4.0     | **New logo & favicon** — Y-Bolt retired. Replaced with the **Chevron mark**: upward-opening gold chevron on deep navy rounded square. Combination mark (icon + Playfair Display wordmark). Navy logo palette introduced (`#080D1E / #111828` field; `#F0CC58 → #C49020 → #8A5E08` gold gradient). Peak cap circle at apex. Favicon: identical geometry, no glow overlay, reads clearly at 16 × 16. §2 fully rewritten with construction table, variant matrix, and do/don't table. §3.1 extended with logo-specific navy palette. |
| 5.0     | **Button palette system** — Landing section CTAs now use section-matched variants: emerald-primary (Save, Chama, Trust), lime (M-Pesa, Agents), gold (Lightning, ClosingCTA). Section-specific CSS overrides ensure high contrast on both dark and light section backgrounds. `#inflation .hero-btn` gets solid forest-green treatment in light mode. **Nav update** — UserPaths section removed; Trust section added as 6th nav item (`#trust`, lime underline). §3.1 palette table corrected with actual CSS hex values and dark-mode overrides. §7.1 expanded with full landing CTA map. §7.5 expanded with landing nav table. |
| 6.0     | **Platform architecture** — §14 added: four-user model (Customer, Agent, Investor, Mlinzi), full route table, user journey maps, and dashboard specifications documented. Tooling: Tailwind CSS (preflight disabled, coexists with globals.css), shadcn/ui component primitives (Badge, Tabs, Card, Avatar, Progress, Separator), 21st.dev MCP server. UI/UX Pro Max skill (v2.6.2) installed for design intelligence. Customer dashboard gains notifications panel + stats row. Agent dashboard matches stitch reference design (float header, bento stats, ledger table). Mlinzi dashboard gains AUM overview cards + quick-action grid. Landing page UserPaths section expanded with journey steps and entry-point pills. |
| 7.0     | **2050 Edition** — kit extracted from the live product and rebuilt: dark-first space palette (§3.0) with signal gold/emerald; Display voice Playfair → Inter Tight, Playfair to heritage duty (§4, §2.4); expo easing + orbital canvas + exit-always-animate motion rules (§6); new signature components — orbital hero, nav live pill, trust strip, one-rate panel, FAQ accordion, dark app shell (§7); dark default + persisted toggle + pre-paint head script (§10). Code: `brand-2050.css` theme layer, `OrbitalHero.tsx`, ~1,700 lines of dead CSS removed. |
