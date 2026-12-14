# NorthStar Cleaning

A calm, orientation-driven cleaning service showcase built around the **“Finding North”** design direction: helping visitors recognize their space, choose an appropriate care path, understand how estimates are shaped, and submit an inquiry with minimal friction.

**Repository:** https://github.com/rafael-d-santos-dev/northstar-cleaning

> **Portfolio Concept:** NorthStar Cleaning is a fictional business created for portfolio demonstration purposes. Contact details, service descriptions, operational standards, and legal modals are illustrative. Submitting the form does not send real emails, create bookings, or process payments.

---

## Concept & Architecture (“Finding North”)

Rather than generic promise cards, unverified star ratings, or fixed pricing tiers, the landing page is structured as a short four-step decision route:

1. **Editorial Hero (`#home`)** — Detail photography in morning light, single primary CTA (`Request an estimate`), secondary anchor (`See how it works`), and a 3-stop decision route (`Space` → `Care path` → `Tailored estimate`).
2. **Space Choice (`#space-choice`)** — Interactive selection between **Home** and **Workplace** that highlights matching care paths and pre-populates the estimate summary.
   - **Integrated Scope Helper (`assistant.js`)** — An optional, collapsible path finder embedded directly inside Step 01 using WAI-ARIA `role="radiogroup"` / `role="radio"` semantics, roving `tabindex`, arrow-key navigation, and an `aria-live="polite"` recommendation summary.
3. **Numbered Care Paths (`#services`)** — Three horizontal service paths instead of identical cards:
   - `01` **Recurring care** (ongoing home upkeep)
   - `02` **Deep reset** (move-in, move-out, or intensive recovery)
   - `03` **Workplace rhythm** (scheduled office, retail, or shared-space cleaning)
4. **How It Works & Estimate Factors (`#how-it-works`)** — Four clear process steps (`Tell us about the space` → `We clarify the scope` → `You receive an estimate` → `We agree on the schedule`) paired with transparent **Estimate Factors** (space type, scope depth, visit cadence, and special care).
5. **Operational Standards (`#approach`)** — “What we pay attention to” highlights four concrete care practices (written scope, predictable access, client-requested products, and surface protection) without invented testimonials or numeric claims.
6. **Estimate Request Form (`#estimate`)** — Synchronized summary panel alongside a validated form featuring:
   - Service/care path, space type, desired cadence, and approximate size.
   - Dynamic **Preferred contact** (`Email` or `Phone`): only the selected channel is marked `*` / `required` and strictly enforced, while the secondary channel stays optional (and validated if filled).
   - Controlled **15-second `AbortController` timeout** (`insertWithTimeout`), `aria-busy` loading state, and double-submission lock.
   - Form values are preserved on timeout or error; reset occurs only after confirmed storage.
   - Honest status messaging distinguishing between **request received/stored** and **email sent** (no real email is sent).
7. **Quiet Footer & Secondary Modals** — Company links, illustrative contact details (including explicit `WhatsApp: Not configured`), and keyboard-accessible **Case Study**, **Privacy Policy**, and **Terms of Service** modals.
8. **NorthStar Service Advisor (`assistant.js`)** — Predefined conversational dialog (`role="dialog"`, `role="log"`, `aria-live="polite"`) guiding visitors by space type, approximate size, and priorities with dynamic cards built from the active care paths, estimate factors, and operational standards, reset/close controls, Escape handling, and direct pre-fill handoff to `#estimate`. (Predefined guided flow only — no LLM or external AI API.)

---

## Technology Stack

- **Vite 5** — Development server and production bundler (`allowedHosts: true` configured for preview environments).
- **Vanilla JavaScript (ES Modules)** — Modular DOM rendering, state synchronization, validation, and accessibility management.
- **Custom CSS** — Warm linen (`#F4F1EA`), ink (`#172326`), deep field teal (`#123E3B`), soft mint (`#DCEBE3`), and restrained brass/gold (`#D5A84B`) tokens with `Fraunces` + `DM Sans` typography.
- **@supabase/supabase-js (Optional)** — Persists inquiries to `contact_submissions` when environment variables are provided, with an automatic in-memory session fallback otherwise.

---

## Project Structure

```text
northstar-cleaning/
├── index.html                 # Entry HTML, fonts, Open Graph metadata (/og-northstar.jpg)
├── main.js                    # Page composition, orientation state, form validation & Supabase/timeout logic
├── assistant.js               # Inline Scope Helper + NorthStar Service Advisor dialog
├── logo.js                    # Inline SVG Polaris roof-and-star brand mark
├── style.css                  # Design tokens, responsive layout, modals, mobile sticky CTA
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
