function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

const RESET_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>'

/**
 * Inline Scope Helper integrated into the Space Choice section.
 * Uses WAI-ARIA radiogroup / radio semantics with roving tabindex and arrow-key navigation.
 */
export function initScopeHelper({ mountTarget, paths, icon, onApplyPath }) {
  if (!mountTarget || !Array.isArray(paths)) return

  const pathById = Object.fromEntries(paths.map(p => [p.id, p]))

  mountTarget.innerHTML = `
    <div class="scope-helper">
      <div class="scope-helper__bar">
        <div class="scope-helper__prompt">
          <span class="scope-helper__label">Quick path selector</span>
          <span class="scope-helper__hint">Answer up to 3 quick prompts to narrow down a care path right here.</span>
        </div>
        <button
          type="button"
          class="btn-text scope-helper__toggle"
          id="scopeHelperToggle"
          aria-expanded="false"
          aria-controls="scopeHelperPanel"
        >
          <span>Open path guide</span>
          ${icon.chevronDown}
        </button>
      </div>

      <div class="scope-helper__panel" id="scopeHelperPanel" hidden>
        <div class="scope-helper__grid">
          <div class="scope-helper__questions">
            <fieldset class="scope-fieldset">
              <legend id="scope-legend-space">1. What kind of space is this?</legend>
              <div class="scope-options" role="radiogroup" aria-labelledby="scope-legend-space" data-group="space">
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="0" data-q="space" data-val="Home">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>Home / Apartment</span>
                </button>
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="-1" data-q="space" data-val="Workplace">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>Office / Workplace</span>
                </button>
              </div>
            </fieldset>

            <fieldset class="scope-fieldset">
              <legend id="scope-legend-need">2. What is the current situation?</legend>
              <div class="scope-options" role="radiogroup" aria-labelledby="scope-legend-need" data-group="need">
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="0" data-q="need" data-val="routine">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>Regular upkeep</span>
                </button>
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="-1" data-q="need" data-val="reset">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>Move-in, move-out, or deep reset</span>
                </button>
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="-1" data-q="need" data-val="workplace">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>Scheduled team workspace care</span>
                </button>
              </div>
            </fieldset>

            <fieldset class="scope-fieldset">
              <legend id="scope-legend-cadence">3. Preferred cadence</legend>
              <div class="scope-options" role="radiogroup" aria-labelledby="scope-legend-cadence" data-group="cadence">
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="0" data-q="cadence" data-val="One-time / Move-in">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>One-time</span>
                </button>
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="-1" data-q="cadence" data-val="Weekly">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>Weekly</span>
                </button>
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="-1" data-q="cadence" data-val="Bi-weekly">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>Bi-weekly</span>
                </button>
                <button type="button" class="scope-opt" role="radio" aria-checked="false" tabindex="-1" data-q="cadence" data-val="Monthly">
                  <span class="scope-opt__indicator" aria-hidden="true">${icon.checkSmall}</span>
                  <span>Monthly</span>
                </button>
              </div>
            </fieldset>

            <div class="scope-helper__reset-row">
              <button type="button" class="btn-text scope-helper__clear" id="scopeClearBtn" hidden>Clear selections</button>
            </div>
          </div>

          <div class="scope-helper__result" id="scopeHelperResult" aria-live="polite" aria-atomic="true"></div>
        </div>
      </div>
    </div>
  `

  const toggleBtn = mountTarget.querySelector('#scopeHelperToggle')
  const panel = mountTarget.querySelector('#scopeHelperPanel')
  const resultEl = mountTarget.querySelector('#scopeHelperResult')
  const clearBtn = mountTarget.querySelector('#scopeClearBtn')
  const radioGroups = Array.from(mountTarget.querySelectorAll('[role="radiogroup"]'))

  const state = {
    space: null,
    need: null,
    cadence: null,
  }

  let lastResultKey = ''

  function resolveRecommendation() {
    if (state.space === 'Workplace' || state.need === 'workplace') {
      return {
        path: pathById['workplace-rhythm'],
        space: 'Workplace',
        frequency: state.cadence || 'Weekly',
      }
    }
    if (state.need === 'reset' || state.cadence === 'One-time / Move-in') {
      return {
        path: pathById['deep-reset'],
        space: state.space || 'Home',
        frequency: state.cadence || 'One-time / Move-in',
      }
    }
    if (state.need === 'routine' || state.space === 'Home') {
      return {
        path: pathById['recurring-care'],
        space: 'Home',
        frequency: state.cadence || 'Bi-weekly',
      }
    }
    return null
  }

  function renderResult() {
    const rec = resolveRecommendation()
    if (!rec || !rec.path) {
      if (lastResultKey === 'empty') return
      lastResultKey = 'empty'
      resultEl.innerHTML = `
        <div class="scope-result__empty">
          <div class="scope-result__eyebrow">Path recommendation</div>
          <p>Select an option in any group on the left to see a suggested cleaning path and pre-fill your estimate request.</p>
        </div>
      `
      return
    }

    const { path, space, frequency } = rec
    const nextKey = `${path.id}|${space}|${frequency}`
    if (lastResultKey === nextKey) return
    lastResultKey = nextKey

    resultEl.innerHTML = `
      <div class="scope-result__card">
        <div class="scope-result__eyebrow">Suggested path · ${escapeHtml(path.num)}</div>
        <h3 class="scope-result__title">${escapeHtml(path.title)}</h3>
        <p class="scope-result__desc">${escapeHtml(path.summary)}</p>
        <dl class="scope-result__meta">
          <div><dt>Space</dt><dd>${escapeHtml(space)}</dd></div>
          <div><dt>Cadence</dt><dd>${escapeHtml(frequency)}</dd></div>
        </dl>
        <ul class="scope-result__scope">
          ${path.scope.map(item => `<li>${icon.checkSmall} <span>${escapeHtml(item)}</span></li>`).join('')}
        </ul>
        <button type="button" class="btn btn--primary scope-result__apply" id="scopeApplyBtn">
          <span>Use ${escapeHtml(path.title)} in estimate</span>
          ${icon.arrowRight}
        </button>
      </div>
    `

    const applyBtn = resultEl.querySelector('#scopeApplyBtn')
    if (applyBtn && typeof onApplyPath === 'function') {
      applyBtn.addEventListener('click', () => {
        onApplyPath({
          space,
          service: path.title,
          frequency,
        })
      })
    }
  }

  function syncRadiogroupSemantics() {
    radioGroups.forEach(group => {
      const groupName = group.dataset.group
      const radios = Array.from(group.querySelectorAll('[role="radio"]'))
      const selectedVal = state[groupName]
      const hasChecked = radios.some(r => r.dataset.val === selectedVal)

      radios.forEach((radio, idx) => {
        const isChecked = radio.dataset.val === selectedVal
        radio.setAttribute('aria-checked', String(isChecked))
        radio.classList.toggle('scope-opt--active', isChecked)
        radio.tabIndex = hasChecked ? (isChecked ? 0 : -1) : (idx === 0 ? 0 : -1)
      })
    })

    const hasAnySelection = Boolean(state.space || state.need || state.cadence)
    clearBtn.hidden = !hasAnySelection
  }

  function selectRadio(radio, { focus = false } = {}) {
    const q = radio.dataset.q
    const val = radio.dataset.val
    state[q] = val

    if (q === 'space' && val === 'Workplace' && !state.need) {
      state.need = 'workplace'
    } else if (q === 'need' && val === 'workplace' && !state.space) {
      state.space = 'Workplace'
    }

    syncRadiogroupSemantics()
    renderResult()
    if (focus) radio.focus()
  }

  radioGroups.forEach(group => {
    const radios = Array.from(group.querySelectorAll('[role="radio"]'))

    radios.forEach((radio, idx) => {
      radio.addEventListener('click', () => {
        selectRadio(radio)
      })

      radio.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault()
          const next = radios[(idx + 1) % radios.length]
          selectRadio(next, { focus: true })
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault()
          const prev = radios[(idx - 1 + radios.length) % radios.length]
          selectRadio(prev, { focus: true })
        } else if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          selectRadio(radio)
        }
      })
    })
  })

  clearBtn.addEventListener('click', () => {
    state.space = null
    state.need = null
    state.cadence = null
    syncRadiogroupSemantics()
    renderResult()
    const firstRadio = mountTarget.querySelector('[role="radio"]')
    if (firstRadio) firstRadio.focus()
  })

  toggleBtn.addEventListener('click', () => {
    const isHidden = panel.hidden
    panel.hidden = !isHidden
    toggleBtn.setAttribute('aria-expanded', String(isHidden))
    toggleBtn.querySelector('span').textContent = isHidden ? 'Hide path guide' : 'Open path guide'
    toggleBtn.classList.toggle('scope-helper__toggle--open', isHidden)
  })

  syncRadiogroupSemantics()
  renderResult()

  return {
    syncSpace(space) {
      if (space === 'Home' || space === 'Workplace') {
        state.space = space
        if (space === 'Workplace' && state.need === 'routine') {
          state.need = 'workplace'
        } else if (space === 'Home' && state.need === 'workplace') {
          state.need = 'routine'
        }
      } else if (!space) {
        state.space = null
      }
      syncRadiogroupSemantics()
      renderResult()
    },
  }
}

/**
 * Restored NorthStar Service Advisor (Interactive Demo Concept).
 * Predefined conversational guidance using the project's actual service paths,
 * space types, estimate factors, and operational standards with quote form handoff.
 */
export function initAssistant({
  mountTarget,
  servicePaths,
  estimateFactors = [],
  careStandards = [],
  brandMarkHtml = '',
  icon,
  onSelectService,
  onToggle,
}) {
  if (!mountTarget || !Array.isArray(servicePaths)) return null

  const pathById = Object.fromEntries(servicePaths.map(p => [p.id, p]))

  const root = document.createElement('aside')
  root.className = 'assistant-root'
  root.setAttribute('aria-label', 'NorthStar Cleaning Service Advisor')

  root.innerHTML = `
    <button
      type="button"
      class="assistant-launcher"
      id="assistantLauncher"
      aria-expanded="false"
      aria-controls="assistantPanel"
      aria-label="Open NorthStar Service Advisor (Guided Q&A Demo)"
    >
      <span class="assistant-launcher__icon" aria-hidden="true">${brandMarkHtml || icon.arrowRight}</span>
      <span class="assistant-launcher__label">Service Advisor</span>
    </button>

    <section
      class="assistant-panel"
      id="assistantPanel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="assistantTitle"
      hidden
    >
      <header class="assistant-header">
        <div class="assistant-header__title-wrap">
          <h2 class="assistant-header__title" id="assistantTitle">Service Advisor</h2>
          <p class="assistant-header__subtitle">Guided Q&amp;A · Demo concept</p>
        </div>
        <div class="assistant-header__actions">
          <button
            type="button"
            class="assistant-icon-btn"
            id="assistantReset"
            aria-label="Reset conversation"
            title="Reset conversation"
          >
            ${RESET_ICON}
          </button>
          <button
            type="button"
            class="assistant-icon-btn"
            id="assistantClose"
            aria-label="Close Service Advisor"
            title="Close Service Advisor"
          >
            ${icon.x}
          </button>
        </div>
      </header>

      <div class="assistant-messages" id="assistantMessages" role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversation messages" tabindex="0"></div>
      <div class="assistant-actions" id="assistantActions"></div>
    </section>
  `

  mountTarget.appendChild(root)

  const launcher = root.querySelector('#assistantLauncher')
  const panel = root.querySelector('#assistantPanel')
  const resetBtn = root.querySelector('#assistantReset')
  const closeBtn = root.querySelector('#assistantClose')
  const messagesEl = root.querySelector('#assistantMessages')
  const actionsEl = root.querySelector('#assistantActions')

  const context = {
    space: null,
    sizeHint: null,
    priority: null,
  }

  function renderPathCard(path, { extraMeta = null } = {}) {
    if (!path) return ''
    return `
      <div class="assistant-card">
        <div class="assistant-card__head">
          <span class="assistant-card__num">${escapeHtml(path.num)}</span>
          <span class="assistant-card__title">${escapeHtml(path.title)}</span>
          <span class="assistant-card__space">${escapeHtml(path.spaceHint)}</span>
        </div>
        <p class="assistant-card__desc">${escapeHtml(path.summary)}</p>
        ${extraMeta ? `<p class="assistant-card__meta">${escapeHtml(extraMeta)}</p>` : ''}
        <ul class="assistant-card__list">
          ${path.scope.map(item => `<li>${icon.checkSmall}<span>${escapeHtml(item)}</span></li>`).join('')}
        </ul>
      </div>
    `
  }

  function renderFactorsCard() {
    if (!estimateFactors.length) return ''
    return `
      <div class="assistant-card">
        <div class="assistant-card__head">
          <span class="assistant-card__title">What shapes an estimate</span>
        </div>
        <ul class="assistant-card__list">
          ${estimateFactors.map(f => `<li>${icon.checkSmall}<span><strong>${escapeHtml(f.label)}:</strong> ${escapeHtml(f.detail)}</span></li>`).join('')}
        </ul>
      </div>
    `
  }

  function renderStandardsCard() {
    if (!careStandards.length) return ''
    return `
      <div class="assistant-card">
        <div class="assistant-card__head">
          <span class="assistant-card__title">Operational care standards</span>
        </div>
        <ul class="assistant-card__list">
          ${careStandards.map(s => `<li>${icon.checkSmall}<span><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.desc)}</span></li>`).join('')}
        </ul>
      </div>
    `
  }

  function renderDemoDisclaimer(text) {
    return `<div class="assistant-msg__note">${icon.info}<span>${escapeHtml(text)}</span></div>`
  }

  function appendMessage(sender, htmlContent, { scrollToStart = false } = {}) {
    const wrapper = document.createElement('div')
    wrapper.className = `assistant-msg assistant-msg--${sender}`
    wrapper.innerHTML = `<div class="assistant-msg__bubble">${htmlContent}</div>`
    messagesEl.appendChild(wrapper)
    if (scrollToStart) {
      messagesEl.scrollTop = Math.max(0, wrapper.offsetTop - 10)
    } else {
      messagesEl.scrollTop = messagesEl.scrollHeight
    }
    return wrapper
  }

  function appendUserMessage(text) {
    return appendMessage('user', escapeHtml(text))
  }

  function getStepConfig(step) {
    switch (step) {
      case 'welcome':
        return {
          botHtml: `Hi! I'm the <strong>NorthStar Service Advisor</strong>. I follow a predefined guide to match your space, approximate size, and priorities to one of our three cleaning paths.`,
          actions: [
            { label: 'Help me choose a care path', next: 'choose_space' },
            { label: 'Match by space size', next: 'choose_size' },
            { label: "What's included in each path?", next: 'whats_included' },
            { label: 'How do estimates work?', next: 'how_to_estimate' },
          ],
        }

      case 'choose_space':
        return {
          botHtml: `First, what kind of property or space are we looking after?`,
          actions: [
            { label: 'Home or apartment', next: 'home_priority', setContext: { space: 'Home', sizeHint: null, priority: null } },
            { label: 'Office, retail, or shared workplace', next: 'workplace_priority', setContext: { space: 'Workplace', sizeHint: null, priority: null } },
            { label: 'Not sure yet', next: 'path_unsure', setContext: { space: 'Not sure', sizeHint: null, priority: null } },
            { label: 'Back to topics', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      case 'home_priority':
        return {
          botHtml: `Got it — a <strong>Home</strong> space. Which priority best describes what you need right now?`,
          actions: [
            { label: 'Regular upkeep & weekly/bi-weekly rhythm', next: 'rec_recurring', setContext: { priority: 'Routine upkeep' } },
            { label: 'Move-in, move-out, or intensive deep clean', next: 'rec_deep', setContext: { priority: 'Deep reset' } },
            { label: 'Check by approximate size', next: 'choose_size' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      case 'workplace_priority':
        return {
          botHtml: `Understood — a <strong>Workplace</strong> space. What matters most for your schedule and team?`,
          actions: [
            { label: 'Quiet-window or after-hours routine', next: 'rec_workplace', setContext: { priority: 'Quiet-window routine' } },
            { label: 'Initial intensive reset before recurring care', next: 'rec_deep_workplace', setContext: { priority: 'Intensive reset' } },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      case 'choose_size':
        return {
          botHtml: `Roughly how large is the space? Adding an approximate size helps frame your estimate request.`,
          actions: [
            { label: 'Compact home or apartment (under ~1,200 sq ft)', next: 'size_compact', setContext: { space: context.space || 'Home', sizeHint: 'Compact home / apartment (under ~1,200 sq ft)' } },
            { label: 'Family home (1,200–2,800 sq ft)', next: 'size_family', setContext: { space: context.space || 'Home', sizeHint: 'Family home (1,200–2,800 sq ft)' } },
            { label: 'Large home or multi-floor space', next: 'size_large', setContext: { space: context.space || 'Home', sizeHint: 'Large home / multi-floor space' } },
            { label: 'Office, studio, or retail floorplan', next: 'rec_workplace', setContext: { space: 'Workplace', sizeHint: 'Office, studio, or retail floorplan' } },
            { label: 'Compare all 3 paths', next: 'compare_paths' },
            { label: 'Back to topics', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      case 'size_compact': {
        const path = pathById['recurring-care']
        return {
          botHtml: `
            For a <strong>compact home or apartment</strong>, <strong>Recurring care</strong> works well for routine upkeep (or <strong>Deep reset</strong> for move-in/move-out):
            ${renderPathCard(path, { extraMeta: `Size note: ${context.sizeHint}` })}
            ${renderDemoDisclaimer('Defaults to a Bi-weekly cadence—you can adjust frequency directly in the estimate form.')}
          `,
          actions: [
            {
              label: 'Use Recurring care in Estimate Form',
              handoff: { space: 'Home', service: 'Recurring care', frequency: 'Bi-weekly', sizeHint: context.sizeHint },
              variant: 'primary',
            },
            { label: 'Need an intensive move-in/deep clean instead?', next: 'rec_deep' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }
      }

      case 'size_family': {
        const path = pathById['recurring-care']
        return {
          botHtml: `
            For a <strong>family home</strong>, most households start with <strong>Recurring care</strong> on a weekly or bi-weekly cadence:
            ${renderPathCard(path, { extraMeta: `Size note: ${context.sizeHint}` })}
            ${renderDemoDisclaimer('Defaults to Bi-weekly; you can adjust cadence and note pets or delicate surfaces in the form.')}
          `,
          actions: [
            {
              label: 'Use Recurring care in Estimate Form',
              handoff: { space: 'Home', service: 'Recurring care', frequency: 'Bi-weekly', sizeHint: context.sizeHint },
              variant: 'primary',
            },
            { label: 'Start with a Deep reset first', next: 'rec_deep' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }
      }

      case 'size_large': {
        const path = pathById['deep-reset']
        return {
          botHtml: `
            For a <strong>large or multi-floor home</strong>, a tailored <strong>Deep reset</strong> or scheduled <strong>Recurring care</strong> scope ensures every floor gets clear checklist coverage:
            ${renderPathCard(path, { extraMeta: `Size note: ${context.sizeHint}` })}
            ${renderDemoDisclaimer('Scope and visit cadence are confirmed before any schedule is agreed.')}
          `,
          actions: [
            {
              label: 'Use Deep reset in Estimate Form',
              handoff: { space: 'Home', service: 'Deep reset', frequency: 'One-time / Move-in', sizeHint: context.sizeHint },
              variant: 'primary',
            },
            { label: 'Use Recurring care instead', next: 'rec_recurring' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }
      }

      case 'rec_recurring': {
        const path = pathById['recurring-care']
        return {
          botHtml: `
            <strong>01 · Recurring care</strong> matches ongoing home upkeep:
            ${renderPathCard(path, context.sizeHint ? { extraMeta: `Size note: ${context.sizeHint}` } : {})}
            ${renderDemoDisclaimer('Pre-fills Recurring care (Bi-weekly, adjustable in form)—no email or booking is created automatically.')}
          `,
          actions: [
            {
              label: 'Use Recurring care in Estimate Form',
              handoff: { space: 'Home', service: 'Recurring care', frequency: 'Bi-weekly', sizeHint: context.sizeHint },
              variant: 'primary',
            },
            { label: 'Match by space size', next: 'choose_size' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }
      }

      case 'rec_deep': {
        const path = pathById['deep-reset']
        return {
          botHtml: `
            <strong>02 · Deep reset</strong> is designed for move-ins, move-outs, and intensive detail work:
            ${renderPathCard(path, context.sizeHint ? { extraMeta: `Size note: ${context.sizeHint}` } : {})}
            ${renderDemoDisclaimer('Pre-fills the estimate form—no email or booking is created automatically.')}
          `,
          actions: [
            {
              label: 'Use Deep reset in Estimate Form',
              handoff: { space: context.space || 'Home', service: 'Deep reset', frequency: 'One-time / Move-in', sizeHint: context.sizeHint },
              variant: 'primary',
            },
            { label: 'Compare with Recurring care', next: 'rec_recurring' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }
      }

      case 'rec_workplace': {
        const path = pathById['workplace-rhythm']
        return {
          botHtml: `
            <strong>03 · Workplace rhythm</strong> is structured for offices, retail spaces, and studios:
            ${renderPathCard(path, context.sizeHint ? { extraMeta: `Size note: ${context.sizeHint}` } : {})}
            ${renderDemoDisclaimer('Defaults to Weekly (adjustable in form). Describe access windows and layout in your estimate notes.')}
          `,
          actions: [
            {
              label: 'Use Workplace rhythm in Estimate Form',
              handoff: { space: 'Workplace', service: 'Workplace rhythm', frequency: 'Weekly', sizeHint: context.sizeHint },
              variant: 'primary',
            },
            { label: 'How do estimates work?', next: 'how_to_estimate' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }
      }

      case 'rec_deep_workplace': {
        const path = pathById['deep-reset']
        return {
          botHtml: `
            For an initial workplace reset before setting up a weekly rhythm, <strong>02 · Deep reset</strong> covers intensive detailing:
            ${renderPathCard(path)}
            ${renderDemoDisclaimer('You can note plans for ongoing Workplace rhythm in the notes field.')}
          `,
          actions: [
            {
              label: 'Use Deep reset for Workplace',
              handoff: { space: 'Workplace', service: 'Deep reset', frequency: 'One-time / Move-in', sizeHint: context.sizeHint },
              variant: 'primary',
            },
            { label: 'View Workplace rhythm instead', next: 'rec_workplace' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }
      }

      case 'path_unsure':
        return {
          botHtml: `
            No problem. You can compare all three care paths side by side, or choose <strong>"Not sure yet"</strong> in the estimate form and describe your space in your own words.
            ${renderDemoDisclaimer('This portfolio concept records demo inquiries only—no automated email or booking is sent.')}
          `,
          actions: [
            {
              label: 'Select "Not sure yet" in Estimate Form',
              handoff: { space: 'Not sure', service: 'Not sure yet', frequency: 'Not sure yet', sizeHint: context.sizeHint },
              variant: 'primary',
            },
            { label: 'Compare all 3 paths', next: 'compare_paths' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      case 'compare_paths':
        return {
          botHtml: `
            Here are all three cleaning paths from the current site:
            ${servicePaths.map(p => renderPathCard(p)).join('')}
            ${renderDemoDisclaimer('Choose any path below to jump straight to the estimate form with that selection.')}
          `,
          actions: [
            { label: 'Choose 01 · Recurring care', handoff: { space: 'Home', service: 'Recurring care', frequency: 'Bi-weekly', sizeHint: context.sizeHint } },
            { label: 'Choose 02 · Deep reset', handoff: { space: context.space === 'Workplace' ? 'Workplace' : 'Home', service: 'Deep reset', frequency: 'One-time / Move-in', sizeHint: context.sizeHint } },
            { label: 'Choose 03 · Workplace rhythm', handoff: { space: 'Workplace', service: 'Workplace rhythm', frequency: 'Weekly', sizeHint: context.sizeHint } },
            { label: 'Back to topics', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      case 'whats_included':
        return {
          botHtml: `Which path checklist or operational standard would you like to inspect?`,
          actions: [
            { label: '01 · Recurring care', next: 'rec_recurring' },
            { label: '02 · Deep reset', next: 'rec_deep' },
            { label: '03 · Workplace rhythm', next: 'rec_workplace' },
            { label: 'Products & surface protection', next: 'care_standards' },
            { label: 'Back to topics', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      case 'care_standards':
        return {
          botHtml: `
            Here is what every NorthStar visit prioritizes:
            ${renderStandardsCard()}
            ${renderDemoDisclaimer('Ready to frame an estimate around your surfaces and schedule?')}
          `,
          actions: [
            { label: 'Help me choose a care path', next: 'choose_space' },
            { label: 'Go to Estimate Form', handoff: { space: context.space || undefined, sizeHint: context.sizeHint || undefined }, variant: 'primary' },
            { label: 'Start over', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      case 'how_to_estimate':
        return {
          botHtml: `
            Estimates are tailored to your actual space rather than fixed online pricing tiers:
            ${renderFactorsCard()}
            <ol class="assistant-msg__steps">
              <li>Share your space type, approximate size, and priorities.</li>
              <li>We clarify the checklist scope and confirm products or access notes.</li>
              <li>You receive an estimate and agree on a schedule together.</li>
            </ol>
            ${renderDemoDisclaimer('Portfolio demonstration: submitting the form records the inquiry locally or in Supabase without sending real emails.')}
          `,
          actions: [
            { label: 'Go to Estimate Form', handoff: { space: context.space || undefined, sizeHint: context.sizeHint || undefined }, variant: 'primary' },
            { label: 'Help me choose a care path', next: 'choose_space' },
            { label: 'Back to topics', next: 'welcome', variant: 'subtle', resetContext: true },
          ],
        }

      default:
        return getStepConfig('welcome')
    }
  }

  function renderActions(actions) {
    actionsEl.innerHTML = ''
    const primaryActions = actions.filter(a => a.variant === 'primary')
    const secondaryActions = actions.filter(a => a.variant !== 'primary')

    primaryActions.forEach(action => {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'assistant-chip assistant-chip--primary'
      btn.innerHTML = `<span>${escapeHtml(action.label)}</span> ${icon.arrowRight}`
      btn.addEventListener('click', () => handleAction(action))
      actionsEl.appendChild(btn)
    })

    if (secondaryActions.length > 0) {
      const chipsRow = document.createElement('div')
      chipsRow.className = 'assistant-chips'
      secondaryActions.forEach(action => {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = `assistant-chip${action.variant === 'subtle' ? ' assistant-chip--subtle' : ''}`
        btn.textContent = action.label
        btn.addEventListener('click', () => handleAction(action))
        chipsRow.appendChild(btn)
      })
      actionsEl.appendChild(chipsRow)
    }
  }

  function goToStep(step, userEcho = null) {
    let anchorEl = null
    if (userEcho) {
      anchorEl = appendUserMessage(userEcho)
    }
    const config = getStepConfig(step)
    const botEl = appendMessage('bot', config.botHtml, { scrollToStart: !anchorEl })
    if (anchorEl) {
      messagesEl.scrollTop = Math.max(0, anchorEl.offsetTop - 10)
    } else if (botEl) {
      messagesEl.scrollTop = Math.max(0, botEl.offsetTop - 10)
    }
    renderActions(config.actions)
  }

  function handleAction(action) {
    if (action.resetContext) {
      context.space = null
      context.sizeHint = null
      context.priority = null
    }
    if (action.setContext) {
      Object.assign(context, action.setContext)
    }
    if (action.handoff) {
      closePanel({ restoreFocus: false })
      if (typeof onSelectService === 'function') {
        onSelectService(action.handoff)
      }
      return
    }
    if (action.next) {
      goToStep(action.next, action.label)
    }
  }

  function resetConversation() {
    context.space = null
    context.sizeHint = null
    context.priority = null
    messagesEl.innerHTML = ''
    goToStep('welcome')
  }

  function openPanel() {
    panel.hidden = false
    launcher.setAttribute('aria-expanded', 'true')
    if (typeof onToggle === 'function') onToggle(true)
    closeBtn.focus()
  }

  function closePanel({ restoreFocus = true } = {}) {
    if (panel.hidden) return
    panel.hidden = true
    launcher.setAttribute('aria-expanded', 'false')
    if (typeof onToggle === 'function') onToggle(false)
    if (restoreFocus) {
      launcher.focus()
    }
  }

  launcher.addEventListener('click', () => {
    if (panel.hidden) {
      openPanel()
    } else {
      closePanel({ restoreFocus: true })
    }
  })

  closeBtn.addEventListener('click', () => {
    closePanel({ restoreFocus: true })
  })

  resetBtn.addEventListener('click', () => {
    resetConversation()
    const firstAction = actionsEl.querySelector('button')
    if (firstAction) firstAction.focus()
  })

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || panel.hidden) return
    const openModal = document.querySelector('.modal-backdrop--open')
    const openNav = document.querySelector('.mobile-drawer--open')
    if (openModal || openNav) return
    e.stopPropagation()
    closePanel({ restoreFocus: true })
  })

  resetConversation()

  return {
    close: (opts) => closePanel(opts),
    isOpen: () => !panel.hidden,
  }
}
