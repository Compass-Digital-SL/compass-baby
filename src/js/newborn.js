import { formatSamplePrice } from '../config.js'
import { products } from '../data/products.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function miniCard(p) {
  return `
    <li>
      <a class="mini-card" href="#products" data-filter="newborn" aria-label="${escape(p.name)} — view in the collection">
        <span class="mini-card__media">
          <img alt="${escape(p.alt ?? p.name)}" loading="lazy" decoding="async" draggable="false"
            data-ph="${p.silhouette}" data-ph-tone="${p.tone}" data-ph-label="${escape(p.name)} · placeholder" />
        </span>
        <span class="mini-card__name">${escape(p.name)}</span>
        <span class="mini-card__price">${formatSamplePrice(p.samplePrice)} <span class="mini-card__note">sample</span></span>
      </a>
    </li>`
}

/** "#newborn": soft editorial feature for the very first days. */
export function initNewborn() {
  const section = document.getElementById('newborn')
  if (!section) return
  const picks = products.filter((p) => p.newborn).slice(0, 4)

  section.innerHTML = `
    <div class="newborn__shapes" aria-hidden="true">
      <span class="blob blob--peach blob--soft"></span>
    </div>
    <div class="container newborn__inner">
      <div class="newborn__feature" data-reveal="scale">
        <div class="newborn__frame">
          <img alt="A close-up of a swaddled newborn's essentials laid out softly" draggable="false"
            data-ph="giftset" data-ph-tone="butter" data-ph-label="Newborn lifestyle placeholder" />
        </div>
        <span class="newborn__stamp" aria-hidden="true">
          <span>the first</span><strong>days</strong>
        </span>
      </div>
      <div class="newborn__copy">
        <p class="eyebrow" data-reveal="fade">Newborn collection</p>
        <h2 class="newborn__title em-script" id="newborn-title" data-reveal>Made for the <em>tiniest</em> beginnings.</h2>
        <p class="lead" data-reveal data-reveal-delay="0.05">
          Swaddles, soft knits, gentle care and first-day gift sets — the small, tender things that make the earliest
          weeks feel a little calmer.
        </p>
        <ul class="newborn__picks" role="list" data-reveal-group data-reveal-stagger="0.07">
          ${picks.map(miniCard).join('')}
        </ul>
        <a class="btn btn--primary newborn__cta" href="#products" data-filter="newborn" data-reveal data-reveal-delay="0.1">
          Shop newborn essentials <span class="btn__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </div>`
  section.setAttribute('aria-labelledby', 'newborn-title')
  section.removeAttribute('aria-label')
}
