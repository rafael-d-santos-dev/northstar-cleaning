function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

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
          <span class="scope-helper__label">Unsure which level of care fits your space?</span>
          <span class="scope-helper__hint">Use our guided path selector to narrow down the right starting point.</span>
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
}
