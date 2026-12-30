# NorthStar Cleaning

A calm, tactile cleaning service showcase built around the **“Joined Oak & Charred Ink”** visual direction: opening on a full-bleed carved golden-oak surface with an interactive liquid cursor reveal, then guiding visitors cleanly through space selection, care paths, process, operational standards, and a validated estimate request.

**Repository:** https://github.com/rafael-d-santos-dev/northstar-cleaning

> **Portfolio Concept:** NorthStar Cleaning is a fictional business created for portfolio demonstration purposes. Contact details, hours, address, service descriptions, operational standards, and legal modals are illustrative. Submitting the form does not send real emails, create bookings, or process payments.

---

## Visual Identity & Design System

The entire page shares one cohesive material language derived from the Hero's CNC-carved oak plank:

- **Palette (“Joined Oak & Charred Ink”):**
  - Charred Oak: `#16110D` (`--char`) / `#221A13` (`--char-surface`)
  - Honey Oak: `#C8934A` (`--oak`) / `#DFAF68` (`--oak-bright`) / `#7A4F17` (`--oak-ink`) / `#EDE2CE` (`--oak-wash`)
  - Warm Linen & Parchment: `#F3EDE2` (`--ground`) / `#E9E0D0` (`--ground-subtle`) / `#FAF7F1` (`--surface`)
  - Matte Charcoal Ink: `#1B1510` (`--ink`) / `#564A3E` (`--ink-muted`)
- **Typography:** **`Barlow Condensed`** (`500` / `600` / `700`) for bold poster display headings, numerals, and micro-labels paired with **`Manrope`** (`400` / `500` / `600` / `700`) for crisp body prose and UI controls.
- **Custom Brand Mark (`logo.js`):** Standalone geometric Polaris roof-and-star SVG symbol rendered across the navbar (`46×46px` desktop / `40×40px` mobile), footer (`58×58px` desktop / `52×52px` mobile), and Service Advisor launcher, dynamically colored via CSS custom properties (`--logo-roof`, `--logo-star-primary`, `--logo-star-highlight`).
- **UI Hardware & Controls:** Chisel-edged `Barlow Condensed` uppercase buttons (`2px` radius, honey-oak bottom notch `inset 0 -2px 0 var(--oak)`, sliding arrow icons), tally-tag priority chips with left oak bars, **Polaris diamond radio indicators** inside the *Scope Helper*, custom SVG chevron `<select>` dropdowns, and bottom-weighted specification inputs.
- **Accessibility & Contrast:** Verified WCAG AA contrast across light, warm-wash, stone, and dark charred-oak surfaces (`5.42:1` to `17.53:1`), explicit `outline: 2px solid` `:focus-visible` states (`#7A4F17` on light / `#DFAF68` on dark), `44px+` touch targets, `aria-live` status updates, `aria-current="true"` section sync, `100dvh` modal sizing, and strict `prefers-reduced-motion: reduce` fallbacks (including static hover states).

---

## Architecture & Interactive Sections

1. **Chameleon Top Bar & Reading Progress Hairline (`#navbar`)** — Single-line navigation driven by `requestAnimationFrame` scroll detection (`data-nav-theme`) that adapts surface tint, bottom rule, Polaris logo colors, CTA button, mobile `Menu` toggle, active link underline (`aria-current="true"`), and the `2px` scroll progress hairline (`#navProgress`, GSAP `ScrollTrigger` `scaleX`) to the chapter beneath it: `hero` (transparent over oak) → `linen` (*Choose space* & *Estimate*) → `ivory` (*Care paths*) → `char` (charred oak in *How it works* & *Footer*) → `stone` (*Operational standards*).
2. **Bespoke Mobile Menu Trigger & Charred-Oak Drawer (`#navToggle` / `#mobileDrawer`)** — Below `720px`, the framed `Menu / Close` button features an asymmetric 2-bar carpenter's mark that morphs into a honey-oak `×`. Opening it shifts the navbar to charred oak (`#16110D`) and reveals a full-bleed walnut-grain drawer featuring:
   - Oversized numbered `Barlow Condensed` links (`01 Choose space` → `04 Our approach`) synced with `aria-current="true"` and staggered entrance transitions.
   - Bottom-pinned full-width ivory CTA (`Request an estimate`, honey-oak bottom notch) and quiet unboxed brand metadata.
   - Full `Tab` focus cycling, `Escape` close with focus restoration, body scroll lock, resize auto-close above `720px`, automatic hiding of the sticky mobile CTA and Service Advisor launcher, and instant display under `prefers-reduced-motion: reduce`.
3. **Full-Bleed Carved Oak Hero & Liquid Cursor Reveal (`#home`)** — Real photographed golden-oak planks with deeply carved matte charred-black lettering (`CLEAN / STARTS HERE.`), paired with an accessible `<h1 class="sr-only">Clean starts here.</h1>`.
   - **Responsive dual-orientation imagery:** Landscape `16:9` (`1376×768`) pulled-back framing for desktop/tablets and native portrait `9:16` (`768×1376`) framing for phones/portrait tablets — each paired with a pixel-aligned dirty twin (handprint, dust inside grooves, coffee rings, crumbs) so the Hero stays truly `100svh` full-bleed with zero empty gap below and zero letter clipping. Short landscape screens (`<= 520px` height) lower `min-height` to `360px` and disable sticky pinning so buttons remain immediately accessible.
   - **Interactive `<canvas>` wipe (`initHeroLiquidReveal`):** Pointer/touch wiping carves away dirt with organic wet-sheen ripples, triggered once on load by a subtle auto-demo sweep. Includes a discreet `Move cursor to clean` / `Swipe to clean` hint (`#heroHint`) that fades after user wiping.
   - **Focused controls:** Only two actions — `Request an estimate` and `See how it works`.
4. **Tilted Sheet Sweep Section Transitions (`.sheet-stage`, `.sheet-card`, `.chapter-veil`)** — Inspired by physical sheets sliding across a wood workbench, every incoming chapter (*Choose space* → *Care paths* → *How it works* → *Operational standards* → *Request an estimate* → *Footer*) enters tilted and rounded (`±2.0°–2.8°`, `scale: 0.91–0.93`, `26–28px` top radius on desktop; gentler `±1.2°–1.6°`, `scale: 0.94–0.95` on mobile) and straightens flush across the viewport via GSAP `ScrollTrigger`:
   - The Hero (`#home`) stays sticky while *Choose space* sweeps directly over the carved oak planks with a clean seamless edge (no divider bar, seam rule, or `Step 01–04` eyebrow prefixes).
   - Each subsequent chapter sits inside a `.sheet-stage` backdrop matching the previous chapter's surface so curved corners reveal the outgoing layer seamlessly with no blank gaps.
   - Subtle dark depth veils (`.chapter-veil` / `.hero__depth-shade`) recede outgoing chapters while keeping the `#approach` sticky craft-photo column active once settled (`clearProps: 'transform'`), and `.footer` flattens at `bottom bottom` on every screen height.
   - Strictly disabled under `prefers-reduced-motion: reduce` (no sticky offset, tilts, scaling, rounded corners, or shadows).
5. **Choose Space (`#space-choice`)** — Architectural `2px`-framed **Home** and **Workplace** interior plates with charred-oak `Selected` stamps, notched `Select / Selected` labels, synchronized status bar (`#spaceStatus`), and the collapsible **Scope Helper (`assistant.js`)** built with WAI-ARIA `role="radiogroup"` / `role="radio"`, roving `tabindex`, arrow-key navigation, **Polaris diamond indicators**, and two-way `syncSpace()` binding.
6. **Care Paths & Priority Spot Selectors (`#services`)** — Horizontal workshop-ledger rows (`01 Recurring care`, `02 Deep reset`, `03 Workplace rhythm`) with honey-oak active/recommended washes, woodcraft tally-tag `hotspot-chip` buttons with left oak accent bars, and a charred-oak `#hotspotBar` that carries selected spots directly into the estimate summary and notes.
7. **How It Works (`#how-it-works`)** — Dark charred-oak workbench band layered over a real dark walnut grain backdrop (`hero_wood_clean*.webp`) with subtle GSAP `ScrollTrigger` vertical parallax (`yPercent: -6 → 6`), four numbered steps, and the transparent **What shapes an estimate** breakdown.
8. **Operational Standards (`#approach`)** — Asymmetric editorial split pairing a **sticky sunlit linen-glove craft plate** (`hero_cleaning_detail*.webp`) on desktop with a hairline-ruled vertical ledger (`01–04`) detailing written scope, predictable access, low-scent/client-requested products, and surface-appropriate care.
9. **Estimate Request (`#estimate`)** — Dark charred-oak specification receipt (`.route-summary`) echoing the Hero's carved grooves beside a validated form featuring:
   - Custom SVG chevron `<select>` dropdowns, `Barlow Condensed` uppercase labels, reinforced bottom-rule inputs, service/care path, space type, cadence, approximate size (with `dataset.autofilled` tracking), and queued priority spots.
   - Dynamic **Preferred contact** (`Email` or `Phone`): only the chosen channel is required; the secondary channel remains optional and validated if filled.
   - Controlled **15-second `AbortController` timeout**, `aria-busy`, `aria-invalid`, double-submission lock, live feedback focus, and value preservation on timeout/error.
   - Honest disclosure separating **stored inquiry** from **sent email** (no email or booking is created).
10. **Footer, Sticky Mobile CTA & Modals** — Charred-oak footer topped by a `2px` golden-oak rule, explicit `(illustrative)` contact disclosures, `WhatsApp: Not configured`, keyboard-accessible **Case Study**, **Privacy Policy**, and **Terms of Service** modals (`100dvh` safe height), confirmation toast, and smart `#mobileStickyCta` that hides on the Hero, `#estimate`, `<footer>`, focused inputs, short landscape heights, modals, mobile drawer, and open Service Advisor.
11. **NorthStar Service Advisor (`assistant.js`)** — Predefined guided conversational dialog (`role="dialog"`, `role="log"`, `aria-live="polite"`) styled in charred oak & honey oak, helping visitors narrow down space type, approximate size, and priorities with one-tap pre-fill handoff to `#estimate`. (Rule-based predefined flow — no LLM or external AI API.)

---

## Performance & Media Engineering

- **Lazy-loaded Supabase SDK:** `@supabase/supabase-js` is loaded dynamically via `getSupabaseClient()` only when environment variables are configured, keeping initial JS lightweight.
- **Responsive WebP + JPEG Fallbacks:** Hero clean/dirty pairs (`hero_oak_desk_*`, `hero_oak_tall_*`), dark walnut grain (`hero_wood_clean*`), sunlit craft detail (`hero_cleaning_detail_*`), and space interiors (`space_*_interior_*`) ship compressed WebP assets with optimized JPEG fallbacks and lazy loading below the fold.
- **60fps Liquid Reveal Canvas:** Pre-cropped offscreen `dirtyLayerCanvas` caching, desktop DPR cap (`1` at `>= 1280px`, `min(dpr, 1.25)` below), `requestAnimationFrame` coalescing for high-frequency `pointermove` events, and `ScrollTrigger.refresh()` after `window.load`.
- **Optimized Favicon:** Shrunk `public/favicon.ico` alongside `public/favicon.svg`.

---

## Technology Stack

- **Vite 5** — Development server and production bundler (`allowedHosts: true` configured for preview environments).
- **Vanilla JavaScript (ES Modules)** — Modular DOM rendering, liquid reveal canvas, state sync, validation, focus traps, and lazy persistence.
- **GSAP + ScrollTrigger** — Staggered section reveals, `scaleX` reading progress hairline, dark woodgrain scrub parallax, and pop micro-interactions with strict `prefers-reduced-motion: reduce` support.
- **Custom CSS** — Joined Oak & Charred Ink semantic tokens, `Barlow Condensed` + `Manrope`, responsive layouts, full-bleed Hero & mobile drawer, modals, and mobile sticky CTA.
- **@supabase/supabase-js (Optional, Lazy)** — Persists inquiries to `contact_submissions` when env vars are set, with an automatic in-memory session fallback otherwise.

---

## Project Structure

```text
northstar-cleaning/
├── index.html                 # Entry HTML, Barlow Condensed + Manrope fonts, theme-color (#16110D), Open Graph & Twitter tags
├── main.js                    # Page markup, dual-orientation Hero picture, mobile drawer, hotspots, form validation & lazy Supabase
├── motion.js                  # Liquid cursor reveal canvas, scroll progress bar, woodgrain parallax & GSAP choreography
├── assistant.js               # Inline Scope Helper + NorthStar Service Advisor dialog
├── logo.js                    # Standalone Polaris roof-and-star SVG brand mark
├── style.css                  # Joined Oak & Charred Ink tokens, full-bleed Hero, mobile drawer, editorial split & responsive layout
├── assistant.css              # Scope Helper & Service Advisor styles synced to oak & charred-ink tokens
├── vite.config.js             # Vite server/preview configuration (0.0.0.0:3000)
├── package.json               # Scripts & dependencies
├── package-lock.json          # Lockfile synchronized for reproducible npm ci installs
├── .env.example               # VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY template
├── public/
│   ├── favicon.svg
│   ├── favicon.ico            # Compressed fallback favicon
│   ├── og-northstar.jpg       # Social preview image
│   └── robots.txt             # Crawl rule (sitemap omitted until real public domain exists)
├── src/
│   └── assets/
│       └── images/            # 19 active assets (~1.96 MB total; unused drafts removed)
│           ├── hero_oak_desk_clean.{webp,_opt.jpg}      # Wide 16:9 carved oak Hero (clean)
│           ├── hero_oak_desk_dirty.{webp,_opt.jpg}      # Wide 16:9 carved oak Hero (dirty twin)
│           ├── hero_oak_tall_clean.{webp,_opt.jpg}      # Tall 9:16 portrait carved oak Hero (clean)
│           ├── hero_oak_tall_dirty.{webp,_opt.jpg}      # Tall 9:16 portrait carved oak Hero (dirty twin)
│           ├── hero_wood_clean{,_800}.webp              # Dark walnut grain backdrop (How it works & mobile drawer)
│           ├── hero_cleaning_detail_{560,896}.webp/.jpg # Sunlit linen-glove craft plate (Operational standards)
│           ├── space_home_interior_{480,800}.webp/.jpg  # Home space card photo
│           └── space_workplace_interior_{480,800}.webp/.jpg # Workplace space card photo
└── supabase/
    └── migrations/
        └── 20261017142807_create_contact_submissions.sql
```

---

## Recent Changes Summary

- **Hero & Framing Overhaul:** Replaced the legacy mist-wipe overlay and CSS-styled headline with real photographed CNC-carved golden-oak planks (`CLEAN / STARTS HERE.`), liquid cursor reveal canvas, discreet pointer/touch hint, and dual-orientation `16:9` desktop + `9:16` portrait mobile/tablet assets at full-bleed `100svh`.
- **Full-Page Rebrand (“Joined Oak & Charred Ink”):** Retired all teal (`#123E3B`), mint (`#DCEBE3`), wavy SVG dividers, scrolling marquee ticker, `Step 01–04` eyebrow prefixes, and `Fraunces` + `DM Sans` fonts; unified every section, Scope Helper, Service Advisor, and logo under charred oak, honey oak, warm linen, `Barlow Condensed`, and `Manrope`.
- **Tilted Sheet Sweep Transitions:** Added sticky Hero depth handoff and alternating tilted, rounded sheet sweeps across every chapter (*Choose space* → *Footer*) using `.sheet-stage` color-matched backdrops, with `#approach` sticky column preservation and `bottom bottom` footer flattening.
- **Chameleon Header & Woodcraft Controls:** Upgraded `#navbar` to adapt palette, logo, CTA, mobile toggle, active underline (`aria-current="true"`), and progress bar per section; redesigned all buttons (notched honey-oak bottom edge, uppercase `Barlow Condensed`), tally-tag chips, Polaris diamond radio indicators, and custom SVG chevron `<select>` dropdowns.
- **Bespoke Mobile Menu:** Replaced the standard 3-bar dropdown with a framed `Menu / Close` carpenter-mark toggle and full-bleed charred-oak woodgrain drawer with numbered poster links, `Tab`/`Escape` handling, scroll lock, and sticky/assistant suppression.
- **Refinement Pass (Build, Form, Contacts, SEO, A11y, Mobile Hero & Repo Hygiene):** Generated and synchronized `package-lock.json` for `npm ci`, expanded `npm run lint` to all four JS modules, fixed the honeypot to discard silently without showing a false confirmation toast, replaced fictional contact values with reserved RFC 2606 / NANPA placeholders (`hello@northstar-demo.example`, `+1 (555) 010-0000`) as non-link `[DEMO]` footer text, added `inert` background isolation and initial drawer focus for modals/mobile navigation, fixed the `assistant.js` Escape check selector (`.mobile-drawer--open`), added `og:type`/`og:site_name`/`public/robots.txt`, cleared the mobile Hero actions and hint above the Service Advisor launcher on `360–430px` and short-landscape screens, documented demo-only RLS policy caveats in the SQL migration, and removed 24 unused draft images (`10.42 MB`) plus `public/vite.svg`.

---

## Getting Started

### Requirements

- Node.js 20+ (tested on Node.js 22)
- npm (official package manager for this repository)

### Installation & Commands

```bash
npm ci --no-audit --no-fund   # Reproducible install from package-lock.json
npm run lint                  # Syntax check: main.js, motion.js, assistant.js, logo.js
npm run build                 # Builds production bundle to dist/
npm run dev                   # Starts Vite dev server on http://0.0.0.0:3000
npm run preview               # Previews dist/ on http://0.0.0.0:3000
```

---

## Optional Supabase Configuration

To test persistence against a Supabase project, define these variables in `.env` (never commit `.env` or expose a `service_role` key in client code):

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

When these variables are absent, `main.js` uses a local in-memory array (`console.info`) for the active browser session only.

---

## Portfolio Limitations & Contact Behavior

This repository is an illustrative portfolio demonstration, **not** ready for live commercial operations as-is:

- **Fictional business & illustrative contacts:** All contact values use reserved non-routable placeholders (`hello@northstar-demo.example`, `+1 (555) 010-0000`, illustrative Boston location and hours). Footer contact entries are rendered as plain non-clickable `[DEMO]` text rather than fake `mailto:`/`tel:` or `#estimate` anchors, and `WhatsApp: Not configured` is stated explicitly.
- **No real email, booking, or payment:** Submitting the form records the inquiry in demo Supabase storage or session memory only; no confirmation email is dispatched, no calendar slot is reserved, and no payment is processed.
- **Honeypot behavior:** If the hidden `website_hp` field is populated, the form silently resets without persisting data and without showing a confirmation toast.
- **SEO placeholders pending real domain:** `link[rel="canonical"]`, `og:url`, and `sitemap.xml` are intentionally omitted until a real public production domain exists. No `LocalBusiness` JSON-LD schema is emitted with fictional data.
- **Illustrative legal texts:** Privacy Policy and Terms of Service modals are demonstration copy and require legal review before real-world deployment.
- **Storage schema note:** The sample SQL migration defines `email text NOT NULL`; when a visitor chooses **Phone** without entering an email, the client submits an empty string `""` for `email` to stay compatible with that constraint.

---

## Antes de usar em produção

Antes de publicar este site para uma empresa real ou receber dados pessoais reais, implemente:

1. **Endpoint server-side ou Edge Function:** substitua o `INSERT` público direto via cliente anon por uma API/Edge Function autenticada ou intermediária (a política `TO anon, authenticated WITH CHECK (true)` em `supabase/migrations/` é **somente para demo**).
2. **Rate limiting:** limite requisições por IP/sessão para evitar abuso e flood na tabela de contatos.
3. **Validação server-side:** revalide campos obrigatórios, formato de e-mail/telefone, canal preferido e sanitização no servidor (não confie apenas na validação JS do cliente).
4. **Limite de tamanho do payload:** imponha limites no endpoint HTTP e `CHECK` constraints no banco para cada coluna.
5. **Proteção contra spam:** adicione desafio anti-bot server-side (ex.: Turnstile/hCaptcha) além do honeypot silencioso.
6. **Política de retenção:** defina por quanto tempo os contatos ficam armazenados e automatize expiração/arquivamento.
7. **Revisão LGPD / privacidade:** atualize Política de Privacidade e Termos de Uso com base jurídica, controlador real, contato do DPO/encarregado e finalidade real dos dados.
8. **Monitoramento e exclusão de dados:** configure logs/alertas de erro, backups seguros e fluxo documentado para consulta e exclusão de registros a pedido do titular.
9. **Domínio, SEO e canais reais:** configure `canonical`, `og:url`, `sitemap.xml` (referenciado em `public/robots.txt`), `LocalBusiness` JSON-LD com dados verdadeiros e substitua os contatos `[DEMO]` e `WhatsApp: Not configured` pelos canais oficiais.

---

## Author

**Rafael Douglas** — https://github.com/rafael-d-santos-dev

This repository is a portfolio demonstration. No open-source license has been granted.
