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
 * Replaces the floating chatbot launcher with an optional, transparent guided path finder.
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
              <legend>1. What kind of space is this?</legend>
              <div class="scope-options" role="radiogroup" aria-label="Space kind">
                <button type="button" class="scope-opt" data-q="space" data-val="Home" aria-pressed="false">Home / Apartment</button>
                <button type="button" class="scope-opt" data-q="space" data-val="Workplace" aria-pressed="false">Office / Workplace</button>
              </div>
            </fieldset>

            <fieldset class="scope-fieldset">
              <legend>2. What is the current situation?</legend>
              <div class="scope-options" role="radiogroup" aria-label="Situation">
                <button type="button" class="scope-opt" data-q="need" data-val="routine" aria-pressed="false">Regular upkeep</button>
                <button type="button" class="scope-opt" data-q="need" data-val="reset" aria-pressed="false">Move-in, move-out, or deep reset</button>
                <button type="button" class="scope-opt" data-q="need" data-val="workplace" aria-pressed="false">Scheduled team workspace care</button>
              </div>
            </fieldset>

            <fieldset class="scope-fieldset">
              <legend>3. Preferred cadence</legend>
              <div class="scope-options" role="radiogroup" aria-label="Cadence">
                <button type="button" class="scope-opt" data-q="cadence" data-val="One-time / Move-in" aria-pressed="false">One-time</button>
                <button type="button" class="scope-opt" data-q="cadence" data-val="Weekly" aria-pressed="false">Weekly</button>
                <button type="button" class="scope-opt" data-q="cadence" data-val="Bi-weekly" aria-pressed="false">Bi-weekly</button>
                <button type="button" class="scope-opt" data-q="cadence" data-val="Monthly" aria-pressed="false">Monthly</button>
              </div>
            </fieldset>
          </div>

          <div class="scope-helper__result" id="scopeHelperResult" aria-live="polite"></div>
        </div>
      </div>
    </div>
  `

  const toggleBtn = mountTarget.querySelector('#scopeHelperToggle')
  const panel = mountTarget.querySelector('#scopeHelperPanel')
  const resultEl = mountTarget.querySelector('#scopeHelperResult')
  const state = {
    space: null,
    need: null,
    cadence: null,
  }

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
      resultEl.innerHTML = `
        <div class="scope-result__empty">
          <div class="scope-result__eyebrow">Path recommendation</div>
          <p>Select any option on the left to see a suggested cleaning path and pre-fill your estimate request.</p>
        </div>
      `
      return
    }

    const { path, space, frequency } = rec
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

  function updateButtons() {
    mountTarget.querySelectorAll('.scope-opt').forEach(btn => {
      const q = btn.dataset.q
      const val = btn.dataset.val
      const active = state[q] === val
      btn.setAttribute('aria-pressed', String(active))
      btn.classList.toggle('scope-opt--active', active)
    })
  }

  mountTarget.querySelectorAll('.scope-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.q
      const val = btn.dataset.val
      state[q] = state[q] === val ? null : val

      if (q === 'space' && val === 'Workplace' && !state.need) {
        state.need = 'workplace'
      } else if (q === 'need' && val === 'workplace' && !state.space) {
        state.space = 'Workplace'
      }

      updateButtons()
      renderResult()
    })
  })

  toggleBtn.addEventListener('click', () => {
    const isHidden = panel.hidden
    panel.hidden = !isHidden
    toggleBtn.setAttribute('aria-expanded', String(isHidden))
    toggleBtn.querySelector('span').textContent = isHidden ? 'Hide path guide' : 'Open path guide'
    toggleBtn.classList.toggle('scope-helper__toggle--open', isHidden)
  })

  renderResult()
}
