import { products } from '../data/products.js'
import { categoryLabels } from '../data/products.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function row(p) {
  return `
    <li>
      <a class="ess-card ess-card--${p.tone}" href="#products" data-filter="${p.category}"
        aria-label="${escape(p.name)} — view in the collection">
        <span class="ess-card__media">
          <img alt="${escape(p.alt ?? p.name)}" loading="lazy" decoding="async" draggable="false"
            data-ph="${p.silhouette}" data-ph-tone="${p.tone}" data-ph-label="${escape(p.name)} · placeholder" />
        </span>
        <span class="ess-card__text">
          <span class="ess-card__cat">${escape(categoryLabels[p.category] ?? p.category)}</span>
          <span class="ess-card__name">${escape(p.name)}</span>
          <span class="ess-card__desc">${escape(p.tagline)}</span>
        </span>
        <span class="ess-card__arrow" aria-hidden="true">→</span>
      </a>
    </li>`
}

/** "#essentials": practical everyday picks for parents. */
export function initEssentials() {
  const section = document.getElementById('essentials')
  if (!section) return
  const picks = products.filter((p) => p.everyday).slice(0, 6)

  section.innerHTML = `
    <div class="container ess__head">
      <p class="eyebrow" data-reveal="fade">Everyday essentials</p>
      <h2 class="ess__title em-script" id="essentials-title" data-reveal>The <em>practical</em> little heroes.</h2>
      <p class="ess__intro lead" data-reveal data-reveal-delay="0.05">
        Feeding, bath, nursery and days-out picks that quietly make the routine of each day that little bit easier.
      </p>
    </div>
    <div class="container">
      <ul class="ess__grid" role="list" data-reveal-group data-reveal-stagger="0.06">
        ${picks.map(row).join('')}
      </ul>
    </div>`
  section.setAttribute('aria-labelledby', 'essentials-title')
  section.removeAttribute('aria-label')
}
