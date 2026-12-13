/**
 * NorthStar Cleaning custom brand identity assets.
 * Combines an architectural roofline gable with a faceted 4-point Polaris compass star.
 */

export function brandSymbolSvg({ className = '', decorative = true, title = 'NorthStar Cleaning' } = {}) {
  const accessibilityAttrs = decorative
    ? 'aria-hidden="true" focusable="false"'
    : `role="img" aria-label="${title}"`
  const classAttr = className ? ` class="${className}"` : ''

  return `<svg${classAttr} viewBox="0 0 48 48" width="48" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" ${accessibilityAttrs}>
  <path d="M5.5 22.5 L22.6 6.4 Q24 5.1 25.4 6.4 L42.5 22.5 L39.1 26.1 L24 11.8 L8.9 26.1 Z" fill="var(--logo-roof, #172326)" />
  <path d="M24 15.5 L27.1 26.4 L37.5 29.5 L27.1 32.6 L24 43.0 L20.9 32.6 L10.5 29.5 L20.9 26.4 Z" fill="var(--logo-star-primary, #123E3B)" />
  <path d="M24 29.5 L24 15.5 L27.1 26.4 Z M24 29.5 L37.5 29.5 L27.1 32.6 Z M24 29.5 L24 43.0 L20.9 32.6 Z M24 29.5 L10.5 29.5 L20.9 26.4 Z" fill="var(--logo-star-highlight, #D5A84B)" />
</svg>`
}

export function brandLogoHtml({ href = '#home', ariaLabel = 'NorthStar Cleaning home', compact = false } = {}) {
  if (compact) {
    return `<a href="${href}" class="brand brand--compact" aria-label="${ariaLabel}">
  <span class="brand__mark">${brandSymbolSvg({ decorative: true })}</span>
  <span class="brand__title">North<span class="brand__title-accent">Star</span> Cleaning</span>
</a>`
  }

  return `<a href="${href}" class="brand" aria-label="${ariaLabel}">
  <span class="brand__mark">${brandSymbolSvg({ decorative: true })}</span>
  <span class="brand__wordmark">
    <span class="brand__title">North<span class="brand__title-accent">Star</span></span>
    <span class="brand__subtitle">Cleaning</span>
  </span>
</a>`
}
