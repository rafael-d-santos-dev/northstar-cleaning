import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Liquid cursor reveal over the dirty walnut wood hero surface.
 * Performance-tuned for desktop & mobile:
 *  - Picks responsive WebP texture (800w on narrow viewports, 1376w on desktop) with JPEG fallback
 *  - Caches the cover-cropped dirty wood layer on an offscreen canvas at resize
 *  - Coalesces high-frequency pointermove events into a single requestAnimationFrame pass
 *  - Caps internal canvas DPR on wide desktop screens to keep 60fps compositing smooth
 */
export function initHeroLiquidReveal({
  dirtyLandscapeSrc,
  dirtyLandscapeFallback,
  dirtyPortraitSrc,
  dirtyPortraitFallback,
} = {}) {
  const frame = document.getElementById('heroFrame')
  const canvas = document.getElementById('heroLiquidCanvas')
  const hint = document.getElementById('heroHint')
  if (!frame || !canvas || (!dirtyLandscapeSrc && !dirtyPortraitSrc)) return

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    canvas.hidden = true
    if (hint) hint.hidden = true
    return
  }

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    canvas.hidden = true
    if (hint) hint.hidden = true
    return
  }

  const maskCanvas = document.createElement('canvas')
  const maskCtx = maskCanvas.getContext('2d')
  const dirtyLayerCanvas = document.createElement('canvas')
  const dirtyLayerCtx = dirtyLayerCanvas.getContext('2d')
  if (!maskCtx || !dirtyLayerCtx) {
    canvas.hidden = true
    if (hint) hint.hidden = true
    return
  }

  const dirtyImg = new Image()
  dirtyImg.decoding = 'async'
  dirtyImg.referrerPolicy = 'no-referrer'
  if ('fetchPriority' in dirtyImg) dirtyImg.fetchPriority = 'high'

  let width = 0
  let height = 0
  let dpr = 1
  let imgReady = false
  let triedFallback = false
  let rafId = null
  let lastPoint = null
  let lastMoveTime = 0
  let pendingPoints = []
  let activeRipples = []
  let ambientPhase = 0
  let demoRunning = false
  let demoStart = 0
  let userWipeDistance = 0
  let prevUserPoint = null
  let hintHidden = false

  function trackUserHint(x, y) {
    if (hintHidden || !hint) return
    if (prevUserPoint) {
      userWipeDistance += Math.hypot(x - prevUserPoint.x, y - prevUserPoint.y)
    }
    prevUserPoint = { x, y }
    if (userWipeDistance >= 120) {
      hintHidden = true
      hint.classList.add('hero__hint--hidden')
    }
  }

  function rebuildDirtyLayer() {
    if (!imgReady || width <= 0 || height <= 0) return
    dirtyLayerCanvas.width = canvas.width
    dirtyLayerCanvas.height = canvas.height
    dirtyLayerCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    dirtyLayerCtx.clearRect(0, 0, width, height)

    const imgRatio = dirtyImg.naturalWidth / dirtyImg.naturalHeight
    const canvasRatio = width / height
    let sx = 0
    let sy = 0
    let sw = dirtyImg.naturalWidth
    let sh = dirtyImg.naturalHeight

    if (imgRatio > canvasRatio) {
      sw = dirtyImg.naturalHeight * canvasRatio
      sx = (dirtyImg.naturalWidth - sw) * 0.5
    } else {
      sh = dirtyImg.naturalWidth / canvasRatio
      sy = (dirtyImg.naturalHeight - sh) * 0.5
    }
    dirtyLayerCtx.drawImage(dirtyImg, sx, sy, sw, sh, 0, 0, width, height)
  }

  function resize() {
    const rect = frame.getBoundingClientRect()
    const nextW = Math.max(1, Math.round(rect.width))
    const nextH = Math.max(1, Math.round(rect.height))
    if (nextW === width && nextH === height) return

    const prevMask = document.createElement('canvas')
    const hadMask = width > 0 && height > 0
    if (hadMask) {
      prevMask.width = maskCanvas.width
      prevMask.height = maskCanvas.height
      prevMask.getContext('2d')?.drawImage(maskCanvas, 0, 0)
    }

    width = nextW
    height = nextH
    // Cap DPR at 1 on large desktop viewports to drastically reduce GPU/CPU fill cost
    dpr = width >= 1280 ? 1 : Math.min(window.devicePixelRatio || 1, 1.25)

    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    maskCanvas.width = canvas.width
    maskCanvas.height = canvas.height
    maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    if (hadMask) {
      maskCtx.drawImage(prevMask, 0, 0, width, height)
    }

    if (imgReady) {
      rebuildDirtyLayer()
      render()
    }
  }

  function stampLiquidBlob(x, y, baseRadius, vx = 0, vy = 0) {
    ambientPhase += 0.37
    const speed = Math.min(Math.hypot(vx, vy), 42)
    const radius = baseRadius + speed * 0.68

    maskCtx.save()
    maskCtx.translate(x, y)

    const angle = speed > 1 ? Math.atan2(vy, vx) : ambientPhase * 0.5
    const stretch = 1 + Math.min(speed / 58, 0.38)
    maskCtx.rotate(angle)
    maskCtx.scale(stretch, 1 / Math.sqrt(stretch))

    const grad = maskCtx.createRadialGradient(0, 0, radius * 0.12, 0, 0, radius)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.62, 'rgba(255,255,255,0.96)')
    grad.addColorStop(0.84, 'rgba(255,255,255,0.52)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    maskCtx.fillStyle = grad
    maskCtx.beginPath()
    maskCtx.arc(0, 0, radius, 0, Math.PI * 2)
    maskCtx.fill()

    const lobes = 3
    for (let i = 0; i < lobes; i++) {
      const a = ambientPhase + i * ((Math.PI * 2) / lobes) + Math.sin(ambientPhase * 1.4 + i) * 0.55
      const dist = radius * (0.34 + 0.18 * Math.sin(ambientPhase * 2.1 + i * 2.3))
      const lr = radius * (0.42 + 0.14 * Math.cos(ambientPhase * 1.7 + i))
      const lx = Math.cos(a) * dist
      const ly = Math.sin(a) * dist
      const lGrad = maskCtx.createRadialGradient(lx, ly, lr * 0.08, lx, ly, lr)
      lGrad.addColorStop(0, 'rgba(255,255,255,0.95)')
      lGrad.addColorStop(0.65, 'rgba(255,255,255,0.48)')
      lGrad.addColorStop(1, 'rgba(255,255,255,0)')
      maskCtx.fillStyle = lGrad
      maskCtx.beginPath()
      maskCtx.arc(lx, ly, lr, 0, Math.PI * 2)
      maskCtx.fill()
    }

    maskCtx.restore()
  }

  function applyFluidPoint(x, y, isTouch) {
    const now = performance.now()
    const baseRadius = Math.max(46, Math.min(width * 0.068, isTouch ? 68 : 88))

    if (!lastPoint || now - lastMoveTime > 160) {
      stampLiquidBlob(x, y, baseRadius)
      if (activeRipples.length < 18) {
        activeRipples.push({ x, y, r: baseRadius * 0.45, maxR: baseRadius * 1.38, life: 1 })
      }
      lastPoint = { x, y }
      lastMoveTime = now
      return
    }

    const dx = x - lastPoint.x
    const dy = y - lastPoint.y
    const dist = Math.hypot(dx, dy)
    if (dist < 2) return

    const step = Math.max(10, baseRadius * 0.25)
    const steps = Math.min(Math.ceil(dist / step), 14)
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      stampLiquidBlob(lastPoint.x + dx * t, lastPoint.y + dy * t, baseRadius, dx / steps, dy / steps)
    }

    if (activeRipples.length < 18) {
      activeRipples.push({ x, y, r: baseRadius * 0.55, maxR: baseRadius * 1.48, life: 1 })
    }

    lastPoint = { x, y }
    lastMoveTime = now
  }

  function render() {
    if (!imgReady || width <= 0 || height <= 0) return

    ctx.clearRect(0, 0, width, height)

    // 1. Copy pre-cropped dirty wood layer (fast GPU blit)
    ctx.globalCompositeOperation = 'source-over'
    ctx.drawImage(dirtyLayerCanvas, 0, 0, width, height)

    // 2. Carve away dirt along the organic fluid mask
    ctx.globalCompositeOperation = 'destination-out'
    ctx.drawImage(maskCanvas, 0, 0, width, height)

    // 3. Delicate wet-sheen ripples along the freshest strokes
    ctx.globalCompositeOperation = 'source-over'
    for (let i = 0; i < activeRipples.length; i++) {
      const rp = activeRipples[i]
      const alpha = rp.life * rp.life * 0.26
      if (alpha <= 0.008) continue
      ctx.save()
      ctx.strokeStyle = `rgba(244, 241, 234, ${alpha.toFixed(3)})`
      ctx.lineWidth = Math.max(1, rp.life * 2.2)
      ctx.beginPath()
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2)
      ctx.stroke()

      const sheen = ctx.createRadialGradient(rp.x, rp.y, rp.r * 0.2, rp.x, rp.y, rp.r)
      sheen.addColorStop(0, `rgba(237, 226, 206, ${(alpha * 0.26).toFixed(3)})`)
      sheen.addColorStop(1, 'rgba(237, 226, 206, 0)')
      ctx.fillStyle = sheen
      ctx.beginPath()
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }

  function tick(now) {
    rafId = null

    if (demoRunning) {
      const p = Math.min((now - demoStart) / 900, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      const sx = width * 0.28
      const sy = height * 0.56
      const ex = width * 0.78
      const ey = height * 0.34
      const x = sx + (ex - sx) * ease
      const y = sy + (ey - sy) * ease - Math.sin(ease * Math.PI) * Math.min(height * 0.06, 48)
      applyFluidPoint(x, y, false)
      if (p >= 1) {
        demoRunning = false
        lastPoint = null
      }
    }

    if (pendingPoints.length > 0) {
      for (let i = 0; i < pendingPoints.length; i++) {
        const pt = pendingPoints[i]
        applyFluidPoint(pt.x, pt.y, pt.isTouch)
      }
      pendingPoints = []
    }

    for (let i = activeRipples.length - 1; i >= 0; i--) {
      const rp = activeRipples[i]
      rp.life -= 0.032
      rp.r += (rp.maxR - rp.r) * 0.11
      if (rp.life <= 0) activeRipples.splice(i, 1)
    }

    render()

    if (demoRunning || pendingPoints.length > 0 || activeRipples.length > 0) {
      rafId = requestAnimationFrame(tick)
    }
  }

  function scheduleRender() {
    if (rafId !== null) return
    rafId = requestAnimationFrame(tick)
  }

  function getLocalCoords(e) {
    const rect = frame.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  frame.addEventListener('pointermove', (e) => {
    if (demoRunning) {
      demoRunning = false
      lastPoint = null
    }
    const { x, y } = getLocalCoords(e)
    trackUserHint(x, y)
    pendingPoints.push({ x, y, isTouch: e.pointerType !== 'mouse' })
    scheduleRender()
  }, { passive: true })

  frame.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button')) return
    demoRunning = false
    lastPoint = null
    const { x, y } = getLocalCoords(e)
    prevUserPoint = { x, y }
    pendingPoints.push({ x, y, isTouch: e.pointerType !== 'mouse' })
    scheduleRender()
  }, { passive: true })

  frame.addEventListener('pointerleave', () => {
    lastPoint = null
    prevUserPoint = null
  }, { passive: true })

  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null
  if (ro) ro.observe(frame)
  window.addEventListener('resize', resize, { passive: true })

  const portraitMq = window.matchMedia('(orientation: portrait)')
  let activeOrientation = null
  let autoDemoScheduled = false

  function getOrientationSources() {
    if (portraitMq.matches && dirtyPortraitSrc) {
      return {
        key: 'portrait',
        webp: dirtyPortraitSrc,
        fallback: dirtyPortraitFallback || dirtyLandscapeFallback,
      }
    }
    return {
      key: 'landscape',
      webp: dirtyLandscapeSrc || dirtyPortraitSrc,
      fallback: dirtyLandscapeFallback || dirtyPortraitFallback,
    }
  }

  function loadDirtyForOrientation() {
    const next = getOrientationSources()
    if (next.key === activeOrientation) return
    activeOrientation = next.key
    triedFallback = false
    imgReady = false
    dirtyImg.src = next.webp
  }

  dirtyImg.onload = () => {
    imgReady = true
    resize()
    rebuildDirtyLayer()
    render()
    if (!autoDemoScheduled) {
      autoDemoScheduled = true
      setTimeout(() => {
        if (lastMoveTime === 0 && width > 0 && height > 0) {
          demoRunning = true
          demoStart = performance.now()
          scheduleRender()
        }
      }, 260)
    }
  }

  dirtyImg.onerror = () => {
    const current = getOrientationSources()
    if (!triedFallback && current.fallback && dirtyImg.src !== current.fallback) {
      triedFallback = true
      dirtyImg.src = current.fallback
      return
    }
    canvas.hidden = true
    if (hint) hint.hidden = true
  }

  if (typeof portraitMq.addEventListener === 'function') {
    portraitMq.addEventListener('change', loadDirtyForOrientation)
  } else if (typeof portraitMq.addListener === 'function') {
    portraitMq.addListener(loadDirtyForOrientation)
  }

  resize()
  loadDirtyForOrientation()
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

  document.documentElement.classList.add('motion-active')
  gsap.utils.toArray('.reveal').forEach((el) => {
    el.classList.add('reveal--visible')
  })

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.65 } })
  heroTl.from('.hero__footer-row', {
    y: 16,
    opacity: 0,
    duration: 0.58,
    clearProps: 'transform,opacity',
  }, 0.14)

  const animateBatch = (selector, opts = {}) => {
    const els = gsap.utils.toArray(selector)
    if (!els.length) return
    gsap.from(els, {
      y: opts.y ?? 24,
      opacity: 0,
      duration: opts.duration ?? 0.6,
      stagger: opts.stagger ?? 0.08,
      ease: opts.ease ?? 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: opts.trigger ?? els[0],
        start: 'top 88%',
        once: true,
      },
    })
  }

  const navProgress = document.getElementById('navProgress')
  if (navProgress) {
    gsap.to(navProgress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    })
  }

  const processGrain = document.querySelector('.process-section__grain')
  if (processGrain) {
    gsap.fromTo(
      processGrain,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.process-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )
  }

  const isDesktop = window.matchMedia('(min-width: 721px)').matches

  const makeEl = (tag, className) => {
    const el = document.createElement(tag)
    el.className = className
    el.setAttribute('aria-hidden', 'true')
    return el
  }

  /* 1. Sticky Hero depth recession — opacity/y only (no scaling live canvas to avoid desktop seam blink) */
  const heroStage = document.querySelector('.hero__stage')
  const heroActionsBar = document.querySelector('.hero__actions-bar')
  const spaceChoice = document.querySelector('#space-choice')
  if (heroStage && spaceChoice) {
    const heroShade = makeEl('span', 'hero__depth-shade')
    heroStage.appendChild(heroShade)

    const heroOutTl = gsap.timeline({
      scrollTrigger: {
        trigger: spaceChoice,
        start: 'top bottom',
        end: 'top top',
        scrub: true,
      },
    })
    heroOutTl.to(heroShade, { opacity: 0.44, ease: 'none' }, 0)
    if (heroActionsBar) {
      heroOutTl.to(heroActionsBar, { y: isDesktop ? -18 : -10, opacity: 0, ease: 'none' }, 0)
    }
  }

  /* 2. Universal Tilted Sheet Sweep — pure GPU transform + smooth corner flatten (no per-frame box-shadow repaint) */
  const sheets = [
    { selector: '#space-choice', tilt: -2.4, mobTilt: -1.5, scale: 0.92, mobScale: 0.95, radius: 26, mobRadius: 18, veilMax: 0.16, end: isDesktop ? 'top 34%' : 'top 44%' },
    { selector: '#services', tilt: 2.2, mobTilt: 1.4, scale: 0.92, mobScale: 0.95, radius: 26, mobRadius: 18, veilMax: 0.18, end: isDesktop ? 'top 34%' : 'top 44%' },
    { selector: '#how-it-works', tilt: -2.2, mobTilt: -1.4, scale: 0.92, mobScale: 0.95, radius: 26, mobRadius: 18, veilMax: 0.24, end: isDesktop ? 'top 34%' : 'top 44%' },
    { selector: '#approach', tilt: 2.2, mobTilt: 1.4, scale: 0.92, mobScale: 0.95, radius: 26, mobRadius: 18, veilMax: 0.14, end: isDesktop ? 'top 38%' : 'top 44%', clearTransformAtRest: true },
    { selector: '#estimate', tilt: -2.0, mobTilt: -1.3, scale: 0.93, mobScale: 0.95, radius: 26, mobRadius: 18, veilMax: 0.16, end: isDesktop ? 'top 36%' : 'top 46%' },
    { selector: '.footer', tilt: 1.8, mobTilt: 1.1, scale: 0.94, mobScale: 0.96, radius: 24, mobRadius: 18, veilMax: 0, end: 'bottom bottom' },
  ]

  sheets.forEach(({ selector, tilt, mobTilt, scale, mobScale, radius, mobRadius, veilMax, end, clearTransformAtRest }) => {
    const section = document.querySelector(selector)
    if (!section) return

    section.classList.add('chapter-host')
    const triggerEl = section.parentElement && section.parentElement.classList.contains('sheet-stage')
      ? section.parentElement
      : section

    const r = isDesktop ? radius : mobRadius
    const angle = isDesktop ? tilt : mobTilt
    const startScale = isDesktop ? scale : mobScale

    gsap.fromTo(
      section,
      {
        rotate: angle,
        scale: startScale,
        borderTopLeftRadius: `${r}px`,
        borderTopRightRadius: `${r}px`,
        force3D: true,
      },
      {
        rotate: 0,
        scale: 1,
        borderTopLeftRadius: '0px',
        borderTopRightRadius: '0px',
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 98%',
          end,
          scrub: true,
          invalidateOnRefresh: true,
          onLeave: () => {
            if (clearTransformAtRest) {
              // Remove transform only once cleanly settled past the trigger so .approach-aside sticks without thrashing.
              gsap.set(section, { clearProps: 'transform' })
            }
          },
        },
      }
    )

    if (veilMax > 0) {
      const veil = makeEl('span', 'chapter-veil')
      section.appendChild(veil)
      gsap.fromTo(
        veil,
        { opacity: 0 },
        {
          opacity: veilMax,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'bottom 62%',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }

    const headerTarget =
      section.querySelector('.section__header') ||
      (selector === '#approach' ? section.querySelector('#approach-title') : null) ||
      (selector === '#estimate' ? section.querySelector('#estimate-title') : null)

    if (headerTarget) {
      gsap.fromTo(
        headerTarget,
        { y: 16, opacity: 0.6 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 90%',
            end: selector === '.footer' ? 'bottom bottom' : (isDesktop ? 'top 48%' : 'top 58%'),
            scrub: true,
          },
        }
      )
    }
  })

  /* 3. Craft plate shutter wipe in Operational standards */
  const craftPlate = document.querySelector('.approach-plate')
  if (craftPlate) {
    const craftImg = craftPlate.querySelector('img')
    const plateTl = gsap.timeline({
      scrollTrigger: {
        trigger: craftPlate,
        start: 'top 92%',
        end: 'top 42%',
        scrub: true,
      },
    })
    plateTl.fromTo(
      craftPlate,
      { clipPath: 'inset(10% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' },
      0
    )
    if (craftImg && isDesktop) {
      plateTl.fromTo(craftImg, { scale: 1.06 }, { scale: 1, ease: 'none' }, 0)
    }
  }

  /* 4. Chapter content staggered settles */
  animateBatch('.space-card', { trigger: '.space-grid', y: 26, stagger: 0.1 })
  animateBatch('.path-row', { trigger: '.paths-list', y: 22, stagger: 0.09 })
  animateBatch('.process-step', { trigger: '.process-track', y: 22, stagger: 0.08 })
  animateBatch('.factors-bar', { trigger: '.factors-bar', y: 18, duration: 0.6 })
  animateBatch('.standard-item', { trigger: '.standards-ledger', y: 20, stagger: 0.08 })
  animateBatch('.route-summary, .estimate-form', { trigger: '.estimate-grid', y: 22, stagger: 0.1 })
  animateBatch('.footer__grid > *', { trigger: '.footer', y: 18, stagger: 0.06 })

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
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
