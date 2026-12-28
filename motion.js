import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Initializes the interactive Hero squeegee wipe-to-reveal overlay.
 * Keeps the hero image crisp and legible at load (58% wiped) while letting
 * visitors drag, slide, or tap to polish the entire frame.
 */
export function initHeroWipe() {
  const frame = document.getElementById('heroFrame')
  const range = document.getElementById('heroWipeRange')
  const toggleBtn = document.getElementById('heroWipeToggle')
  const badge = document.getElementById('heroWipeStatus')
  if (!frame || !range) return

  let hasSparkled = false
  let sparkTimer = null

  function setWipe(value, { fromUser = false } = {}) {
    const clamped = Math.max(0, Math.min(100, Math.round(Number(value))))
    frame.style.setProperty('--wipe-pos', `${clamped}%`)
    range.value = String(clamped)
    range.setAttribute('aria-valuetext', clamped >= 98 ? 'Fully wiped clean' : `${clamped}% wiped clean`)

    const isClean = clamped >= 98
    frame.classList.toggle('hero__frame--clean', isClean)

    if (toggleBtn) {
      toggleBtn.textContent = isClean ? 'Mist it again' : 'Wipe clean'
    }

    if (badge) {
      if (isClean) {
        badge.textContent = 'Sparkling!'
        if (fromUser && !hasSparkled) {
          hasSparkled = true
          frame.classList.add('hero__frame--sparkle')
          if (sparkTimer) clearTimeout(sparkTimer)
          sparkTimer = setTimeout(() => frame.classList.remove('hero__frame--sparkle'), 700)
        }
      } else {
        hasSparkled = false
        badge.textContent = clamped <= 8 ? 'Ready for a wipe' : 'Slide to wipe'
      }
    }
  }

  range.addEventListener('input', () => setWipe(range.value, { fromUser: true }))

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = Number(range.value)
      const target = current >= 98 ? 38 : 100
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reduceMotion) {
        setWipe(target, { fromUser: true })
        return
      }

      const proxy = { val: current }
      gsap.to(proxy, {
        val: target,
        duration: 0.55,
        ease: 'power2.out',
        onUpdate: () => setWipe(proxy.val, { fromUser: true }),
      })
    })
  }

  // Direct horizontal drag across the hero frame (preserves vertical page scroll)
  let dragging = false
  let pointerId = null

  function updateFromClientX(clientX) {
    const rect = frame.getBoundingClientRect()
    if (!rect.width) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setWipe(pct, { fromUser: true })
  }

  frame.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || e.target === range) return
    if (e.button !== 0 && e.pointerType === 'mouse') return
    dragging = true
    pointerId = e.pointerId
    frame.setPointerCapture?.(e.pointerId)
    frame.classList.add('hero__frame--dragging')
    updateFromClientX(e.clientX)
  })

  frame.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== pointerId) return
    updateFromClientX(e.clientX)
  })

  function endDrag(e) {
    if (!dragging || (e && e.pointerId !== pointerId)) return
    dragging = false
    pointerId = null
    frame.classList.remove('hero__frame--dragging')
  }

  frame.addEventListener('pointerup', endDrag)
  frame.addEventListener('pointercancel', endDrag)

  setWipe(58)
}

/**
 * Sets up GSAP + ScrollTrigger choreography across the page.
 * Respects prefers-reduced-motion strictly: disables loops, scrubs, tilts, and entrances.
 */
export function initChoreography() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('reveal--visible'))
    return
  }

  // Reveal all marked sections reliably via GSAP ScrollTrigger
  gsap.utils.toArray('.reveal').forEach((el) => {
    el.classList.add('reveal--visible')
  })

  // 1. Hero staggered arrival
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.72 } })
  heroTl
    .from('.hero__content .eyebrow', { y: 18, opacity: 0, clearProps: 'transform,opacity' }, 0.05)
    .from('.hero__title', { y: 28, opacity: 0, duration: 0.82, clearProps: 'transform,opacity' }, 0.12)
    .from('.hero__desc', { y: 20, opacity: 0, clearProps: 'transform,opacity' }, 0.24)
    .from('.hero__actions > *', { y: 16, opacity: 0, stagger: 0.08, duration: 0.55, clearProps: 'transform,opacity' }, 0.34)
    .from('.route-strip li', { y: 12, opacity: 0, stagger: 0.07, duration: 0.45, clearProps: 'transform,opacity' }, 0.44)
    .from('.hero__frame', { scale: 0.96, y: 20, opacity: 0, duration: 0.85, clearProps: 'transform,opacity' }, 0.18)
    .from('.hero__wipe-bar, .hero__caption', { y: 12, opacity: 0, stagger: 0.08, duration: 0.5, clearProps: 'transform,opacity' }, 0.52)
    .from('.stamp-badge', { scale: 0.75, rotation: -35, opacity: 0, duration: 0.7, ease: 'back.out(1.6)', clearProps: 'transform,opacity' }, 0.58)

  // 2. Hero parallax depth + Polaris star compass rotation on scroll
  gsap.to('.hero__frame img', {
    yPercent: 7,
    ease: 'none',
    scrollTrigger: {
      trigger: '#home',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  })

  gsap.to('.hero__mark svg', {
    rotation: 180,
    transformOrigin: '50% 50%',
    ease: 'none',
    scrollTrigger: {
      trigger: '#home',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.4,
    },
  })

  // 3. Circular editorial stamp linked to full-page scroll
  const stampText = document.querySelector('.stamp-badge__ring')
  if (stampText) {
    gsap.to(stampText, {
      rotation: 360,
      transformOrigin: '50% 50%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
      },
    })
  }

  // 4. Staggered chapter reveals (Space cards, Service paths, Process steps, Standards)
  const animateBatch = (selector, opts = {}) => {
    const els = gsap.utils.toArray(selector)
    if (!els.length) return
    gsap.from(els, {
      y: opts.y ?? 26,
      opacity: 0,
      rotation: opts.rotation ?? 0,
      duration: opts.duration ?? 0.65,
      stagger: opts.stagger ?? 0.09,
      ease: opts.ease ?? 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: opts.trigger ?? els[0],
        start: 'top 86%',
        once: true,
      },
    })
  }

  animateBatch('.space-card', { trigger: '.space-grid', y: 30, stagger: 0.12 })
  animateBatch('.path-row', { trigger: '.paths-list', y: 24, stagger: 0.1 })
  animateBatch('.process-step', { trigger: '.process-track', y: 24, stagger: 0.09 })
  animateBatch('.factors-bar', { trigger: '.factors-bar', y: 20, duration: 0.7 })
  animateBatch('.standard-item', { trigger: '.standards-grid', y: 22, stagger: 0.08 })
  animateBatch('.estimate-aside, .estimate-form', { trigger: '.estimate-grid', y: 24, stagger: 0.12 })

  // 5. Tactile mouse tilt on Space Cards (desktop fine pointer only)
  const canHoverTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  if (canHoverTilt) {
    document.querySelectorAll('.space-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect()
        const px = (e.clientX - rect.left) / rect.width - 0.5
        const py = (e.clientY - rect.top) / rect.height - 0.5
        gsap.to(card, {
          rotateY: px * 4.5,
          rotateX: -py * 4.5,
          y: -4,
          transformPerspective: 900,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      })

      card.addEventListener('pointerleave', () => {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          duration: 0.45,
          ease: 'elastic.out(1, 0.6)',
          overwrite: 'auto',
        })
      })
    })
  }
}

/**
 * Gives a satisfying quick pop animation when a user clicks a hotspot chip or selects a card.
 */
export function popElement(el) {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  gsap.fromTo(
    el,
    { scale: 0.94 },
    { scale: 1, duration: 0.32, ease: 'back.out(2.2)', clearProps: 'transform' }
  )
}
