import './style.css'
import './assistant.css'
import { initScopeHelper, initAssistant } from './assistant.js'
import { brandLogoHtml, brandSymbolSvg } from './logo.js'
import { initHeroLiquidReveal, initChoreography, popElement } from './motion.js'
import heroDeskCleanWebp from './src/assets/images/hero_oak_desk_clean.webp'
import heroDeskCleanJpg from './src/assets/images/hero_oak_desk_clean_opt.jpg'
import heroDeskDirtyWebp from './src/assets/images/hero_oak_desk_dirty.webp'
import heroDeskDirtyJpg from './src/assets/images/hero_oak_desk_dirty_opt.jpg'
import heroMobCleanWebp from './src/assets/images/hero_oak_tall_clean.webp'
import heroMobCleanJpg from './src/assets/images/hero_oak_tall_clean_opt.jpg'
import heroMobDirtyWebp from './src/assets/images/hero_oak_tall_dirty.webp'
import heroMobDirtyJpg from './src/assets/images/hero_oak_tall_dirty_opt.jpg'
import homeWebp480 from './src/assets/images/space_home_interior_480.webp'
import homeWebp800 from './src/assets/images/space_home_interior_800.webp'
import homeJpg800 from './src/assets/images/space_home_interior_800.jpg'
import workplaceWebp480 from './src/assets/images/space_workplace_interior_480.webp'
import workplaceWebp800 from './src/assets/images/space_workplace_interior_800.webp'
import workplaceJpg800 from './src/assets/images/space_workplace_interior_800.jpg'
import craftDetailWebp560 from './src/assets/images/hero_cleaning_detail_560.webp'
import craftDetailWebp896 from './src/assets/images/hero_cleaning_detail_896.webp'
import craftDetailJpg896 from './src/assets/images/hero_cleaning_detail_896.jpg'
import woodGrainWebp800 from './src/assets/images/hero_wood_clean_800.webp'
import woodGrainWebpFull from './src/assets/images/hero_wood_clean.webp'

const PHONE_DISPLAY = '+1 (555) 010-0000'
const EMAIL_DISPLAY = 'hello@northstar-demo.example'
const ADDRESS_DISPLAY = 'Illustrative studio — Boston, MA'
const SUBMISSION_TIMEOUT_MS = 15000

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isLiveSupabase = Boolean(supabaseUrl && supabaseAnonKey)
let supabaseClientPromise = null

const inMemorySubmissions = []
const demoSupabase = {
  from: (table) => ({
    insert: async (data) => {
      const rows = Array.isArray(data) ? data : [data]
      inMemorySubmissions.push(
        ...rows.map(item => ({ ...item, id: Date.now(), created_at: new Date().toISOString() }))
      )
      console.info(`[NorthStar Cleaning (In-Memory Demo Store)] Saved to ${table}:`, rows)
      return { data: rows, error: null }
    },
    select: async () => ({ data: inMemorySubmissions, error: null }),
  }),
}

async function getSupabaseClient() {
  if (!isLiveSupabase) return demoSupabase
  if (!supabaseClientPromise) {
    supabaseClientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(supabaseUrl, supabaseAnonKey)
    )
  }
  try {
    return await supabaseClientPromise
  } catch (err) {
    supabaseClientPromise = null
    throw err
  }
}

const icon = {
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  checkSmall: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  arrowRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 5 19"/></svg>',
  chevronDown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
  info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  alertCircle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  checkCircle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  building: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
}

const spaces = [
  {
    id: 'Home',
    label: 'Home',
    subtitle: 'Living rooms, oiled oak tables, kitchens, and quiet weekly resets.',
    defaultFrequency: 'Bi-weekly',
    recommendedPath: 'Recurring care',
    webpSrcset: `${homeWebp480} 480w, ${homeWebp800} 800w`,
    fallbackJpg: homeJpg800,
    alt: 'Sunlit modern home dining and living area with warm oak table and neatly arranged chairs',
    icon: icon.home,
  },
  {
    id: 'Workplace',
    label: 'Workplace',
    subtitle: 'Studios, timber desks, meeting rooms, and shared kitchens kept crisp.',
    defaultFrequency: 'Weekly',
    recommendedPath: 'Workplace rhythm',
    webpSrcset: `${workplaceWebp480} 480w, ${workplaceWebp800} 800w`,
    fallbackJpg: workplaceJpg800,
    alt: 'Quiet modern studio workplace with clean timber desks and natural daylight',
    icon: icon.building,
  },
]

const servicePaths = [
  {
    id: 'recurring-care',
    num: '01',
    title: 'Recurring care',
    spaceHint: 'Home',
    defaultFrequency: 'Bi-weekly',
    summary: 'Consistent upkeep that keeps your place guest-ready without sacrificing your weekends to a vacuum.',
    scope: [
      'Surface dusting and high-touch wipe-down',
      'Kitchen and bathroom sanitization',
      'Floor vacuuming and damp mopping',
    ],
    hotspots: ['Pet hair zones', 'Stovetop grease', 'Bath mirrors', 'High-touch handles'],
  },
  {
    id: 'deep-reset',
    num: '02',
    title: 'Deep reset',
    spaceHint: 'Home',
    defaultFrequency: 'One-time / Move-in',
    summary: 'Top-to-bottom detailing for move-ins, move-outs, seasonal resets, or corners everyone politely ignores.',
    scope: [
      'Inside cabinets, drawers, and appliances',
      'Grout, tile, and fixture detailing',
      'Baseboards, window sills, and door trim',
    ],
    hotspots: ['Inside the oven', 'Baseboards & trim', 'Bathroom grout', 'Fridge shelves'],
  },
  {
    id: 'workplace-rhythm',
    num: '03',
    title: 'Workplace rhythm',
    spaceHint: 'Workplace',
    defaultFrequency: 'Weekly',
    summary: 'Scheduled care built around offices, studios, and shared spaces—showing up quietly so your team never has to.',
    scope: [
      'After-hours or quiet-window scheduling',
      'Workstations, meeting rooms, and shared kitchens',
      'Restroom care and supply replenishment',
    ],
    hotspots: ['Meeting room glass', 'Shared coffee bar', 'Desk monitors & cables', 'Entry door smudges'],
  },
]

const processSteps = [
  {
    num: '01',
    title: 'Tell us about the space',
    desc: 'Share whether the space is a home or workplace, approximate square footage or room count, and any priorities.',
  },
  {
    num: '02',
    title: 'We clarify the scope',
    desc: 'We review your notes and confirm which checklist items, surfaces, and products fit best.',
  },
  {
    num: '03',
    title: 'You receive an estimate',
    desc: 'We send a clear estimate shaped by your actual space, scope, and visit cadence—no hidden fees.',
  },
  {
    num: '04',
    title: 'We agree on the schedule',
    desc: 'Once the scope feels right, we coordinate a visit window or recurring rhythm that works for you.',
  },
]

const estimateFactors = [
  { label: 'Space type', detail: 'Home layout vs. office or retail floorplan' },
  { label: 'Scope depth', detail: 'Routine upkeep vs. intensive deep reset' },
  { label: 'Visit cadence', detail: 'One-time visit, weekly, bi-weekly, or monthly' },
  { label: 'Special care', detail: 'Delicate surfaces, pets, or access windows' },
]

const careStandards = [
  {
    num: '01',
    title: 'Written scope before arrival',
    desc: 'Every visit follows an agreed checklist tailored to your rooms—so nobody is guessing whether the baseboards made the cut.',
  },
  {
    num: '02',
    title: 'Predictable access & updates',
    desc: 'Clear key, entry-code, and arrival window habits, plus straightforward notes before and after each visit.',
  },
  {
    num: '03',
    title: 'Client-requested products',
    desc: 'Mild, low-scent defaults that smell clean instead of like a chemistry lab—or your own preferred bottles on request.',
  },
  {
    num: '04',
    title: 'Surface-appropriate protection',
    desc: 'Color-separated microfiber cloths by zone and gentle care for natural stone, oiled timber, and matte hardware.',
  },
]

document.querySelector('#app').innerHTML = `
  <a href="#main-content" class="skip-link">Skip to content</a>

  <header class="navbar" id="navbar">
    <div class="container navbar__inner">
      ${brandLogoHtml({ compact: true })}
      <nav aria-label="Main navigation" class="navbar__nav">
        <ul class="nav-links" id="navLinks">
          <li><a href="#services">Services</a></li>
          <li><a href="#how-it-works">How it works</a></li>
          <li><a href="#approach">Our approach</a></li>
          <li class="nav-links__mobile-cta"><a href="#estimate">Request an estimate</a></li>
        </ul>
      </nav>
      <div class="nav-cta">
        <a href="#estimate" class="btn btn--primary btn--nav">Request an estimate</a>
        <button class="nav-toggle" id="navToggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileDrawer">
          <span class="nav-toggle__label" aria-hidden="true">Menu</span>
          <span class="nav-toggle__bars" aria-hidden="true">
            <span class="nav-toggle__bar nav-toggle__bar--top"></span>
            <span class="nav-toggle__bar nav-toggle__bar--bottom"></span>
          </span>
        </button>
      </div>
    </div>
    <span class="navbar__progress" id="navProgress" aria-hidden="true"></span>
  </header>

  <div class="mobile-drawer" id="mobileDrawer" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true">
    <div class="mobile-drawer__backdrop" aria-hidden="true">
      <img
        src="${woodGrainWebp800}"
        class="mobile-drawer__grain"
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
      />
      <div class="mobile-drawer__vignette"></div>
    </div>
    <div class="mobile-drawer__inner">
      <p class="mobile-drawer__eyebrow">Navigate</p>
      <nav aria-label="Mobile navigation" class="mobile-drawer__nav">
        <a href="#space-choice" class="mobile-drawer__link" style="--i:0" tabindex="-1">
          <span class="mobile-drawer__num">01</span>
          <span class="mobile-drawer__text">Choose space</span>
          <span class="mobile-drawer__arrow" aria-hidden="true">${icon.arrowRight}</span>
        </a>
        <a href="#services" class="mobile-drawer__link" style="--i:1" tabindex="-1">
          <span class="mobile-drawer__num">02</span>
          <span class="mobile-drawer__text">Care paths</span>
          <span class="mobile-drawer__arrow" aria-hidden="true">${icon.arrowRight}</span>
        </a>
        <a href="#how-it-works" class="mobile-drawer__link" style="--i:2" tabindex="-1">
          <span class="mobile-drawer__num">03</span>
          <span class="mobile-drawer__text">How it works</span>
          <span class="mobile-drawer__arrow" aria-hidden="true">${icon.arrowRight}</span>
        </a>
        <a href="#approach" class="mobile-drawer__link" style="--i:3" tabindex="-1">
          <span class="mobile-drawer__num">04</span>
          <span class="mobile-drawer__text">Our approach</span>
          <span class="mobile-drawer__arrow" aria-hidden="true">${icon.arrowRight}</span>
        </a>
      </nav>
      <div class="mobile-drawer__footer">
        <a href="#estimate" class="btn mobile-drawer__cta" tabindex="-1">
          <span>Request an estimate</span>
          ${icon.arrowRight}
        </a>
        <p class="mobile-drawer__meta">NorthStar Cleaning · Homes &amp; workplaces</p>
      </div>
    </div>
  </div>

  <main id="main-content">
    <!-- 1. Hero: carved golden oak wood table with liquid cursor reveal -->
    <section class="hero" id="home">
      <div class="hero__stage" id="heroFrame">
        <picture class="hero__wood-clean">
          <source media="(orientation: portrait)" type="image/webp" srcset="${heroMobCleanWebp}" />
          <source media="(orientation: portrait)" type="image/jpeg" srcset="${heroMobCleanJpg}" />
          <source type="image/webp" srcset="${heroDeskCleanWebp}" />
          <img
            src="${heroDeskCleanJpg}"
            width="1376"
            height="768"
            alt="Golden oak wooden table with the words Clean starts here deeply carved and stained black into the wood"
            fetchpriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </picture>

        <canvas
          id="heroLiquidCanvas"
          class="hero__liquid-canvas"
          aria-hidden="true"
        ></canvas>

        <div class="hero__scrim" aria-hidden="true"></div>
      </div>

      <div class="hero__actions-bar">
        <div class="container hero__overlay">
          <h1 class="sr-only">Clean starts here.</h1>

          <div class="hero__footer-row">
            <div class="hero__actions">
              <a href="#estimate" class="btn hero__btn-primary">Request an estimate</a>
              <a href="#how-it-works" class="btn-text hero__btn-link">See how it works ${icon.arrowRight}</a>
            </div>
            <p class="hero__hint" id="heroHint" aria-hidden="true">
              <span class="hero__hint-pointer">Move cursor to clean</span>
              <span class="hero__hint-touch">Swipe to clean</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Space choice (tilted linen sheet sweeping directly over sticky carved-oak Hero) -->
    <section class="section space-section sheet-card sheet-card--z2" id="space-choice" aria-labelledby="space-title">
      <div class="container">
        <div class="section__header section__header--split">
          <div>
            <p class="eyebrow">Choose space</p>
            <h2 class="section__title" id="space-title">Start with your space</h2>
          </div>
          <p class="section__subtitle">
            Every surface asks for a different hand. Select Home or Workplace to highlight the fitting care path and pre-fill your estimate summary below.
          </p>
        </div>

        <div class="space-grid" role="group" aria-label="Select space type">
          ${spaces.map(s => `
            <button
              type="button"
              class="space-card"
              data-space="${s.id}"
              aria-pressed="false"
            >
              <div class="media-frame space-card__media">
                <picture>
                  <source
                    type="image/webp"
                    srcset="${s.webpSrcset}"
                    sizes="(max-width: 720px) calc(100vw - 2rem), 560px"
                  />
                  <img
                    src="${s.fallbackJpg}"
                    width="800"
                    height="597"
                    alt="${s.alt}"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </picture>
                <span class="space-card__stamp" aria-hidden="true">Selected</span>
                <div class="media-frame__fallback" aria-hidden="true">
                  ${s.icon}
                  <span>${s.label}</span>
                </div>
              </div>
              <div class="space-card__body">
                <div class="space-card__head">
                  <span class="space-card__title">${s.label}</span>
                  <span class="space-card__state" data-state-label>Select</span>
                </div>
                <p class="space-card__desc">${s.subtitle}</p>
              </div>
            </button>
          `).join('')}
        </div>

        <div class="space-status" id="spaceStatus" aria-live="polite">
          <span class="space-status__text">No space selected yet — choose Home or Workplace, or jump directly to a path below.</span>
          <a href="#estimate" class="btn-text space-status__link" id="spaceContinueLink" hidden>Continue to estimate ${icon.arrowRight}</a>
        </div>

        <!-- Integrated Scope Helper -->
        <div id="scopeHelperMount"></div>
      </div>
    </section>

    <!-- 3. Services as numbered routes -->
    <div class="sheet-stage sheet-stage--from-ground sheet-stage--z3">
      <section class="section services-section sheet-card" id="services" aria-labelledby="services-title">
      <div class="container">
        <div class="section__header section__header--split">
          <div>
            <p class="eyebrow">Care paths</p>
            <h2 class="section__title" id="services-title">Built around real scope</h2>
          </div>
          <p class="section__subtitle">
            No preset packages or guesswork. Pick the rhythm that fits your rooms and mark the stubborn spots that need extra attention.
          </p>
        </div>

        <div class="paths-list">
          ${servicePaths.map((p, idx) => `
            <article class="path-row reveal" data-path-id="${p.id}" data-path-space="${p.spaceHint}" style="transition-delay:${idx * 70}ms">
              <div class="path-row__index">
                <span class="path-row__num">${p.num}</span>
                <span class="path-row__match" hidden>Fits ${p.spaceHint}</span>
              </div>
              <div class="path-row__main">
                <h3 class="path-row__title">${p.title}</h3>
                <p class="path-row__summary">${p.summary}</p>
                <div class="hotspot-group" role="group" aria-label="Priority spots for ${p.title}">
                  <span class="hotspot-group__label">Tap stubborn spots to include:</span>
                  <div class="hotspot-list">
                    ${p.hotspots.map(spot => `
                      <button
                        type="button"
                        class="hotspot-chip"
                        data-hotspot="${spot}"
                        data-hotspot-path="${p.title}"
                        aria-pressed="false"
                      >
                        <span class="hotspot-chip__check" aria-hidden="true">${icon.checkSmall}</span>
                        <span>${spot}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              </div>
              <ul class="path-row__scope">
                ${p.scope.map(item => `<li>${icon.checkSmall}<span>${item}</span></li>`).join('')}
              </ul>
              <div class="path-row__action">
                <button
                  type="button"
                  class="btn btn--outline path-choose-btn"
                  data-service="${p.title}"
                  data-space="${p.spaceHint}"
                  data-frequency="${p.defaultFrequency}"
                >
                  <span>Choose this path</span>
                  ${icon.arrowRight}
                </button>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="hotspot-bar" id="hotspotBar" aria-live="polite" hidden>
          <span class="hotspot-bar__text" id="hotspotBarText"></span>
          <div class="hotspot-bar__actions">
            <button type="button" class="btn-text hotspot-bar__clear" id="hotspotClearBtn">Clear spots</button>
            <a href="#estimate" class="btn btn--primary hotspot-bar__cta">Take spots to estimate ${icon.arrowRight}</a>
          </div>
        </div>
      </div>
      </section>
    </div>

    <!-- 4. How it works (Charred walnut grain workbench band echoing the Hero) -->
    <div class="sheet-stage sheet-stage--from-surface sheet-stage--z4">
      <section class="section process-section sheet-card" id="how-it-works" aria-labelledby="process-title">
      <div class="process-section__backdrop" aria-hidden="true">
        <picture>
          <source media="(max-width: 720px)" type="image/webp" srcset="${woodGrainWebp800}" />
          <source type="image/webp" srcset="${woodGrainWebpFull}" />
          <img
            src="${woodGrainWebp800}"
            class="process-section__grain"
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </picture>
        <div class="process-section__vignette"></div>
      </div>
      <div class="container process-section__content">
        <div class="section__header section__header--split">
          <div>
            <p class="eyebrow eyebrow--light">Process</p>
            <h2 class="section__title section__title--light" id="process-title">How it works</h2>
          </div>
          <p class="section__subtitle section__subtitle--light">
            From your initial note to an agreed visit window, every step is straightforward and confirmed before a single cloth hits the counter.
          </p>
        </div>

        <ol class="process-track">
          ${processSteps.map((step, idx) => `
            <li class="process-step reveal" style="transition-delay:${idx * 60}ms">
              <span class="process-step__num">${step.num}</span>
              <h3 class="process-step__title">${step.title}</h3>
              <p class="process-step__desc">${step.desc}</p>
            </li>
          `).join('')}
        </ol>

        <div class="factors-bar">
          <div class="factors-bar__lead">
            <h3>What shapes an estimate</h3>
            <p>No mystery math and no fixed online prices until your actual space, stubborn corners, and schedule are reviewed.</p>
          </div>
          <dl class="factors-bar__grid">
            ${estimateFactors.map(f => `
              <div class="factor-item">
                <dt>${f.label}</dt>
                <dd>${f.detail}</dd>
              </div>
            `).join('')}
          </dl>
        </div>
      </div>
      </section>
    </div>

    <!-- 5. Operational standards: asymmetric editorial split with sunlit linen craft plate -->
    <div class="sheet-stage sheet-stage--from-char sheet-stage--z5">
      <section class="section approach-section sheet-card" id="approach" aria-labelledby="approach-title">
      <div class="container approach-split">
        <div class="approach-aside">
          <p class="eyebrow">Operational standards</p>
          <h2 class="section__title" id="approach-title">Care down to the grain</h2>
          <p class="section__subtitle approach-aside__desc">
            No invented ratings or borrowed badges. Just the disciplined habits that protect natural timber, stone counters, and quiet rooms visit after visit.
          </p>
          <figure class="approach-plate media-frame">
            <picture>
              <source
                type="image/webp"
                srcset="${craftDetailWebp560} 560w, ${craftDetailWebp896} 896w"
                sizes="(max-width: 1020px) calc(100vw - 2rem), 460px"
              />
              <img
                src="${craftDetailJpg896}"
                width="896"
                height="1200"
                alt="Hands wearing cotton gloves wiping a sunlit stone counter beside a warm golden oak window frame"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </picture>
            <div class="media-frame__fallback" aria-hidden="true">
              <span>Gentle surface care</span>
            </div>
          </figure>
        </div>

        <div class="standards-ledger">
          ${careStandards.map((item, idx) => `
            <article class="standard-item reveal" style="transition-delay:${idx * 60}ms">
              <span class="standard-item__num">${item.num}</span>
              <div class="standard-item__body">
                <h3 class="standard-item__title">${item.title}</h3>
                <p class="standard-item__desc">${item.desc}</p>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
      </section>
    </div>

    <!-- 6. Request an estimate -->
    <div class="sheet-stage sheet-stage--from-stone sheet-stage--z6">
      <section class="section estimate-section sheet-card" id="estimate" aria-labelledby="estimate-title">
      <div class="container estimate-grid">
        <div class="estimate-aside">
          <p class="eyebrow">Estimate</p>
          <h2 class="section__title" id="estimate-title">Request an estimate</h2>
          <p class="estimate-aside__desc">
            Tell us about the space (and any stubborn corners). We review scope details first so nothing catches you off guard.
          </p>

          <div class="route-summary" aria-live="polite">
            <div class="route-summary__head">Your current selection</div>
            <dl class="route-summary__list">
              <div>
                <dt>Space type</dt>
                <dd id="summarySpace">Not selected yet</dd>
              </div>
              <div>
                <dt>Care path</dt>
                <dd id="summaryService">Not selected yet</dd>
              </div>
              <div>
                <dt>Cadence</dt>
                <dd id="summaryFrequency">Not selected yet</dd>
              </div>
              <div id="summaryHotspotsRow" hidden>
                <dt>Priority spots</dt>
                <dd id="summaryHotspots">None picked</dd>
              </div>
            </dl>
          </div>

          <div class="contact-details">
            <div class="contact-details__row">
              <span class="contact-details__label">Email [DEMO]</span>
              <span class="contact-details__val">${EMAIL_DISPLAY}</span>
            </div>
            <div class="contact-details__row">
              <span class="contact-details__label">Phone [DEMO]</span>
              <span class="contact-details__val">${PHONE_DISPLAY}</span>
            </div>
            <div class="contact-details__row">
              <span class="contact-details__label">Hours [DEMO]</span>
              <span class="contact-details__val">Mon–Sat, 7am–7pm (illustrative)</span>
            </div>
            <div class="contact-details__row">
              <span class="contact-details__label">Location [DEMO]</span>
              <span class="contact-details__val">${ADDRESS_DISPLAY}</span>
            </div>
            <div class="contact-details__row">
              <span class="contact-details__label">WhatsApp</span>
              <span class="contact-details__val contact-details__val--muted">Not configured — portfolio demo</span>
            </div>
          </div>

          <p class="demo-note">
            ${icon.info}
            <span>${isLiveSupabase
              ? 'Demo inquiry mode: submissions are stored in Supabase for portfolio review. No email is sent, no booking is created, and no payment is processed.'
              : 'Portfolio demo mode: NorthStar Cleaning is a fictional concept. Contact details are illustrative, submissions stay in temporary session memory, and no real email or booking is sent.'}</span>
          </p>
        </div>

        <form class="estimate-form" id="contactForm" novalidate aria-describedby="form-instructions">
          <p id="form-instructions" class="form-instructions">
            Fields marked with <span class="req-mark">*</span> are required. Choose Email or Phone below—only your preferred contact channel is required.
          </p>
          <div id="formFeedback" class="form-feedback" role="status" aria-live="polite" tabindex="-1"></div>

          <!-- Starts with service/path choice -->
          <div class="form-group" id="fg-service">
            <label for="cf-service">Service or care path</label>
            <select id="cf-service" name="service" class="form-control">
              <option value="">Select a care path…</option>
              <option value="Recurring care">01 · Recurring care</option>
              <option value="Deep reset">02 · Deep reset</option>
              <option value="Workplace rhythm">03 · Workplace rhythm</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </div>

          <div class="form-row">
            <div class="form-group" id="fg-space">
              <label for="cf-space">Space type</label>
              <select id="cf-space" name="spaceType" class="form-control">
                <option value="">Select space…</option>
                <option value="Home">Home</option>
                <option value="Workplace">Workplace</option>
                <option value="Not sure">Not sure yet</option>
              </select>
            </div>
            <div class="form-group" id="fg-frequency">
              <label for="cf-frequency">Desired frequency</label>
              <select id="cf-frequency" name="frequency" class="form-control">
                <option value="">Select cadence…</option>
                <option value="One-time / Move-in">One-time / Move-in</option>
                <option value="Weekly">Weekly</option>
                <option value="Bi-weekly">Bi-weekly</option>
                <option value="Monthly">Monthly</option>
                <option value="Not sure yet">Not sure yet</option>
              </select>
            </div>
          </div>

          <div class="form-group" id="fg-size">
            <label for="cf-size">Approximate size or layout</label>
            <input
              type="text"
              id="cf-size"
              name="size"
              class="form-control"
              placeholder="e.g. 1,400 sq ft, 2 bed / 2 bath or 6-desk studio"
              maxlength="140"
            />
          </div>

          <div class="form-row">
            <div class="form-group" id="fg-name">
              <label for="cf-name">Full Name <span class="req-mark">*</span></label>
              <input
                type="text"
                id="cf-name"
                name="name"
                class="form-control"
                placeholder="Jane Doe"
                required
                aria-required="true"
                autocomplete="name"
                maxlength="100"
                aria-describedby="err-name"
              />
              <span class="form-group__error" id="err-name">${icon.alertCircle} <span>Please enter your name.</span></span>
            </div>

            <div class="form-group" id="fg-pref">
              <label for="cf-pref">Preferred contact</label>
              <select id="cf-pref" name="contactPreference" class="form-control">
                <option value="Email">Email</option>
                <option value="Phone">Phone</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group form-group--preferred" id="fg-email">
              <label for="cf-email">
                Email <span id="emailReqMark" class="req-mark">*</span>
                <span class="field-status-tag" id="emailChannelTag">Required</span>
              </label>
              <input
                type="email"
                id="cf-email"
                name="email"
                class="form-control"
                placeholder="jane@example.com"
                required
                aria-required="true"
                autocomplete="email"
                maxlength="120"
                aria-describedby="err-email"
              />
              <span class="form-group__error" id="err-email">${icon.alertCircle} <span>Please enter your email address.</span></span>
            </div>

            <div class="form-group" id="fg-phone">
              <label for="cf-phone">
                Phone <span id="phoneReqMark" class="req-mark" hidden>*</span>
                <span class="field-status-tag" id="phoneChannelTag">Optional</span>
              </label>
              <input
                type="tel"
                id="cf-phone"
                name="phone"
                class="form-control"
                placeholder="+1 (555) 010-0000"
                aria-required="false"
                autocomplete="tel"
                maxlength="30"
                aria-describedby="err-phone"
              />
              <span class="form-group__error" id="err-phone">${icon.alertCircle} <span>Please enter a valid phone number.</span></span>
            </div>
          </div>

          <div class="form-group" id="fg-message">
            <label for="cf-message">Important notes &amp; priorities <span class="req-mark">*</span></label>
            <p class="hotspot-message-note" id="hotspotMessageNote" hidden></p>
            <textarea
              id="cf-message"
              name="message"
              class="form-control"
              placeholder="Share delicate surfaces, pets, preferred days, or specific areas you want prioritized…"
              required
              aria-required="true"
              maxlength="1500"
              aria-describedby="err-message"
            ></textarea>
            <span class="form-group__error" id="err-message">${icon.alertCircle} <span>Please add a brief note about your space.</span></span>
          </div>

          <!-- Anti-spam honeypot -->
          <div style="display:none!important;" aria-hidden="true">
            <label for="cf-website">Website</label>
            <input type="text" id="cf-website" name="website_hp" tabindex="-1" autocomplete="off" />
          </div>

          <p class="form-privacy-notice">
            Submitted details (name, your required email or phone contact, any optional secondary contact, space selection, and notes) are stored solely to record this demonstration inquiry. No real emails or bookings are triggered. Review our <button type="button" class="link-button" id="formPrivacyLink">Privacy Policy</button>.
          </p>

          <button type="submit" class="btn btn--primary btn--block" id="submitBtn">Submit estimate request</button>
        </form>
      </div>
      </section>
    </div>
  </main>

  <div class="sheet-stage sheet-stage--from-ground sheet-stage--z7">
    <footer class="footer sheet-card">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          ${brandLogoHtml({ compact: false })}
          <p class="footer__tagline">Calm, structured residential and workplace cleaning built around clear scope.</p>
          <p class="footer__attribution">
            Portfolio concept by Rafael Douglas · <button type="button" class="footer__inline-btn" id="caseStudyLink">View Case Study</button>
          </p>
        </div>

        <div class="footer__col">
          <h4>Company</h4>
          <ul>
            <li><a href="#space-choice">Choose space</a></li>
            <li><a href="#services">Cleaning paths</a></li>
            <li><a href="#how-it-works">How it works</a></li>
            <li><a href="#approach">Our approach</a></li>
            <li><a href="#estimate">Request estimate</a></li>
          </ul>
        </div>

        <div class="footer__col">
          <h4>Contact [DEMO]</h4>
          <ul>
            <li><span class="footer__demo-contact">${EMAIL_DISPLAY} (illustrative)</span></li>
            <li><span class="footer__demo-contact">${PHONE_DISPLAY} (illustrative)</span></li>
            <li><span class="footer__demo-contact">${ADDRESS_DISPLAY}</span></li>
            <li><span class="footer__demo-contact">WhatsApp: Not configured</span></li>
          </ul>
        </div>

        <div class="footer__col">
          <h4>Privacy &amp; Legal</h4>
          <ul>
            <li><button type="button" class="footer__case-link" id="privacyLink">Privacy Policy</button></li>
            <li><button type="button" class="footer__case-link" id="termsLink">Terms of Service</button></li>
            <li><button type="button" class="footer__case-link" id="caseStudyLink2">Case Study Notes</button></li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} NorthStar Cleaning — Fictional portfolio concept by Rafael Douglas.</span>
        <span class="footer__demo-text">Portfolio Demo · No Real Bookings or Emails</span>
      </div>
    </div>
    </footer>
  </div>

  <!-- Mobile sticky CTA (appears only past hero, hides at estimate form) -->
  <div class="mobile-sticky-cta" id="mobileStickyCta" aria-hidden="true">
    <a href="#estimate" class="btn btn--primary btn--block mobile-sticky-cta__btn" tabindex="-1" id="mobileStickyLink">
      Request an estimate
    </a>
  </div>

  <!-- Confirmation toast -->
  <div class="toast" id="successToast" role="status" aria-live="polite" aria-atomic="true">
    <div class="toast__icon">${icon.checkCircle}</div>
    <div class="toast__body">
      <div class="toast__title">Request received and stored.</div>
      <div class="toast__msg" id="toastMsg">Stored ${isLiveSupabase ? 'in the demo database' : 'locally for this session'}. No email was sent and no booking was created.</div>
    </div>
    <button type="button" class="toast__close" id="toastClose" aria-label="Dismiss notification">${icon.x}</button>
  </div>

  <!-- Case study modal -->
  <div class="modal-backdrop" id="caseStudyModal" role="dialog" aria-modal="true" aria-labelledby="cs-title" aria-hidden="true">
    <div class="modal">
      <div class="modal__header">
        <div>
          <div class="modal__eyebrow">Portfolio Case Study</div>
          <h2 id="cs-title">NorthStar Cleaning — Redesign Notes</h2>
        </div>
        <button type="button" class="modal__close" id="modalClose" aria-label="Close case study">${icon.x}</button>
      </div>
      <div class="modal__body">
        <h3>Concept: Finding North</h3>
        <p>NorthStar Cleaning was redesigned as a calm, orientation-driven service experience. Instead of generic promise cards, invented star ratings, and fictional fixed pricing tiers, the page guides visitors through four quiet steps: space type, care path, process, and tailored estimate.</p>

        <h3>Key Architectural Decisions</h3>
        <ul>
          <li><strong>No unverified proof:</strong> Removed placeholder review quotes, numeric stats, and unsubstantiated trust badges in favor of transparent operational standards.</li>
          <li><strong>Estimate factors over fake tiers:</strong> Replaced fixed dollar cards with space-based context and clear factors that shape a real quote.</li>
          <li><strong>Single conversion path:</strong> Integrated the guided Scope Helper inline inside the space-choice section using WAI-ARIA radiogroup semantics.</li>
          <li><strong>Honest form states:</strong> Dynamic Email/Phone contact rules, a 15-second <code>AbortController</code> timeout, and clear separation between receiving/storing an inquiry and sending email.</li>
        </ul>

        <h3>Technologies Preserved</h3>
        <div class="modal__meta-list">
          <span>Vite 5</span> · <span>Vanilla JS (ES Modules)</span> · <span>Custom CSS</span> · <span>Supabase (optional storage)</span>
        </div>
      </div>
      <div class="modal__footer">
        <button type="button" class="btn btn--primary" id="modalCloseBtn">Close Case Study</button>
      </div>
    </div>
  </div>

  <!-- Privacy Policy modal -->
  <div class="modal-backdrop" id="privacyModal" role="dialog" aria-modal="true" aria-labelledby="privacy-title" aria-hidden="true">
    <div class="modal">
      <div class="modal__header">
        <div>
          <div class="modal__eyebrow">Legal</div>
          <h2 id="privacy-title">Privacy Policy</h2>
        </div>
        <button type="button" class="modal__close" id="privacyClose" aria-label="Close privacy policy">${icon.x}</button>
      </div>
      <div class="modal__body">
        <p class="modal__updated">Last updated: December 2026</p>
        <p class="demo-note" style="margin-bottom:1rem;">${icon.info} <span>This is a demonstration privacy policy for a fictional portfolio website. It is not legal advice.</span></p>

        <h3>Overview</h3>
        <p>NorthStar Cleaning is a fictional business concept created solely for portfolio demonstration. This policy explains how information submitted through the estimate request form is handled.</p>

        <h3>Data We Collect</h3>
        <ul>
          <li><strong>Name</strong> — to address your inquiry.</li>
          <li><strong>Email or Phone</strong> — depending on your selected preferred contact channel (the secondary channel is optional).</li>
          <li><strong>Space, Care Path, Cadence &amp; Size</strong> — to frame the estimate scope.</li>
          <li><strong>Notes</strong> — any priorities or access details entered in the message box.</li>
        </ul>
        <p>This site does not use advertising cookies, analytics trackers, or third-party ad scripts.</p>

        <h3>Storage</h3>
        <p>When Supabase environment variables are configured, submissions are transmitted over HTTPS and stored in the <code>contact_submissions</code> table with row-level insert-only access for public visitors. When unconfigured, submissions stay only in temporary in-memory session storage. No email notifications are sent.</p>
      </div>
      <div class="modal__footer">
        <button type="button" class="btn btn--primary" id="privacyCloseBtn">Close</button>
      </div>
    </div>
  </div>

  <!-- Terms of Service modal -->
  <div class="modal-backdrop" id="termsModal" role="dialog" aria-modal="true" aria-labelledby="terms-title" aria-hidden="true">
    <div class="modal">
      <div class="modal__header">
        <div>
          <div class="modal__eyebrow">Legal</div>
          <h2 id="terms-title">Terms of Service</h2>
        </div>
        <button type="button" class="modal__close" id="termsClose" aria-label="Close terms of service">${icon.x}</button>
      </div>
      <div class="modal__body">
        <p class="modal__updated">Last updated: December 2026</p>
        <p class="demo-note" style="margin-bottom:1rem;">${icon.info} <span>This is a demonstration terms of service for a fictional portfolio website.</span></p>

        <h3>Nature of This Website</h3>
        <p>NorthStar Cleaning is an illustrative portfolio concept. The contact details, cleaning paths, and operational descriptions do not constitute an active commercial offer.</p>

        <h3>No Real Bookings or Payments</h3>
        <p>Submitting the estimate form records a demonstration inquiry only. No real cleaning visit is booked, no automated email is dispatched, and no payments are processed.</p>
      </div>
      <div class="modal__footer">
        <button type="button" class="btn btn--primary" id="termsCloseBtn">Close</button>
      </div>
    </div>
  </div>
`

/* ----- Image fallback resilience ----- */
document.querySelectorAll('.media-frame img').forEach(img => {
  img.addEventListener('error', () => {
    const frame = img.closest('.media-frame')
    if (frame) frame.classList.add('media-frame--fallback')
  })
})

/* ----- Navbar scroll + mobile drawer ----- */
const navbar = document.getElementById('navbar')
const navToggle = document.getElementById('navToggle')
const navToggleLabel = navToggle?.querySelector('.nav-toggle__label')
const mobileDrawer = document.getElementById('mobileDrawer')
const drawerLinks = mobileDrawer ? Array.from(mobileDrawer.querySelectorAll('a')) : []

const navSectionThemes = [
  { el: document.querySelector('#home'), theme: 'hero', navId: null },
  { el: document.querySelector('#space-choice'), theme: 'linen', navId: null },
  { el: document.querySelector('#services'), theme: 'ivory', navId: '#services' },
  { el: document.querySelector('#how-it-works'), theme: 'char', navId: '#how-it-works' },
  { el: document.querySelector('#approach'), theme: 'stone', navId: '#approach' },
  { el: document.querySelector('#estimate'), theme: 'linen', navId: null },
  { el: document.querySelector('.footer'), theme: 'char', navId: null },
].filter(item => item.el)

const desktopNavLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'))
let navThemeRaf = 0
let cachedNavHeight = navbar ? navbar.offsetHeight || 56 : 56

function updateCachedNavHeight() {
  if (!navbar) return
  cachedNavHeight = Math.ceil(navbar.getBoundingClientRect().height || navbar.offsetHeight || 56)
}

if (navbar && 'ResizeObserver' in window) {
  const navResizeObserver = new ResizeObserver(updateCachedNavHeight)
  navResizeObserver.observe(navbar)
}

function syncChameleonNavbar() {
  navThemeRaf = 0
  const scrolled = window.scrollY > 40
  navbar.classList.toggle('navbar--scrolled', scrolled)

  // Switch theme right as the incoming section meets the bottom edge of the fixed navbar.
  const probeY = Math.max(48, cachedNavHeight + 2)
  let active = navSectionThemes[0]

  for (let i = navSectionThemes.length - 1; i >= 0; i--) {
    const item = navSectionThemes[i]
    // Sticky #home stays at top: 0, so only select it when #space-choice has not reached the probe line.
    if (item.theme === 'hero') {
      continue
    }
    const measureEl = item.el.parentElement?.classList.contains('sheet-stage')
      ? item.el.parentElement
      : item.el
    const rect = measureEl.getBoundingClientRect()
    if (rect.top <= probeY) {
      active = item
      break
    }
  }

  const nextTheme = active?.theme || (scrolled ? 'linen' : 'hero')
  if (navbar.dataset.navTheme !== nextTheme) {
    navbar.dataset.navTheme = nextTheme
  }

  const activeHref = active?.navId || null
  desktopNavLinks.forEach(link => {
    const isCurrent = Boolean(activeHref && link.getAttribute('href') === activeHref)
    link.classList.toggle('nav-link--active', isCurrent)
    if (isCurrent) {
      link.setAttribute('aria-current', 'true')
    } else {
      link.removeAttribute('aria-current')
    }
  })
  drawerLinks.forEach(link => {
    const isCurrent = Boolean(activeHref && link.getAttribute('href') === activeHref)
    if (isCurrent) {
      link.setAttribute('aria-current', 'true')
    } else {
      link.removeAttribute('aria-current')
    }
  })
}

function scheduleChameleonNavbar() {
  if (!navThemeRaf) {
    navThemeRaf = window.requestAnimationFrame(syncChameleonNavbar)
  }
}

window.addEventListener('scroll', scheduleChameleonNavbar, { passive: true })
window.addEventListener('resize', () => {
  updateCachedNavHeight()
  scheduleChameleonNavbar()
}, { passive: true })
window.addEventListener('load', () => {
  updateCachedNavHeight()
  syncChameleonNavbar()
})
window.addEventListener('pageshow', () => {
  updateCachedNavHeight()
  syncChameleonNavbar()
})
updateCachedNavHeight()
syncChameleonNavbar()

let assistantCtrl = null
let scopeHelperCtrl = null
let syncMobileSticky = () => {}

function setBackgroundInert(active, { includeHeader = true } = {}) {
  const footerStage = document.querySelector('.footer')?.closest('.sheet-stage') || document.querySelector('.footer')
  const targets = [
    includeHeader ? navbar : null,
    document.querySelector('main'),
    footerStage,
    document.getElementById('mobileStickyCta'),
    document.querySelector('.assistant-root'),
  ].filter(Boolean)

  targets.forEach(el => {
    if (active) {
      el.setAttribute('inert', '')
      el.inert = true
    } else {
      el.removeAttribute('inert')
      el.inert = false
    }
  })
}

function isMobileNavOpen() {
  return Boolean(mobileDrawer?.classList.contains('mobile-drawer--open'))
}

function setDrawerFocusable(open) {
  drawerLinks.forEach(link => {
    link.tabIndex = open ? 0 : -1
  })
}

function closeMobileNav({ restoreFocus = false } = {}) {
  if (!mobileDrawer) return
  navToggle.classList.remove('nav-toggle--open')
  mobileDrawer.classList.remove('mobile-drawer--open')
  mobileDrawer.setAttribute('aria-hidden', 'true')
  navbar.classList.remove('navbar--menu-open')
  navToggle.setAttribute('aria-expanded', 'false')
  navToggle.setAttribute('aria-label', 'Open navigation menu')
  if (navToggleLabel) navToggleLabel.textContent = 'Menu'
  setDrawerFocusable(false)
  setBackgroundInert(false)
  syncMobileSticky()
  if (restoreFocus) navToggle.focus()
}

function openMobileNav() {
  if (!mobileDrawer) return
  mobileDrawer.classList.add('mobile-drawer--open')
  mobileDrawer.setAttribute('aria-hidden', 'false')
  navbar.classList.add('navbar--menu-open')
  navToggle.classList.add('nav-toggle--open')
  navToggle.setAttribute('aria-expanded', 'true')
  navToggle.setAttribute('aria-label', 'Close navigation menu')
  if (navToggleLabel) navToggleLabel.textContent = 'Close'
  setDrawerFocusable(true)
  if (assistantCtrl?.isOpen()) {
    assistantCtrl.close({ restoreFocus: false })
  }
  setBackgroundInert(true, { includeHeader: false })
  syncMobileSticky()
  if (drawerLinks[0]) {
    window.requestAnimationFrame(() => drawerLinks[0].focus())
  }
}

navToggle.addEventListener('click', () => {
  if (isMobileNavOpen()) {
    closeMobileNav()
  } else {
    openMobileNav()
  }
})

drawerLinks.forEach(link => {
  link.addEventListener('click', () => closeMobileNav())
})

window.addEventListener('resize', () => {
  if (window.innerWidth > 720 && isMobileNavOpen()) {
    closeMobileNav()
  }
}, { passive: true })

document.addEventListener('keydown', (e) => {
  if (!isMobileNavOpen()) return
  if (e.key === 'Escape') {
    closeMobileNav({ restoreFocus: true })
    return
  }
  if (e.key === 'Tab') {
    const cycle = [navToggle, ...drawerLinks]
    const first = cycle[0]
    const last = cycle[cycle.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
})

/* ----- Smooth scroll respecting reduced motion ----- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href')
    if (!href || href === '#') {
      e.preventDefault()
      return
    }
    const target = document.querySelector(href)
    if (target) {
      e.preventDefault()
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }
  })
})

/* ----- Interactive Hero wipe + GSAP choreography ----- */
initHeroLiquidReveal({
  dirtyLandscapeSrc: heroDeskDirtyWebp,
  dirtyLandscapeFallback: heroDeskDirtyJpg,
  dirtyPortraitSrc: heroMobDirtyWebp,
  dirtyPortraitFallback: heroMobDirtyJpg,
})
initChoreography()

/* ----- Modals (Case Study, Privacy, Terms) ----- */
function setupModal(modalEl, closeBtn, closeBtn2, openTriggers) {
  let lastFocus = null
  function open(e) {
    if (e) e.preventDefault()
    if (isMobileNavOpen()) closeMobileNav()
    if (assistantCtrl?.isOpen()) assistantCtrl.close({ restoreFocus: false })
    lastFocus = document.activeElement
    modalEl.classList.add('modal-backdrop--open')
    modalEl.setAttribute('aria-hidden', 'false')
    setBackgroundInert(true, { includeHeader: true })
    syncMobileSticky()
    const first = modalEl.querySelector('button, [href], input, select, textarea')
    if (first) first.focus()
  }
  function close() {
    modalEl.classList.remove('modal-backdrop--open')
    modalEl.setAttribute('aria-hidden', 'true')
    setBackgroundInert(false)
    syncMobileSticky()
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus()
  }
  openTriggers.forEach(trigger => {
    if (trigger) trigger.addEventListener('click', open)
  })
  if (closeBtn) closeBtn.addEventListener('click', close)
  if (closeBtn2) closeBtn2.addEventListener('click', close)
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) close()
  })
  modalEl._closeFn = close
}

const caseStudyModal = document.getElementById('caseStudyModal')
const privacyModal = document.getElementById('privacyModal')
const termsModal = document.getElementById('termsModal')

setupModal(
  caseStudyModal,
  document.getElementById('modalClose'),
  document.getElementById('modalCloseBtn'),
  [document.getElementById('caseStudyLink'), document.getElementById('caseStudyLink2')]
)
setupModal(
  privacyModal,
  document.getElementById('privacyClose'),
  document.getElementById('privacyCloseBtn'),
  [document.getElementById('privacyLink'), document.getElementById('formPrivacyLink')]
)
setupModal(
  termsModal,
  document.getElementById('termsClose'),
  document.getElementById('termsCloseBtn'),
  [document.getElementById('termsLink')]
)

const allModals = [caseStudyModal, privacyModal, termsModal]

document.addEventListener('keydown', (e) => {
  const openModalEl = allModals.find(m => m.classList.contains('modal-backdrop--open'))
  if (!openModalEl) return

  if (e.key === 'Escape') {
    openModalEl._closeFn()
    return
  }

  if (e.key === 'Tab') {
    const focusables = openModalEl.querySelectorAll('button, [href], input, select, textarea')
    const visible = Array.from(focusables).filter(el => el.offsetParent !== null)
    if (visible.length === 0) return
    const first = visible[0]
    const last = visible[visible.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
})

/* ----- Orientation State: Space Choice + Path Selection + Form Sync ----- */
const form = document.getElementById('contactForm')
const serviceSelect = document.getElementById('cf-service')
const spaceSelect = document.getElementById('cf-space')
const frequencySelect = document.getElementById('cf-frequency')
const prefSelect = document.getElementById('cf-pref')

const emailReqMark = document.getElementById('emailReqMark')
const phoneReqMark = document.getElementById('phoneReqMark')
const emailChannelTag = document.getElementById('emailChannelTag')
const phoneChannelTag = document.getElementById('phoneChannelTag')
const emailGroup = document.getElementById('fg-email')
const phoneGroup = document.getElementById('fg-phone')

const summarySpace = document.getElementById('summarySpace')
const summaryService = document.getElementById('summaryService')
const summaryFrequency = document.getElementById('summaryFrequency')
const summaryHotspotsRow = document.getElementById('summaryHotspotsRow')
const summaryHotspots = document.getElementById('summaryHotspots')
const hotspotBar = document.getElementById('hotspotBar')
const hotspotBarText = document.getElementById('hotspotBarText')
const hotspotClearBtn = document.getElementById('hotspotClearBtn')
const spaceStatus = document.getElementById('spaceStatus')
const spaceContinueLink = document.getElementById('spaceContinueLink')

const selectedHotspots = new Set()
let highlightTimer = null

function syncHotspotsUI() {
  const list = Array.from(selectedHotspots)
  document.querySelectorAll('.hotspot-chip').forEach((btn) => {
    const active = selectedHotspots.has(btn.dataset.hotspot)
    btn.classList.toggle('hotspot-chip--active', active)
    btn.setAttribute('aria-pressed', String(active))
  })

  if (summaryHotspotsRow && summaryHotspots) {
    summaryHotspotsRow.hidden = list.length === 0
    summaryHotspots.textContent = list.length ? list.join(', ') : 'None picked'
  }

  if (hotspotBar && hotspotBarText) {
    if (list.length === 0) {
      hotspotBar.hidden = true
    } else {
      hotspotBar.hidden = false
      const noun = list.length === 1 ? 'stubborn spot' : 'stubborn spots'
      hotspotBarText.textContent = list.length >= 4
        ? `Respect — ${list.length} ${noun} added to your estimate notes.`
        : `Nice picks — ${list.length} ${noun} ready for your estimate notes.`
    }
  }

  const messageHint = document.getElementById('hotspotMessageNote')
  if (messageHint) {
    if (list.length === 0) {
      messageHint.hidden = true
    } else {
      messageHint.hidden = false
      messageHint.textContent = `Travelling with your request: ${list.join(', ')}.`
    }
  }
}

document.querySelectorAll('.hotspot-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    const spot = btn.dataset.hotspot
    if (!spot) return
    if (selectedHotspots.has(spot)) {
      selectedHotspots.delete(spot)
    } else {
      selectedHotspots.add(spot)
      const parentPath = btn.dataset.hotspotPath
      if (!serviceSelect.value && parentPath) {
        const pathObj = servicePaths.find(p => p.title === parentPath)
        if (pathObj) {
          setFormSelection({
            service: pathObj.title,
            space: spaceSelect.value || pathObj.spaceHint,
            frequency: frequencySelect.value || pathObj.defaultFrequency,
          })
        }
      }
    }
    popElement(btn)
    syncHotspotsUI()
  })
})

if (hotspotClearBtn) {
  hotspotClearBtn.addEventListener('click', () => {
    selectedHotspots.clear()
    syncHotspotsUI()
  })
}

function updateSummary() {
  summarySpace.textContent = spaceSelect.value || 'Not selected yet'
  summaryService.textContent = serviceSelect.value || 'Not selected yet'
  summaryFrequency.textContent = frequencySelect.value || 'Not selected yet'

  document.querySelectorAll('.space-card').forEach(card => {
    const isSelected = card.dataset.space === spaceSelect.value
    card.setAttribute('aria-pressed', String(isSelected))
    card.classList.toggle('space-card--selected', isSelected)
    const stateLabel = card.querySelector('[data-state-label]')
    if (stateLabel) stateLabel.textContent = isSelected ? 'Selected' : 'Select'
  })

  const statusTextEl = spaceStatus?.querySelector('.space-status__text')
  if (statusTextEl) {
    const selectedSpaceObj = spaces.find(s => s.id === spaceSelect.value)
    if (selectedSpaceObj) {
      const activePath = serviceSelect.value || selectedSpaceObj.recommendedPath
      statusTextEl.textContent = `Selected: ${selectedSpaceObj.label}. Care path (${activePath}) and estimate summary updated below.`
      if (spaceContinueLink) spaceContinueLink.hidden = false
    } else if (spaceSelect.value === 'Not sure') {
      statusTextEl.textContent = 'Space marked "Not sure yet" — describe your layout in the estimate request below.'
      if (spaceContinueLink) spaceContinueLink.hidden = false
    } else {
      statusTextEl.textContent = 'No space selected yet — choose Home or Workplace, or jump directly to a path below.'
      if (spaceContinueLink) spaceContinueLink.hidden = true
    }
  }

  document.querySelectorAll('.path-row').forEach(row => {
    const fitsSpace = Boolean(spaceSelect.value) && row.dataset.pathSpace === spaceSelect.value
    const matchTag = row.querySelector('.path-row__match')
    row.classList.toggle('path-row--recommended', fitsSpace)
    if (matchTag) matchTag.hidden = !fitsSpace

    const btn = row.querySelector('.path-choose-btn')
    const isChosen = btn && btn.dataset.service === serviceSelect.value
    row.classList.toggle('path-row--chosen', Boolean(isChosen))
    if (btn) {
      btn.querySelector('span').textContent = isChosen ? 'Selected path' : 'Choose this path'
    }
  })
}

function setFormSelection({ space, service, frequency, sizeHint, scroll = false, focusForm = false } = {}) {
  const highlighted = []
  const sizeField = document.getElementById('cf-size')

  if (space && Array.from(spaceSelect.options).some(o => o.value === space)) {
    spaceSelect.value = space
    highlighted.push(spaceSelect)
  }
  if (service && Array.from(serviceSelect.options).some(o => o.value === service)) {
    serviceSelect.value = service
    highlighted.push(serviceSelect)
  }
  if (frequency && Array.from(frequencySelect.options).some(o => o.value === frequency)) {
    frequencySelect.value = frequency
    highlighted.push(frequencySelect)
  }
  if (sizeHint && sizeField && (!sizeField.value.trim() || sizeField.dataset.autofilled === 'true')) {
    sizeField.value = sizeHint
    sizeField.dataset.autofilled = 'true'
    highlighted.push(sizeField)
  }

  if (scopeHelperCtrl && space !== undefined) {
    scopeHelperCtrl.syncSpace(space)
  }

  updateSummary()

  if (highlighted.length) {
    highlighted.forEach(el => el.classList.add('form-control--highlight'))
    if (highlightTimer) clearTimeout(highlightTimer)
    highlightTimer = setTimeout(() => {
      highlighted.forEach(el => el.classList.remove('form-control--highlight'))
    }, 1600)
  }

  if (scroll) {
    const estimateSection = document.getElementById('estimate')
    if (estimateSection) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      estimateSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }

  if (focusForm) {
    const target = (sizeField && !sizeField.value.trim()) ? sizeField : document.getElementById('cf-name')
    if (target) target.focus({ preventScroll: true })
  }
}

document.querySelectorAll('.space-card').forEach(card => {
  card.addEventListener('click', () => {
    const selectedId = card.dataset.space
    const spaceObj = spaces.find(s => s.id === selectedId)
    if (!spaceObj) return

    const alreadySelected = spaceSelect.value === selectedId
    if (alreadySelected) {
      spaceSelect.value = ''
      if (scopeHelperCtrl) scopeHelperCtrl.syncSpace(null)
      updateSummary()
      return
    }

    const otherSpaceExclusivePath = selectedId === 'Home' ? 'Workplace rhythm' : 'Recurring care'
    const shouldUpdateService = !serviceSelect.value || serviceSelect.value === otherSpaceExclusivePath
    const nextService = shouldUpdateService ? spaceObj.recommendedPath : serviceSelect.value

    const otherDefaultFreq = selectedId === 'Home' ? 'Weekly' : 'Bi-weekly'
    const shouldUpdateFrequency = !frequencySelect.value || (shouldUpdateService && frequencySelect.value === otherDefaultFreq)
    const nextFrequency = shouldUpdateFrequency ? spaceObj.defaultFrequency : frequencySelect.value

    setFormSelection({
      space: spaceObj.id,
      service: nextService,
      frequency: nextFrequency,
    })
    popElement(card)
  })
})

document.querySelectorAll('.path-choose-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const chosenService = btn.dataset.service
    const defaultSpace = btn.dataset.space
    const defaultFreq = btn.dataset.frequency

    let nextSpace = spaceSelect.value || defaultSpace
    if (chosenService === 'Workplace rhythm') {
      nextSpace = 'Workplace'
    } else if (chosenService === 'Recurring care') {
      nextSpace = 'Home'
    }

    const nextFrequency = !frequencySelect.value || chosenService === 'Deep reset'
      ? defaultFreq
      : frequencySelect.value

    setFormSelection({
      service: chosenService,
      space: nextSpace,
      frequency: nextFrequency,
      scroll: true,
      focusForm: true,
    })
  })
})

;[serviceSelect, spaceSelect, frequencySelect].forEach(sel => {
  sel.addEventListener('change', () => {
    if (sel === spaceSelect && scopeHelperCtrl) {
      scopeHelperCtrl.syncSpace(spaceSelect.value)
    }
    updateSummary()
  })
})

scopeHelperCtrl = initScopeHelper({
  mountTarget: document.getElementById('scopeHelperMount'),
  paths: servicePaths,
  icon,
  onApplyPath: ({ space, service, frequency }) => {
    setFormSelection({
      space,
      service,
      frequency,
      scroll: true,
      focusForm: true,
    })
  },
})

assistantCtrl = initAssistant({
  mountTarget: document.querySelector('#app'),
  servicePaths,
  estimateFactors,
  careStandards,
  brandMarkHtml: brandSymbolSvg({ decorative: true }),
  icon,
  onToggle: (isOpen) => {
    if (isOpen && isMobileNavOpen()) {
      closeMobileNav()
    }
    syncMobileSticky()
  },
  onSelectService: (handoff = {}) => {
    setFormSelection({
      ...handoff,
      scroll: true,
      focusForm: true,
    })
  },
})

updateSummary()

/* ----- Contact form validation + dynamic channel + AbortController timeout ----- */
const feedback = document.getElementById('formFeedback')
const submitBtn = document.getElementById('submitBtn')
const toast = document.getElementById('successToast')
const toastClose = document.getElementById('toastClose')

const nameField = form.name
const phoneField = form.phone
const emailField = form.email
const messageField = form.message

let isSubmitting = false

function clearFieldError(groupId, field) {
  const group = document.getElementById(groupId)
  if (group) group.classList.remove('form-group--error')
  if (field) {
    field.classList.remove('form-control--error')
    field.removeAttribute('aria-invalid')
  }
}

function clearFieldErrors() {
  form.querySelectorAll('.form-group--error').forEach(el => el.classList.remove('form-group--error'))
  form.querySelectorAll('.form-control--error').forEach(el => {
    el.classList.remove('form-control--error')
    el.removeAttribute('aria-invalid')
  })
}

function setFieldError(groupId, field, errId, errText) {
  const group = document.getElementById(groupId)
  if (group) group.classList.add('form-group--error')
  if (field) {
    field.classList.add('form-control--error')
    field.setAttribute('aria-invalid', 'true')
  }
  if (errId && errText) {
    const errSpan = document.querySelector(`#${errId} span`)
    if (errSpan) errSpan.textContent = errText
  }
}

function syncContactPreferenceUI() {
  const preferPhone = prefSelect.value === 'Phone'

  emailReqMark.hidden = preferPhone
  emailField.required = !preferPhone
  emailField.setAttribute('aria-required', String(!preferPhone))
  emailChannelTag.textContent = preferPhone ? 'Optional' : 'Required'
  emailGroup.classList.toggle('form-group--preferred', !preferPhone)

  phoneReqMark.hidden = !preferPhone
  phoneField.required = preferPhone
  phoneField.setAttribute('aria-required', String(preferPhone))
  phoneChannelTag.textContent = preferPhone ? 'Required' : 'Optional'
  phoneGroup.classList.toggle('form-group--preferred', preferPhone)

  if (preferPhone && !emailField.value.trim()) {
    clearFieldError('fg-email', emailField)
  }
  if (!preferPhone && !phoneField.value.trim()) {
    clearFieldError('fg-phone', phoneField)
  }
}

prefSelect.addEventListener('change', syncContactPreferenceUI)
syncContactPreferenceUI()

const sizeFieldEl = document.getElementById('cf-size')
if (sizeFieldEl) {
  sizeFieldEl.addEventListener('input', () => {
    delete sizeFieldEl.dataset.autofilled
  })
}

function clearFieldErrorOnInput(field, groupId) {
  field.addEventListener('input', () => {
    clearFieldError(groupId, field)
    if (feedback.classList.contains('form-feedback--error')) {
      feedback.className = 'form-feedback'
      feedback.textContent = ''
      feedback.setAttribute('role', 'status')
    }
  })
}

clearFieldErrorOnInput(nameField, 'fg-name')
clearFieldErrorOnInput(phoneField, 'fg-phone')
clearFieldErrorOnInput(emailField, 'fg-email')
clearFieldErrorOnInput(messageField, 'fg-message')

let toastTimer = null

function showToast(name) {
  const title = toast.querySelector('.toast__title')
  title.textContent = `Request received and stored${name ? ', ' + name : ''}.`
  toast.classList.add('toast--visible')
}

function hideToast() {
  toast.classList.remove('toast--visible')
}

toastClose.addEventListener('click', hideToast)

function showToastWithTimer(name) {
  showToast(name)
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(hideToast, 6500)
}

async function insertWithTimeout(payload, timeoutMs = SUBMISSION_TIMEOUT_MS) {
  const controller = new AbortController()
  let timeoutId = null

  const abortPromise = new Promise((_, reject) => {
    const onAbort = () => {
      const timeoutError = new Error('The submission timed out before storage could be confirmed.')
      timeoutError.name = 'AbortError'
      reject(timeoutError)
    }

    if (controller.signal.aborted) {
      onAbort()
      return
    }

    controller.signal.addEventListener('abort', onAbort, { once: true })
    timeoutId = setTimeout(() => {
      controller.abort()
    }, timeoutMs)
  })

  try {
    const client = await Promise.race([getSupabaseClient(), abortPromise])
    let query = client.from('contact_submissions').insert(payload)
    if (query && typeof query.abortSignal === 'function') {
      query = query.abortSignal(controller.signal)
    }

    const result = await Promise.race([Promise.resolve(query), abortPromise])
    if (!result || result.error) {
      throw new Error(result?.error?.message || 'Storage confirmation failed.')
    }
    return result
  } finally {
    if (timeoutId !== null) clearTimeout(timeoutId)
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  if (isSubmitting) return

  clearFieldErrors()
  feedback.className = 'form-feedback'
  feedback.textContent = ''

  if (form.website_hp && form.website_hp.value) {
    // Silent discard: never emit a false confirmation claiming the request was stored.
    form.reset()
    selectedHotspots.clear()
    syncHotspotsUI()
    prefSelect.value = 'Email'
    syncContactPreferenceUI()
    if (scopeHelperCtrl) scopeHelperCtrl.syncSpace(null)
    updateSummary()
    return
  }

  const rawName = nameField.value.trim()
  const rawEmail = emailField.value.trim()
  const rawPhone = phoneField.value.trim()
  const rawMessage = messageField.value.trim()
  const rawSize = form.size.value.trim()
  const pref = prefSelect.value
  const selectedService = serviceSelect.value
  const selectedSpace = spaceSelect.value
  const selectedFrequency = frequencySelect.value

  let hasError = false

  if (!rawName) {
    setFieldError('fg-name', nameField, 'err-name', 'Please enter your name.')
    hasError = true
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (pref === 'Email' && !rawEmail) {
    setFieldError('fg-email', emailField, 'err-email', 'Please enter your email address.')
    hasError = true
  } else if (rawEmail && !emailPattern.test(rawEmail)) {
    setFieldError('fg-email', emailField, 'err-email', 'Please enter a valid email address.')
    hasError = true
  }

  const digitsOnly = rawPhone.replace(/\D/g, '')
  const phonePatternOk = /^[0-9+()\s.-]+$/.test(rawPhone) && digitsOnly.length >= 7 && digitsOnly.length <= 15
  if (pref === 'Phone' && !rawPhone) {
    setFieldError('fg-phone', phoneField, 'err-phone', 'Please enter your phone number.')
    hasError = true
  } else if (rawPhone && !phonePatternOk) {
    setFieldError('fg-phone', phoneField, 'err-phone', 'Please enter a valid phone number.')
    hasError = true
  }

  if (!rawMessage) {
    setFieldError('fg-message', messageField, 'err-message', 'Please add a brief note about your space.')
    hasError = true
  }

  if (hasError) {
    feedback.setAttribute('role', 'alert')
    feedback.classList.add('form-feedback--error')
    feedback.textContent = 'Please check the highlighted fields below.'
    const firstError = form.querySelector('.form-group--error .form-control')
    if (firstError) firstError.focus()
    return
  }

  isSubmitting = true
  submitBtn.disabled = true
  submitBtn.textContent = 'Recording request…'
  form.setAttribute('aria-busy', 'true')

  const contextParts = []
  if (selectedSpace) contextParts.push(`Space: ${selectedSpace}`)
  if (selectedFrequency) contextParts.push(`Cadence: ${selectedFrequency}`)
  if (rawSize) contextParts.push(`Size: ${rawSize}`)
  if (selectedHotspots.size > 0) contextParts.push(`Priority spots: ${Array.from(selectedHotspots).join(', ')}`)
  contextParts.push(`Preferred contact: ${pref}`)

  const payload = {
    name: rawName,
    email: rawEmail || '',
    phone: rawPhone || null,
    service: [selectedService, selectedSpace, selectedFrequency].filter(Boolean).join(' · ') || null,
    message: `${contextParts.join(' | ')}\n\n${rawMessage}`,
  }

  try {
    await insertWithTimeout(payload, SUBMISSION_TIMEOUT_MS)

    form.reset()
    selectedHotspots.clear()
    syncHotspotsUI()
    if (sizeFieldEl) delete sizeFieldEl.dataset.autofilled
    prefSelect.value = 'Email'
    syncContactPreferenceUI()
    if (scopeHelperCtrl) scopeHelperCtrl.syncSpace(null)
    updateSummary()

    feedback.setAttribute('role', 'status')
    feedback.classList.add('form-feedback--success')
    feedback.textContent = isLiveSupabase
      ? 'Request received and stored in demo storage. No email was sent and no booking was created.'
      : 'Request received and stored locally in memory for this session. No email was sent and no booking was created.'
    feedback.focus()

    showToastWithTimer(rawName.split(' ')[0])
  } catch (err) {
    const isTimeout = err?.name === 'AbortError' || err?.name === 'TimeoutError'
    feedback.setAttribute('role', 'alert')
    feedback.classList.add('form-feedback--error')
    feedback.textContent = isTimeout
      ? 'The request timed out after 15 seconds before storage could be confirmed. Your details remain in the form—please try again.'
      : 'Unable to confirm storage of your request right now. Your details remain in the form—please try again.'
    feedback.focus()
  } finally {
    isSubmitting = false
    submitBtn.disabled = false
    submitBtn.textContent = 'Submit estimate request'
    form.removeAttribute('aria-busy')
  }
})

/* ----- Mobile Sticky CTA: visible only past hero and hidden at estimate, footer, modals, nav, or advisor ----- */
const mobileStickyCta = document.getElementById('mobileStickyCta')
const mobileStickyLink = document.getElementById('mobileStickyLink')
const heroEl = document.getElementById('home')
const estimateEl = document.getElementById('estimate')
const footerEl = document.querySelector('.footer')

let pastHero = false
let nearEstimate = false
let nearFooter = false
let formInputFocused = false

syncMobileSticky = function () {
  if (!mobileStickyCta || !mobileStickyLink) return
  const anyModalOpen = allModals.some(m => m.classList.contains('modal-backdrop--open'))
  const navOpen = isMobileNavOpen()
  const advisorOpen = Boolean(assistantCtrl?.isOpen())
  const shouldShow =
    pastHero &&
    !nearEstimate &&
    !nearFooter &&
    !formInputFocused &&
    !anyModalOpen &&
    !navOpen &&
    !advisorOpen

  mobileStickyCta.classList.toggle('mobile-sticky-cta--visible', shouldShow)
  mobileStickyCta.setAttribute('aria-hidden', String(!shouldShow))
  mobileStickyLink.tabIndex = shouldShow ? 0 : -1
}

if (heroEl && estimateEl && 'IntersectionObserver' in window) {
  const heroObserver = new IntersectionObserver((entries) => {
    pastHero = !entries[0].isIntersecting
    syncMobileSticky()
  }, { threshold: 0.15 })

  const estimateObserver = new IntersectionObserver((entries) => {
    nearEstimate = entries[0].isIntersecting
    syncMobileSticky()
  }, { threshold: 0.08 })

  heroObserver.observe(heroEl)
  estimateObserver.observe(estimateEl)

  if (footerEl) {
    const footerObserver = new IntersectionObserver((entries) => {
      nearFooter = entries[0].isIntersecting
      syncMobileSticky()
    }, { threshold: 0.02 })
    footerObserver.observe(footerEl)
  }
}

form.addEventListener('focusin', () => {
  formInputFocused = true
  syncMobileSticky()
})

form.addEventListener('focusout', () => {
  setTimeout(() => {
    formInputFocused = form.contains(document.activeElement)
    syncMobileSticky()
  }, 60)
})
