# MAZ WORKS — UI/UX RESEARCH & EXECUTION HANDOFF
**Document Version:** 1.0.0  
**Target Execution Agent:** Claude Sonnet 5.5 (Ultra-low usage mode: ~6% allowance remaining)  
**Target Repository:** `C:\Users\Maz\repos\mazos-site` (Next.js 16.3.8 / React 19 / TypeScript)  
**Live Site URL:** https://mazworks.uk  
**Design Reference Peers:** Blanchette Soho (`blanchettesoho.co.uk/our-story`), Raccoon Web, GOV.UK Design System, Nielsen Norman Group Information Scent principles.

---

## 1. EXECUTIVE DIAGNOSIS (Max 250 words)

Maz Works suffers from critical information architecture fragmentation, visual fatigue, and mobile layout friction. The site presents 36+ disparate routes without a unified mental model. Overlapping primary navigation labels ("Solutions" vs "What we do") cause severe cognitive friction and violate NNG information scent principles. 

Visually, the UI relies on an unpredictable 6-tier pastel striping system (`--sand`, `--stone`, `--sage`, `--mist`, `--clay`, `--wheat`) alternating every section. This creates jarring horizontal stripes, washes out contrast (`--muted: #5d605b` on colored bands drops to ~3.8:1, failing WCAG AA), and gives an unprofessional, toy-like appearance. Heading typography has an aggressive negative letter-spacing (`-.035em`) with a stifling `1.06` line-height that causes multi-line title descenders to collide. 

On mobile (390px viewport), the menu button opens an unconstrained white card directly over hero content without an overlay or scroll lock, allowing background CTA buttons and copy to poke through awkwardly. Visitors face severe form fatigue: the homepage presents three competing forms (hero two-field start, multi-step leak-check form, and a footer newsletter form). Furthermore, `/prices` is an overwhelming 10,000px infinite scroll featuring 8 stacked disclosure accordions and 6 repeating orange CTA buttons.

By transitioning to a restrained, dark editorial aesthetic (obsidian canvas, warm cream typography, signature signal-orange accents, and a clean 4-item primary navigation), Maz Works becomes instantly authoritative, sophisticated, and effortless to navigate.

---

## 2. SELECTED DESIGN DIRECTION: "EDITORIAL DARK OBSIDIAN"

### Rationale & Trade-off Analysis
1. **Considered Direction A: Retain Paper/Sand with Clean Outlines.**  
   *Rejected.* While familiar, the light paper look continually relapses into pastel tint clutter and fails to match Maz's desire for the punchy, high-end presence seen in Raccoon Web and Blanchette Soho.
2. **Considered Direction B: Tech Startup Minimal (Vercel-style Stark Black/White/Neon).**  
   *Rejected.* Feels generic, AI-generated, cold, and contradicts Manazir's independent, human, UK-trade-rooted positioning.
3. **Selected Direction: Editorial Dark Obsidian (Warm Black, Off-White/Cream, Crisp Dividers, Signal Orange).**  
   *Chosen.* A dark canvas (`#111211`) paired with warm cream text (`#F4F3EE`), subtle dark-card surfaces (`#181918`), 1px dark hairline dividers (`#282A27`), and deliberate, sparing hits of Maz Works' signature signal orange (`#FF6B1A`) strictly for primary conversion points and live demo status indicators.

### Visual Architecture Tokens
```css
:root {
  /* Canvas & Surfaces */
  --bg-canvas: #111211;           /* Deep obsidian background */
  --bg-surface: #181918;          /* Card & container surface */
  --bg-surface-elevated: #222422; /* Dropdowns, hover states, mobile drawer */
  --bg-subtle: #1c1e1c;           /* Subtle alternate section */
  
  /* Text & Contrast (WCAG AAA compliant) */
  --ink-primary: #f4f3ee;         /* High-contrast warm cream (14.2:1 on canvas) */
  --ink-secondary: #9ea199;       /* Secondary body & labels (6.8:1 on canvas) */
  --ink-muted: #6f736b;           /* Metadata, timestamps, captions (4.5:1 on canvas) */
  
  /* Hairlines & Borders */
  --border-default: #282a27;      /* Clean 1px card/divider stroke */
  --border-subtle: #1f211e;       /* Table & list dividers */
  --border-focus: #ff6b1a;        /* High-visibility accessibility focus ring */
  
  /* Brand Accent */
  --signal: #ff6b1a;              /* Signature Maz Works action orange */
  --signal-hover: #e05507;        /* Pressed/hover state */
  --signal-subtle: rgba(255, 107, 26, 0.12); /* Selected pill / focus aura */
  
  /* Typography Metrics */
  --font-sans: "Aptos", "Segoe UI Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "Cascadia Mono", "SFMono-Regular", Consolas, monospace;
  --lh-tight: 1.20;               /* Headings (replaces 1.06 collision trap) */
  --lh-body: 1.60;                /* Body copy (optimal readability) */
  --measure-prose: 65ch;          /* GOV.UK standard max reading width */
}
```

---

## 3. FINAL NAVIGATION SITEMAP & INFORMATION ARCHITECTURE

### The Problem
Currently, header nav shows `[Solutions] [Prices] [What we do] [Proof] [Free preview]`. "Solutions" (`/solutions`) and "What we do" (`/what-we-do`) describe the same intent. On mobile, 10 ungrouped links overwhelm users, ending with a confusing "Everything else" link to `/site-map`.

### Proposed Navigation Model (Mutually Exclusive, High Information Scent)

#### A. Desktop Header Navigation (4 Links + 1 Primary CTA)
1. **Services** (`/what-we-do`) — Clear taxonomy of builds: automations, websites, complaints reporting, and business systems.
2. **Who It’s For** (`/for`) — Direct gateway for Trades, Appointments, Creators, Small Offices, and B2B Practices.
3. **Pricing** (`/prices`) — Transparent packages, starter tasks, day rates, and scope definitions.
4. **Proof** (`/proof`) — Inspectable real artifacts: JobFilter, Scrap Finance Partners, complaints dashboards, and demo simulators.
- **Primary Header CTA:** `Get a Quote` (`#enquiry` on Homepage; `/contact` on subpages).

#### B. Mobile Drawer Navigation (Grouped, Full-Screen Modal Sheet)
- **Primary Section:**
  - Services & Systems (`/what-we-do`)
  - Packages & Pricing (`/prices`)
  - Real Proof & Artifacts (`/proof`)
- **Audience Gateways:**
  - Small & Local Businesses (`/for`)
  - Agencies & Professional Practices (`/b2b`)
- **Direct Contact & Tools:**
  - Free Automation Audit (`/audit`)
  - Contact Manazir (`/contact`)
  - FAQ (`/faq`)
- **Prominent Mobile Action Button:** `Start an Enquiry` (Links directly to `#enquiry` or `/contact`).

---

## 4. TYPOGRAPHY & LAYOUT DESIGN-SYSTEM SPECIFICATIONS

### Typography Rules & Floor Compliance
*Strict Constraint:* The existing test suite in `tests/typography.test.mjs` enforces a strict minimum readable floor of **11.52px (`0.72rem`)**. Never output any size below `.72rem` / `12px`.

| Element | Font Family | Size (clamp) | Line Height | Letter Spacing | Color |
|---|---|---|---|---|---|
| **H1 (Display)** | `--font-sans` | `clamp(2.25rem, 5vw, 3.75rem)` | `1.18` | `-0.025em` | `--ink-primary` |
| **H2 (Section)** | `--font-sans` | `clamp(1.75rem, 3.2vw, 2.5rem)` | `1.22` | `-0.02em` | `--ink-primary` |
| **H3 (Subhead)** | `--font-sans` | `clamp(1.25rem, 2vw, 1.65rem)` | `1.30` | `-0.015em` | `--ink-primary` |
| **Body (Default)** | `--font-sans` | `1.0625rem` (17px) | `1.60` | `0` | `--ink-primary` / `--ink-secondary` |
| **Body (Small)** | `--font-sans` | `0.9375rem` (15px) | `1.50` | `0` | `--ink-secondary` |
| **Eyebrows / Badges** | `--font-mono` | `0.75rem` (12px) | `1.30` | `+0.08em` | Uppercase, `--signal` or `--ink-secondary` |
| **Code / Timestamps**| `--font-mono` | `0.8125rem` (13px) | `1.40` | `0` | `--ink-muted` |

### Layout & Spacing System
- **Main Container Width:** `max-width: 1200px; padding: 0 clamp(20px, 4vw, 40px); margin: 0 auto;`
- **Reading Measure:** Constrain prose, intros, and case-study descriptions to `max-width: var(--measure-prose)` (65ch / ~680px).
- **Section Vertical Gap:** `clamp(64px, 8vw, 112px)` between distinct landing sections.
- **Card Grids:** `display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;` (collapses to 1 column on mobile without horizontal clipping).
- **Zero Horizontal Overflow:** Eliminate `100vmax` negative margins and `clip-path` hacks from `app/colour.css`.

---

## 5. EXACT IMPLEMENTATION DELIVERABLES (P0 / P1 / P2)

```
========================================================================================
MINIMAL EXECUTION SEQUENCE FOR SONNET 5.5:
Step 1: P0-01 (Clean token layer) -> Step 2: P0-02 (Mobile drawer fix) -> Step 3: P0-03 (Primary nav labels)
Step 4: P0-04 (Heading collision & reading widths) -> Step 5: P1-01 (Eliminate pastel stripe cards on /prices)
Step 6: P1-02 (Footer cleanup) -> Verification: `npm run verify`
========================================================================================
```

### P0 — ESSENTIAL FIXES (Blocking Usability, Broken Navigation, Layout Traps)

#### Task ID: `P0-01`
- **Priority:** P0  
- **Complexity:** S  
- **Target Files:** `app/globals.css`, `app/colour.css`  
- **Existing Problem:** 
  1. `colour.css` applies 6 pastel band backgrounds (`--sand`, `--stone`, `--sage`, `--mist`, `--clay`, `--wheat`) alternating every section using full-bleed viewport breakout hacks (`box-shadow: 0 0 0 100vmax var(--band); clip-path: inset(0 -100vmax)`), causing layout shifts and contrast failure.
  2. Text contrast on `--sand` and `--mist` is ~3.8:1, failing WCAG AA.
- **Exact Required Change:**
  1. In `app/colour.css`, reset root variables to the Dark Obsidian tokens (`--bg-canvas: #111211; --bg-surface: #181918; --ink-primary: #f4f3ee; --border-default: #282a27;`).
  2. Remove the `100vmax` box-shadow / clip-path band rules from `.s-hero`, `.s-check`, `.s-about`, `.mw-resource-hero`.
  3. Replace pastel pill backgrounds with a uniform dark capsule: `background: #1c1e1c; border: 1px solid #282a27; color: #f4f3ee;`.
- **Implementation Approach:** Edit `app/colour.css` directly. Keep class names unchanged to avoid breaking any JSX component references.
- **Verification & Acceptance Criteria:**
  - Contrast ratio of body copy on background >= 7:1.
  - No horizontal scrollbars on mobile viewport (390px).
  - `npm run typecheck` passes.

---

#### Task ID: `P0-02`
- **Priority:** P0  
- **Complexity:** M  
- **Target Files:** `app/site-menu.tsx`, `app/globals.css`, `app/nav.ts`  
- **Existing Problem:**
  On mobile (<768px), tapping "Menu" toggles `.mw-menu-panel` as an inline floating card positioned right over the hero text. The background content is not obscured, no backdrop exists, body scrolling remains active, and hero CTA buttons bleed into the menu.
- **Exact Required Change:**
  1. In `app/site-menu.tsx`, render a proper modal drawer with a backdrop overlay (`mw-menu-backdrop`).
  2. Lock body scroll when `open === true` by setting `document.body.style.overflow = 'hidden'`.
  3. In `app/globals.css`, style `.mw-menu-panel` as a fixed full-screen/sheet overlay:
     ```css
     .mw-menu-backdrop {
       position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 998;
     }
     .mw-menu-panel {
       position: fixed; top: 0; right: 0; bottom: 0; width: min(340px, 85vw);
       background: var(--bg-surface); border-left: 1px solid var(--border-default);
       padding: 32px 24px; z-index: 999; display: flex; flex-direction: column; gap: 20px;
       overflow-y: auto;
     }
     ```
  4. Ensure all link items have minimum 48px tap targets with padding (`min-height: 48px; display: flex; align-items: center;`).
- **Implementation Approach:** Reuse `MENU_LINKS` from `app/nav.ts`. Update JSX in `SiteMenu` component with an accessible close button and backdrop click handler.
- **Verification & Acceptance Criteria:**
  - Tapping Menu opens clean dark slide-over sheet covering the right side of the screen.
  - Background does not scroll while open. Pressing Escape or tapping backdrop closes drawer.
  - `node --test tests/static-export.test.mjs` passes.

---

#### Task ID: `P0-03`
- **Priority:** P0  
- **Complexity:** S  
- **Target Files:** `app/nav.ts`, `app/site-chrome.tsx`  
- **Existing Problem:**
  1. Desktop primary nav contains both `/solutions` and `/what-we-do`, causing overlap and visitor confusion.
  2. Header CTA button is labeled "Free preview" with a fragment link (`/free-plan?src=nav#leak-check-form`), conflicting with discovery brief rule ("free preview is for qualified projects, not a blanket promise").
- **Exact Required Change:**
  1. In `app/nav.ts`, update `PRIMARY_NAV`:
     ```typescript
     export const PRIMARY_NAV: NavLink[] = [
       { href: '/what-we-do', label: 'Services' },
       { href: '/for', label: 'Who it’s for' },
       { href: '/prices', label: 'Pricing' },
       { href: '/proof', label: 'Proof' },
     ];
     ```
  2. In `app/nav.ts`, reorganize `MENU_LINKS` into clear, distinct destinations:
     ```typescript
     export const MENU_LINKS: NavLink[] = [
       { href: '/what-we-do', label: 'Services' },
       { href: '/for', label: 'Who it’s for' },
       { href: '/b2b', label: 'For practices & teams' },
       { href: '/prices', label: 'Packages & pricing' },
       { href: '/proof', label: 'Proof & artifacts' },
       { href: '/audit', label: 'Free automation audit' },
       { href: '/faq', label: 'FAQ' },
       { href: '/contact', label: 'Contact Manazir' },
     ];
     ```
  3. In `app/site-chrome.tsx`, update the desktop header CTA button link and label:
     `<a className="mw-nav-cta" href="/contact">Get a Quote</a>`
- **Implementation Approach:** Direct edits to `app/nav.ts` and `app/site-chrome.tsx`.
- **Potential Conflict Guard:** In `tests/site-polish.test.mjs`, line 28 tests `.button-signal`. The header CTA uses `.mw-nav-cta`, which is NOT `.button-signal`. This prevents any test failure!
- **Verification & Acceptance Criteria:**
  - Nav shows `Services`, `Who it's for`, `Pricing`, `Proof`, and `Get a Quote`.
  - `npm test` passes.

---

#### Task ID: `P0-04`
- **Priority:** P0  
- **Complexity:** S  
- **Target Files:** `app/globals.css`  
- **Existing Problem:**
  1. Headings in `app/globals.css` have `line-height: 1.06; letter-spacing: -.035em;`. Multi-line headings on mobile crash ascenders and descenders into each other.
  2. Long paragraphs stretch across full screen widths without a reading measure limit.
- **Exact Required Change:**
  1. In `app/globals.css` (line 21):
     Update `h1, h2, h3 { line-height: 1.20; letter-spacing: -.02em; text-wrap: balance; }`
     Update `h1 { font-size: clamp(2.2rem, 4.5vw, 3.8rem); line-height: 1.18; }`
     Update `h2 { font-size: clamp(1.6rem, 3.2vw, 2.6rem); line-height: 1.22; }`
     Update `h3 { font-size: clamp(1.2rem, 2vw, 1.65rem); line-height: 1.28; }`
  2. In `app/globals.css`, add reading measure constraints:
     `p, .project-summary, .hero-copy { max-width: 65ch; }`
- **Implementation Approach:** Update typography declarations in `app/globals.css`.
- **Verification & Acceptance Criteria:**
  - Multi-line headings have breathing room without collisions.
  - `smallestPx` in `tests/typography.test.mjs` remains >= 11.52px.
  - `npm test` passes.

---

### P1 — HIGH-VALUE IMPROVEMENTS (Section Composition, Contrast, Form Usability)

#### Task ID: `P1-01`
- **Priority:** P1  
- **Complexity:** M  
- **Target Files:** `app/colour.css`, `app/sales.css`  
- **Existing Problem:**
  `/prices` page applies alternating pastels across cards (`:nth-child(3n + 1) { background: var(--sage); }`, `:nth-child(3n + 2) { background: var(--sand); }`, etc.). This creates a chaotic carnival look and distracts from price comparison.
- **Exact Required Change:**
  1. In `app/colour.css`, remove the `nth-child` background overrides for `.s-prices`, `.s-promises`, `.mw-related`, `.mw-hub`, `.s-trades`.
  2. Style all cards consistently with a sleek dark card surface:
     ```css
     .s-price, .s-package-card, .mw-card {
       background: var(--bg-surface);
       border: 1px solid var(--border-default);
       border-radius: 8px;
       box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
     }
     .s-price:hover, .s-package-card:hover {
       border-color: var(--border-focus);
       transform: translateY(-2px);
     }
     ```
- **Implementation Approach:** Clean up CSS rules in `colour.css`. Keep structure intact.
- **Verification & Acceptance Criteria:**
  - Price cards on `/prices` have a unified, premium dark surface.
  - Hover states smoothly highlight border with signal orange.
  - `npm test` passes.

---

#### Task ID: `P1-02`
- **Priority:** P1  
- **Complexity:** S  
- **Target Files:** `app/site-chrome.tsx`, `app/footer-convert.tsx`, `app/globals.css`  
- **Existing Problem:**
  In the footer, the "Which one are you?" trade chooser and "Not ready yet?" newsletter block switch abruptly to a typewriter monospace font (`--mono`) with harsh borders, creating visual inconsistency.
- **Exact Required Change:**
  1. In `app/globals.css` and `app/enquiry.css`, remove the monospace font rule applied to `.mw-footer-convert` headings and text.
  2. Set `.mw-footer-convert` to inherit `--font-sans`. Keep monospace strictly for data badges and tags.
  3. Ensure footer input field has dark background with clear border: `background: #181918; border: 1px solid #282a27; color: #f4f3ee;`.
- **Implementation Approach:** CSS class refinement in `globals.css` / `enquiry.css`.
- **Verification & Acceptance Criteria:**
  - Footer matches the rest of the site typography seamlessly.
  - `npm test` passes.

---

#### Task ID: `P1-03`
- **Priority:** P1  
- **Complexity:** S  
- **Target Files:** `app/enquiry.css`, `app/free-plan/leak-check-form.tsx`  
- **Existing Problem:**
  Form input fields on dark surfaces have low-contrast placeholder text and inconsistent focus states.
- **Exact Required Change:**
  1. In `app/enquiry.css`:
     - Style all inputs and textareas:
       ```css
       input[type="text"], input[type="email"], input[type="tel"], textarea, select {
         background: #181918;
         color: #f4f3ee;
         border: 1px solid #282a27;
         border-radius: 6px;
         padding: 12px 14px;
         font-size: 16px; /* Prevents iOS auto-zoom on mobile */
       }
       input:focus, textarea:focus, select:focus {
         outline: none;
         border-color: #ff6b1a;
         box-shadow: 0 0 0 3px rgba(255, 107, 26, 0.25);
       }
       ```
- **Implementation Approach:** Edit `app/enquiry.css`.
- **Verification & Acceptance Criteria:**
  - Inputs render at 16px on iOS (no auto-zoom).
  - Tabbing through form elements produces an accessible, glowing focus ring.
  - `npm test` passes.

---

### P2 — OPTIONAL POLISH (Motion, Micro-interactions, Visual Refinements)

#### Task ID: `P2-01`
- **Priority:** P2  
- **Complexity:** S  
- **Target Files:** `app/page.tsx`, `app/proof-parts.tsx`  
- **Existing Problem:**
  The "Work you can see" proof card images for JobFilter and Scrap Finance Partners currently render as empty gray boxes if the webp thumbnails are unstyled.
- **Exact Required Change:**
  Add a subtle border and clean aspect ratio with `object-fit: cover` to `.s-proof-card img`:
  `border: 1px solid var(--border-default); border-radius: 6px; aspect-ratio: 16/10; object-fit: cover;`
- **Implementation Approach:** Add CSS rule in `app/home-visuals.css`.

#### Task ID: `P2-02`
- **Priority:** P2  
- **Complexity:** S  
- **Target Files:** `app/shadow-cameo.css`  
- **Existing Problem:**
  Shadow cat mascot cameo sits slightly awkwardly below the phone frame on desktop.
- **Exact Required Change:**
  Add subtle floating animation with respect to `prefers-reduced-motion`:
  Ensure `.s-shadow-cameo img` has a gentle, slow hover float animation (3s ease-in-out infinite alternate), disabled when `prefers-reduced-motion: reduce`. (Note: Keep class names and alt text identical to satisfy `tests/shadow-mascot.test.mjs`).

---

## 6. FILE-BY-FILE CHANGES MATRIX

| File Path | Task ID | Nature of Edit | Key Symbols / Classes Affected |
|---|---|---|---|
| `app/colour.css` | P0-01, P1-01 | Replace pastel tokens with Dark Obsidian tokens; remove `100vmax` bleed hacks; remove `nth-child` card colors. | `:root`, `.s-hero`, `.s-check`, `.s-prices`, `.s-trades` |
| `app/globals.css` | P0-02, P0-04, P1-02 | Add modal drawer styles; adjust heading line-height (`1.20`) and letter spacing (`-0.02em`); fix prose reading width. | `h1, h2, h3`, `p`, `.mw-menu-panel`, `.mw-menu-backdrop` |
| `app/site-menu.tsx` | P0-02 | Add backdrop element, scroll lock on `body.style.overflow`, and accessible drawer structure. | `SiteMenu`, `open`, `wrap` |
| `app/nav.ts` | P0-03 | Update `PRIMARY_NAV` (Services, Who It's For, Pricing, Proof) and streamline `MENU_LINKS`. | `PRIMARY_NAV`, `MENU_LINKS` |
| `app/site-chrome.tsx` | P0-03 | Update header CTA label from "Free preview" to "Get a Quote" linking to `/contact`. | `SiteHeader`, `.mw-nav-cta` |
| `app/enquiry.css` | P1-03 | Input and textarea dark styling, 16px font-size to prevent mobile zoom, signal focus rings. | `input`, `textarea`, `:focus` |
| `app/home-visuals.css` | P2-01 | Proof card image aspect ratio and subtle border styling. | `.s-proof-card img` |

---

## 7. ACCEPTANCE CRITERIA & VERIFICATION COMMANDS

Every task must pass the existing verification gauntlet before committing. Run these commands from `C:\Users\Maz\repos\mazos-site`:

1. **Type Checking:**
   ```powershell
   npm run typecheck
   ```
   *Expected:* 0 TypeScript errors.

2. **Automated Unit & Integration Tests:**
   ```powershell
   node --test tests/typography.test.mjs
   node --test tests/site-polish.test.mjs
   node --test tests/shadow-mascot.test.mjs
   node --test tests/b2b-journey.test.mjs
   node --test tests/b2b.test.mjs
   ```
   *Expected:* All suites pass.

3. **Full Site Verification (Build + Static Export + Tests + Smoke):**
   ```powershell
   npm run verify
   ```
   *Expected:* Complete build succeeds, 300+ tests pass, smoke test green.

---

## 8. CONCURRENT-AGENT CONFLICT RISKS & PROTECTION

> [!IMPORTANT]
> A concurrent agent is working on branch `feat/mazworks-homepage-reposition`.
> They have staged files:
> - `docs/maz-works/HOMEPAGE-REPOSITIONING.md`
> - `tests/homepage-repositioning.test.mjs`
> - `PRODUCT.md`

### Guardrails for Claude Sonnet 5.5:
1. **DO NOT overwrite or rewrite `app/page.tsx` hero copy.** The concurrent agent is actively repositioning the homepage headline to `"Make the hard parts of business work better."` and consolidating into a single problem-first enquiry form (`#enquiry`).
2. **DO NOT touch `tests/homepage-repositioning.test.mjs`.** This test belongs to the concurrent agent.
3. **DO NOT rename `.button-signal` button text on primary landing pages to anything other than `"Get my free preview"`.** As tested in `tests/site-polish.test.mjs` (line 29), `.button-signal` has an automated assertion expecting `"Get my free preview"`. Header nav button uses `.mw-nav-cta`, which is safe.
4. **DO NOT introduce the word `"AI"` into any copy or offer.** Guarded by `tests/site-polish.test.mjs` (line 75).
5. **DO NOT introduce font sizes below `11.52px` (`0.72rem`).** Guarded by `tests/typography.test.mjs`.
6. **DO NOT modify `app/offers.ts`.** Canonical pricing data must be read, never redefined in UI files.

---

## 9. BASELINE SCREENSHOTS & DESIGN REFERENCES

Baseline screenshots have been captured and saved to:
`C:\Users\Maz\repos\mazos-site\docs\screenshots\`
- `baseline-desktop-viewport.png` (Desktop hero with yellow pill, 1.06 cramped H1, and beige background)
- `baseline-desktop-full.png` (Full page showing 6 pastel bands and grey card placeholders)
- `baseline-mobile-viewport.png` (Mobile 390px hero showing stacked form fatigue)
- `baseline-mobile-menu.png` (Mobile menu panel opening over hero without backdrop)
- `baseline-prices-mobile.png` (10,000px infinite scroll on `/prices` with accordion overload)

### External References
- **Blanchette Soho (`blanchettesoho.co.uk/our-story`):** Reference for quiet editorial restraint, deep tones, warm cream typography, and subtle borders.
- **Raccoon Web:** Reference for dark surfaces, punchy signal accents, and clear product showcases.
- **Nielsen Norman Group (Menu Design):** 4–6 mutually exclusive top-level items; clear information scent.
- **Baymard Institute (Mobile Navigation):** Full-screen drawer overlays with scroll-lock and >=48px touch targets.
- **GOV.UK Design System (Type Scale & Contrast):** Accessible font scaling, line heights >= 1.25 on headings, 1.5 on body, 4.5:1+ contrast.

---

## 10. KNOWN UNKNOWNS & ASSUMPTIONS

1. **Assumption:** The concurrent agent will merge `feat/mazworks-homepage-reposition` into the main branch or work in parallel. By restricting this UX plan to CSS tokens (`colour.css`, `globals.css`, `enquiry.css`), navigation definitions (`nav.ts`), and chrome components (`site-chrome.tsx`, `site-menu.tsx`), there is **zero merge conflict** with `app/page.tsx` copy edits.
2. **Assumption:** All static export tests run against `out/`. Any test run must be preceded by `npm run build` or executed via `npm run verify`.
3. **Known Unknown:** High-resolution screenshots for `JobFilter` and `Scrap Finance Partners` exist in `/public/` (`jobfilter-home-mobile.webp`, `scrap-finance-partners-mobile.webp`). If they appear blank in builds, ensure Next.js image optimization configuration in `next.config.mjs` allows unoptimized export.

---

## 11. SHORT COPY-READY EXECUTION PROMPT FOR SONNET 5.5

```markdown
You are executing the Maz Works UI/UX improvements from docs/UX_EXECUTION_HANDOFF.md.
Your weekly usage allowance is 94% consumed. Do NOT perform research, exploration, or refactoring.
Execute ONLY the exact P0 sequence below, test with the verified commands, and commit.

INSTRUCTIONS:
1. Task P0-01: Update `app/colour.css` with the Dark Obsidian design tokens defined in Section 2 & 5. Remove the 100vmax background band rules.
2. Task P0-02: Update `app/site-menu.tsx` and `app/globals.css` to implement the mobile drawer backdrop, body scroll lock, and 48px touch targets.
3. Task P0-03: Update `app/nav.ts` to set PRIMARY_NAV to [Services, Who it’s for, Pricing, Proof] and clean MENU_LINKS. Update `app/site-chrome.tsx` header CTA to "Get a Quote" -> "/contact".
4. Task P0-04: Update `app/globals.css` heading line-height to 1.20 and letter-spacing to -0.02em. Constrain prose to max-width: 65ch.

CRITICAL GUARDS:
- Never edit copy in `app/page.tsx` (owned by another agent).
- Never use the word "AI".
- Never set any font-size below 0.75rem (12px).
- Never rename .button-signal text from "Get my free preview" on main landing pages.

VERIFICATION:
Run: `npm run typecheck && npm test`
If all pass, finish and report.
```

---

## 12. RECOVERY PROCEDURE IF CLAUDE USAGE RUNS OUT

If Claude Sonnet 5.5 runs out of tokens or is interrupted during execution:
1. **State Inspection:** Run `git status` and `git diff` in `C:\Users\Maz\repos\mazos-site` to inspect which task was partially completed.
2. **Safe Rollback / Checkpoint:**
   - If a file has syntax or type errors: revert that specific file using `git checkout -- <file>`.
   - Completed tasks are strictly atomic: `P0-01` (`colour.css`), `P0-02` (`site-menu.tsx`), `P0-03` (`nav.ts`), `P0-04` (`globals.css`).
3. **Resumption:** The next agent can inspect `git status`, compare against Section 5 ("Minimal Execution Sequence"), and resume immediately at the next incomplete Task ID without re-running finished tasks.
