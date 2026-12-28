# NorthStar Cleaning

A calm, orientation-driven cleaning service showcase built around the **“Finding North”** design direction: helping visitors recognize their space, choose an appropriate care path, understand how estimates are shaped, and submit an inquiry with minimal friction.

**Repository:** https://github.com/rafael-d-santos-dev/northstar-cleaning

> **Portfolio Concept:** NorthStar Cleaning is a fictional business created for portfolio demonstration purposes. Contact details, service descriptions, operational standards, and legal modals are illustrative. Submitting the form does not send real emails, create bookings, or process payments.

---

## Concept & Architecture (“Finding North” — Interactive & Tactile)

Rather than generic promise cards, unverified star ratings, or fixed pricing tiers, the landing page blends calm editorial trust with tactile, theme-matched interactions across a four-step decision route:

1. **Editorial Hero & Wipe-to-Reveal (`#home`)** — Detail photography with an interactive **squeegee morning-mist overlay** (`#heroFrame`, starting 58% wiped) controlled by pointer drag, touch, keyboard range slider (`#heroWipeRange`), or one-tap **Wipe clean / Mist it again** button (`#heroWipeToggle`) with `"Sparkling!"` feedback at 100%. Includes a scroll-scrubbed rotating **Polaris** mark, a circular editorial stamp (`CLEAR SCOPE · NO GUESSWORK · DEMO`), single primary CTA (`Request an estimate`), secondary anchor (`See how it works`), and a 3-stop decision route (`Space` → `Care path` → `Tailored estimate`).
2. **Slanted Marquee Ribbon** — Subtle angled Deep Field band between the Hero and Step 01 with light copy (*Less dusting · More living · Written scope...*). Pauses on hover and stops under `prefers-reduced-motion: reduce`.
3. **Space Choice (`#space-choice`)** — Interactive selection between **Home** and **Workplace** (*“What are we rescuing today?”*) with a tilted **`Picked!`** stamp, subtle fine-pointer desktop tilt, and synchronized status bar (`#spaceStatus`) that highlights matching care paths and pre-populates the estimate summary.
   - **Integrated Scope Helper (`assistant.js`)** — An optional, collapsible **Quick path selector** embedded directly inside Step 01 using WAI-ARIA `role="radiogroup"` / `role="radio"` semantics, roving `tabindex`, arrow-key navigation, `syncSpace()` two-way sync with Space Cards and `#cf-space`, and an `aria-live="polite"` recommendation summary.
4. **Numbered Care Paths & Clickable Hotspots (`#services`)** — Three horizontal service paths instead of identical cards, each with interactive **priority spot chips** (e.g., *Pet hair zones*, *Inside the oven*, *Meeting room glass*):
   - `01` **Recurring care** (ongoing home upkeep)
   - `02` **Deep reset** (move-in, move-out, or intensive recovery)
   - `03` **Workplace rhythm** (scheduled office, retail, or shared-space cleaning)
   - Selected spots appear in `#hotspotBar`, the estimate summary (`#summaryHotspotsRow`), `#hotspotMessageNote`, and travel automatically with the submitted inquiry (cleared on reset).
5. **Organic SVG Wave Transitions & How It Works (`#how-it-works`)** — Curved SVG dividers frame the Deep Field band containing four process steps and transparent **Estimate Factors** (space type, scope depth, visit cadence, and special care).
6. **Operational Standards (`#approach`)** — *“The boring stuff we’re obsessed with”* highlights four concrete care practices (written scope, predictable access, client-requested products, and surface protection) in warmer, human English without invented testimonials or numeric claims.
7. **Estimate Request Form (`#estimate`)** — Synchronized summary panel alongside a validated form featuring:
   - Service/care path, space type, desired cadence, approximate size (with `dataset.autofilled` tracking so repeated Advisor picks update cleanly unless manually edited), and queued priority hotspots.
   - Dynamic **Preferred contact** (`Email` or `Phone`): only the selected channel is marked `*` / `required` and strictly enforced, while the secondary channel stays optional (and validated if filled).
   - Controlled **15-second `AbortController` timeout** (`insertWithTimeout`), `aria-busy` loading state, `aria-invalid` error state management, live `role="status"` / `role="alert"` feedback focus, and double-submission lock.
   - Form values are preserved on timeout or error; reset occurs only after confirmed storage.
   - Honest status messaging distinguishing between **request received/stored** and **email sent** (no real email is sent).
8. **Standalone Polaris Identity & Quiet Footer** — `logo.js` renders the **standalone Polaris roof-and-star SVG symbol** prominently without the text wordmark in both navbar (`46×46px` desktop / `40×40px` mobile) and footer (`58×58px` desktop / `52×52px` mobile), preserving `aria-label="NorthStar Cleaning home"`. Footer includes explicit `(illustrative)` labels for contact/hours/location and `WhatsApp: Not configured`, plus keyboard-accessible **Case Study**, **Privacy Policy**, and **Terms of Service** modals.
9. **Mobile Sticky CTA (`#mobileStickyCta`)** — Appears only past the hero and hides automatically at `#estimate`, `<footer>`, focused form inputs, short mobile landscape heights, open modals, open mobile nav drawer, and open Service Advisor panel.
10. **NorthStar Service Advisor (`assistant.js`)** — Predefined conversational dialog (`role="dialog"`, `role="log"`, `aria-live="polite"`) guiding visitors by space type, approximate size, and priorities with dynamic cards built from the active care paths, estimate factors, and operational standards, reset/close controls, short-screen scrollable actions, Escape handling, top-aligned scrolling for multi-card replies, and direct pre-fill handoff to `#estimate`. (Predefined guided flow only — no LLM or external AI API.)

---

## Technology Stack

- **Vite 5** — Development server and production bundler (`allowedHosts: true` configured for preview environments).
- **Vanilla JavaScript (ES Modules)** — Modular DOM rendering, state synchronization, validation, and accessibility management.
- **GSAP + ScrollTrigger** — Staggered entrances, hero parallax, scroll-scrubbed Polaris star & circular stamp rotation, staggered section reveals, fine-pointer card tilt, and pop micro-interactions with strict `prefers-reduced-motion: reduce` support.
- **Custom CSS** — Warm linen (`#F4F1EA`), ink (`#172326`), deep field teal (`#123E3B`), soft mint (`#DCEBE3`), and restrained brass/gold (`#D5A84B`) tokens with `Fraunces` + `DM Sans` typography.
- **@supabase/supabase-js (Optional)** — Persists inquiries to `contact_submissions` when environment variables are provided, with an automatic in-memory session fallback otherwise.

---

## Project Structure

```text
northstar-cleaning/
├── index.html                 # Entry HTML, fonts, Open Graph metadata (/og-northstar.jpg)
├── main.js                    # Page composition, hotspots, orientation state, form validation & Supabase/timeout logic
├── motion.js                  # GSAP + ScrollTrigger choreography, Hero squeegee wipe & tactile tilt/pop
├── assistant.js               # Inline Scope Helper + NorthStar Service Advisor dialog
├── logo.js                    # Standalone inline SVG Polaris roof-and-star brand mark
├── style.css                  # Design tokens, Hero wipe, marquee, SVG waves, responsive layout, modals, mobile sticky CTA
├── assistant.css              # Scope Helper & Service Advisor component styles
├── vite.config.js             # Vite server/preview configuration (0.0.0.0:3000)
├── package.json               # Scripts & dependencies
├── .env.example               # VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY template
├── public/
│   ├── favicon.svg
│   └── og-northstar.jpg       # Optimized 1200x630 social preview image
├── src/
│   └── assets/
│       └── images/            # Responsive WebP (480w/560w/800w/896w) + JPEG fallbacks
└── supabase/
    └── migrations/
        └── 20261017142807_create_contact_submissions.sql
```

---

## Getting Started

### Requirements

- Node.js 20+ (tested on Node.js 22)
- npm

### Installation & Commands

```bash
npm install
npm run dev      # Starts Vite dev server on http://0.0.0.0:3000
npm run lint     # Syntax check via node --check main.js
npm run build    # Builds production bundle to dist/
npm run preview  # Previews dist/ on http://0.0.0.0:3000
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

## Portfolio Limitations & Before Real-World Use

This repository is an illustrative portfolio demonstration, **not** ready for live commercial operations as-is:

- **Fictional business & illustrative data:** Name, Boston address, phone, email, hours, and service descriptions are placeholders.
- **No real email or messaging:** Submitting the form records the inquiry in Supabase or session memory only; no confirmation email is sent and WhatsApp is not configured.
- **No real bookings or payments:** Choosing a cadence or path does not reserve a calendar slot or process payment.
- **Illustrative legal texts:** Privacy Policy and Terms of Service modals are demonstration copy and require legal review before real-world deployment.
- **Storage schema note:** The sample SQL migration defines `email text NOT NULL`; when a visitor chooses **Phone** without entering an email, the client submits an empty string `""` for `email` to stay compatible with that constraint.

---

## Author

**Rafael Douglas** — https://github.com/rafael-d-santos-dev

This repository is a portfolio demonstration. No open-source license has been granted.
