import { categories } from '../data/categories.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function tileMarkup(c, i) {
  // Vary sizes for an editorial, non-uniform grid.
  const feature = i === 0 || i === 3 ? ' cat-tile--feature' : ''
  return `
    <li class="cats__item${feature}">
      <a class="cat-tile cat-tile--${c.tone}" href="#products" data-filter="${c.filter}" aria-label="${escape(
        c.name,
      )} — shop this category">
        <span class="cat-tile__media">
          <img alt="${escape(c.alt)}" loading="lazy" decoding="async" draggable="false"
            data-ph="${c.silhouette}" data-ph-tone="${c.tone}" data-ph-label="${escape(c.name)} · image placeholder" />
        </span>
        <span class="cat-tile__body">
          <span class="cat-tile__line">${escape(c.line)}</span>
          <span class="cat-tile__name">${escape(c.name)}</span>
          <span class="cat-tile__desc">${escape(c.description)}</span>
          <span class="cat-tile__cta">Shop now <span class="btn__arrow" aria-hidden="true">→</span></span>
        </span>
      </a>
    </li>`
}

/** "#categories": Shop by category — eight editorial tiles that filter the grid. */
export function initCategories() {
  const section = document.getElementById('categories')
  if (!section) return

  section.innerHTML = `
    <div class="container cats__head">
      <p class="eyebrow" data-reveal="fade">Shop by category</p>
      <h2 class="cats__title em-script" id="categories-title" data-reveal>Find just the right <em>little</em> things.</h2>
      <p class="cats__intro lead" data-reveal data-reveal-delay="0.05">
        Eight gentle edits, from the very first days to busy toddler adventures. Pick a corner of the nest to explore.
      </p>
    </div>
    <div class="container">
      <ul class="cats__grid" role="list" data-reveal-group data-reveal-stagger="0.06">
        ${categories.map(tileMarkup).join('')}
      </ul>
    </div>`
  section.setAttribute('aria-labelledby', 'categories-title')
  section.removeAttribute('aria-label')
}
