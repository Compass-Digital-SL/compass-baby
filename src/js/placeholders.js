/**
 * Designed fallbacks for missing images.
 *
 * Any <img data-ph> that fails to load (or has no real source) is replaced by
 * a styled, warm surface with a simple baby-product silhouette and a visible
 * label, so the page never shows a broken-image icon or empty box.
 *
 *   <img src="…" alt="…" data-ph="teddy" data-ph-tone="peach" data-ph-label="…">
 *
 * data-ph:       silhouette key (see `silhouettes` below)
 * data-ph-tone:  cream | peach | sage | blue | butter (default cream)
 * data-ph-label: visible label (defaults to the alt text)
 */

const silhouettes = {
  romper: `
    <path class="ph-body" d="M70 54h60l16 26-18 12-8-8v50a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8V84l-8 8-18-12z"/>
    <path class="ph-line" d="M80 92h40" fill="none"/>
    <circle class="ph-detail" cx="100" cy="108" r="3"/>
    <circle class="ph-detail" cx="100" cy="122" r="3"/>
    <path class="ph-line" d="M86 54a14 14 0 0 0 28 0" fill="none"/>`,
  blanket: `
    <rect class="ph-body" x="52" y="58" width="96" height="84" rx="16"/>
    <path class="ph-accent" d="M118 58h30v30z"/>
    <path class="ph-line" d="M64 74h56M64 90h48M64 106h56M64 122h40" fill="none"/>`,
  giftset: `
    <rect class="ph-body" x="56" y="86" width="88" height="56" rx="10"/>
    <rect class="ph-accent" x="52" y="72" width="96" height="20" rx="8"/>
    <path class="ph-line" d="M100 72v70" fill="none"/>
    <path class="ph-detail" d="M100 72c-10-16-28-10-20 2 4 6 14 4 20-2zM100 72c10-16 28-10 20 2-4 6-14 4-20-2z"/>`,
  feedingset: `
    <path class="ph-body" d="M56 102a44 20 0 0 0 88 0z"/>
    <ellipse class="ph-screen" cx="100" cy="102" rx="44" ry="12"/>
    <rect class="ph-detail" x="128" y="58" width="7" height="52" rx="3.5" transform="rotate(14 131 84)"/>
    <ellipse class="ph-detail" cx="140" cy="62" rx="9" ry="6" transform="rotate(14 140 62)"/>`,
  bottle: `
    <rect class="ph-body" x="82" y="70" width="36" height="86" rx="16"/>
    <rect class="ph-screen" x="90" y="52" width="20" height="18" rx="6"/>
    <path class="ph-accent" d="M92 44h16l-4 10H96z"/>
    <path class="ph-line" d="M90 96h20M90 110h20M90 124h20" fill="none"/>`,
  woodentoy: `
    <rect class="ph-detail" x="96" y="46" width="8" height="70" rx="4"/>
    <ellipse class="ph-body" cx="100" cy="150" rx="40" ry="10"/>
    <path class="ph-accent" d="M72 134a28 10 0 0 0 56 0 28 10 0 0 0-56 0z"/>
    <path class="ph-screen" d="M78 116a22 9 0 0 0 44 0 22 9 0 0 0-44 0z"/>
    <path class="ph-accent" d="M84 100a16 8 0 0 0 32 0 16 8 0 0 0-32 0z"/>`,
  teddy: `
    <circle class="ph-body" cx="74" cy="66" r="14"/>
    <circle class="ph-body" cx="126" cy="66" r="14"/>
    <circle class="ph-body" cx="100" cy="82" r="30"/>
    <ellipse class="ph-body" cx="100" cy="134" rx="34" ry="28"/>
    <circle class="ph-detail" cx="90" cy="78" r="3.5"/>
    <circle class="ph-detail" cx="110" cy="78" r="3.5"/>
    <path class="ph-line" d="M94 90a8 6 0 0 0 12 0" fill="none"/>
    <circle class="ph-screen" cx="100" cy="88" r="5"/>`,
  bathset: `
    <path class="ph-body" d="M56 96l44-40 44 40-10 50H66z"/>
    <path class="ph-screen" d="M72 72l28-16 28 16-10 18H82z"/>
    <path class="ph-line" d="M70 118h60M70 132h60" fill="none"/>`,
  basket: `
    <path class="ph-body" d="M60 92h80l-8 54H68z"/>
    <path class="ph-accent" d="M64 80h72v12H64z"/>
    <path class="ph-line" d="M78 92l-4 54M100 92v54M122 92l4 54M60 108h80M64 126h72" fill="none"/>
    <path class="ph-detail" d="M72 80a28 20 0 0 1 56 0" fill="none"/>`,
  sleepingbag: `
    <path class="ph-body" d="M72 56h56a8 8 0 0 1 8 8v58a30 30 0 0 1-60 0V64a8 8 0 0 1 8-8z"/>
    <path class="ph-screen" d="M84 56h32v20H84z"/>
    <path class="ph-line" d="M100 60v88" fill="none"/>
    <circle class="ph-detail" cx="100" cy="72" r="3"/>`,
  organiser: `
    <rect class="ph-body" x="58" y="78" width="84" height="64" rx="14"/>
    <path class="ph-accent" d="M74 78v-8a10 10 0 0 1 20 0M106 78v-8a10 10 0 0 1 20 0" fill="none"/>
    <circle class="ph-screen" cx="82" cy="110" r="12"/>
    <circle class="ph-screen" cx="118" cy="110" r="12"/>
    <path class="ph-line" d="M58 96h84" fill="none"/>`,
  shoes: `
    <path class="ph-body" d="M46 116c0-14 10-22 24-22 10 0 14 8 26 8h2v22H52a6 6 0 0 1-6-6z"/>
    <path class="ph-body" d="M100 116c0-14 10-22 24-22 10 0 14 8 26 8h2v22h-46a6 6 0 0 1-6-6z"/>
    <path class="ph-line" d="M70 100l6 16M124 100l6 16" fill="none"/>
    <path class="ph-detail" d="M52 138h46M106 138h46" fill="none"/>`,
  blossom: `
    <circle class="ph-detail" cx="100" cy="100" r="12"/>
    <g class="ph-body">
      <ellipse cx="100" cy="70" rx="12" ry="20"/>
      <ellipse cx="100" cy="130" rx="12" ry="20"/>
      <ellipse cx="70" cy="100" rx="20" ry="12"/>
      <ellipse cx="130" cy="100" rx="20" ry="12"/>
    </g>`,
}

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Returns placeholder markup for a silhouette and label. */
export function placeholderMarkup({ silhouette = 'blossom', label = '' } = {}) {
  const shape = silhouettes[silhouette] ?? silhouettes.blossom
  return `
    <svg class="ph__art" viewBox="0 0 200 200" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      <circle class="ph-blob" cx="100" cy="98" r="72"/>
      <circle class="ph-dot ph-dot--a" cx="40" cy="48" r="5"/>
      <circle class="ph-dot ph-dot--b" cx="162" cy="60" r="7"/>
      <circle class="ph-dot ph-dot--a" cx="158" cy="150" r="5"/>
      ${shape}
    </svg>
    ${label ? `<span class="ph__label">${escape(label)}</span>` : ''}`
}

/** Builds a placeholder element that can stand in for an image. */
export function createPlaceholder({ silhouette, tone = 'cream', label = '', alt = '', className = '' } = {}) {
  const el = document.createElement('div')
  el.className = `ph ph--${tone} ${className}`.trim()
  if (alt) {
    el.setAttribute('role', 'img')
    el.setAttribute('aria-label', alt)
  } else {
    el.setAttribute('aria-hidden', 'true')
  }
  el.innerHTML = placeholderMarkup({ silhouette, label })
  return el
}

function replaceImage(img) {
  if (img.dataset.phApplied) return
  img.dataset.phApplied = ''
  const ph = createPlaceholder({
    silhouette: img.dataset.ph || 'blossom',
    tone: img.dataset.phTone || 'cream',
    label: img.dataset.phLabel ?? img.alt,
    alt: img.alt,
    className: img.className,
  })
  img.replaceWith(ph)
}

/** Watches every image marked with data-ph, including ones added later. */
export function initPlaceholders(root = document) {
  // `error` does not bubble, so listen in the capture phase.
  document.addEventListener(
    'error',
    (e) => {
      if (e.target instanceof HTMLImageElement && 'ph' in e.target.dataset) replaceImage(e.target)
    },
    true,
  )
  root.querySelectorAll('img[data-ph]').forEach((img) => {
    const eager = img.loading !== 'lazy'
    if (!img.getAttribute('src') || (eager && img.complete && img.naturalWidth === 0)) {
      replaceImage(img)
    }
  })
}
