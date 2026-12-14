import { formatSamplePrice } from '../config.js'
import { getProduct, products, productFilters, categoryLabels } from '../data/products.js'
import { gsap, lockScroll, prefersReducedMotion, trapTab, unlockScroll } from './smooth-scroll.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const matches = (p, filter) =>
  filter === 'all' || (filter === 'featured' ? p.featured : p.category === filter)

function badgeMarkup(p) {
  if (!p.badge) return ''
  const mod = p.badge.toLowerCase() === 'new' ? 'new' : 'featured'
  return `<span class="product-badge product-badge--${mod}">${escape(p.badge)}</span>`
}

function cardMarkup(p) {
  return `
    <li class="products__item" data-category="${p.category}" data-featured="${p.featured ? 'true' : 'false'}">
      <article class="product-card product-card--${p.tone}" aria-labelledby="pc-${p.id}">
        <div class="product-card__media">
          <img alt="${escape(p.alt ?? p.name)}" loading="lazy" decoding="async" draggable="false"
            data-ph="${p.silhouette}" data-ph-tone="${p.tone}" data-ph-label="${escape(p.name)} · image placeholder" />
          ${badgeMarkup(p)}
          <button class="product-card__quick" type="button" data-product="${p.id}" aria-haspopup="dialog">
            Quick view<span class="visually-hidden">: ${escape(p.name)}</span>
          </button>
        </div>
        <div class="product-card__body">
          <div class="product-meta">
            <span class="product-meta__category">${escape(categoryLabels[p.category] ?? p.category)}</span>
            <span class="chip chip--sample">Sample</span>
          </div>
          <h3 class="product-card__name" id="pc-${p.id}">${escape(p.name)}</h3>
          <p class="product-card__tagline">${escape(p.tagline)}</p>
          <div class="product-card__foot">
            <p class="product-card__price">
              <span class="product-meta__price">${formatSamplePrice(p.samplePrice)}</span>
              <span class="product-card__price-note">sample price</span>
            </p>
            <button class="btn btn--secondary btn--sm product-card__cta" type="button" data-product="${p.id}"
              aria-haspopup="dialog">View<span class="visually-hidden">: ${escape(p.name)}</span></button>
          </div>
        </div>
      </article>
    </li>`
}

function dialogMarkup(p) {
  return `
    <div class="pd__inner">
      <button class="pd__close" type="button" data-pd-close aria-label="Close product details">
        <span aria-hidden="true">✕</span>
      </button>
      <div class="pd__media pd__media--${p.tone}">
        <img alt="${escape(p.alt ?? p.name)}" decoding="async"
          data-ph="${p.silhouette}" data-ph-tone="${p.tone}" data-ph-label="${escape(p.name)} · image placeholder" />
        ${badgeMarkup(p)}
      </div>
      <div class="pd__body">
        <div class="product-meta">
          <span class="product-meta__category">${escape(categoryLabels[p.category] ?? p.category)}</span>
          <span class="chip chip--sample">Sample information</span>
        </div>
        <h2 class="pd__title" id="pd-title">${escape(p.name)}</h2>
        <p class="pd__tagline">${escape(p.tagline)}</p>
        <p class="pd__desc">${escape(p.description)}</p>
        <h3 class="pd__subhead">A few details</h3>
        <ul class="pd__features" role="list">
          ${p.features.map((f) => `<li>${escape(f)}</li>`).join('')}
        </ul>
        <p class="pd__price">
          <span class="product-meta__price">${formatSamplePrice(p.samplePrice)}</span>
          <span class="product-card__price-note">sample price · not a real offer</span>
        </p>
        <p class="pd__note">
          Sample information for a concept product. No purchase, stock or delivery details are shown.
        </p>
        <div class="pd__actions">
          <a class="btn btn--primary" href="#categories">Browse the collection</a>
          <a class="btn btn--secondary" href="#cta">Ask about this piece</a>
        </div>
      </div>
    </div>`
}

/** "#products": filterable Featured Products grid with a quick-view dialog. */
export function initProducts() {
  const section = document.getElementById('products')
  if (!section) return

  section.innerHTML = `
    <div class="container products__head">
      <p class="eyebrow" data-reveal="fade">Featured products</p>
      <h2 class="products__title em-script" id="products-title" data-reveal>Little favourites, <em>beautifully</em> chosen.</h2>
      <p class="products__notice" data-reveal data-reveal-delay="0.05">
        <span class="chip chip--sample">Sample catalogue</span>
        Concept products and clearly illustrative sample prices. Nothing here is a real offer.
      </p>
      <div class="products__toolbar" data-reveal data-reveal-delay="0.1">
        <div class="products__filters" role="group" aria-label="Filter products by collection">
          ${productFilters
            .map(
              (c, i) =>
                `<button class="chip" type="button" data-filter-chip="${c.id}" aria-pressed="${i === 0}">${escape(
                  c.label,
                )}</button>`,
            )
            .join('')}
        </div>
        <p class="products__count" aria-live="polite"></p>
      </div>
    </div>
    <div class="container">
      <ul class="products__grid" role="list">
        ${products.map(cardMarkup).join('')}
      </ul>
      <p class="products__empty" hidden>No products in this collection yet.</p>
    </div>`
  section.setAttribute('aria-labelledby', 'products-title')
  section.removeAttribute('aria-label')

  const items = [...section.querySelectorAll('.products__item')]
  const chips = [...section.querySelectorAll('[data-filter-chip]')]
  const count = section.querySelector('.products__count')
  const empty = section.querySelector('.products__empty')

  function setCount(filter) {
    const n = items.filter((i) => !i.hidden).length
    const label = productFilters.find((c) => c.id === filter)?.label
    count.textContent = `Showing ${n} sample ${n === 1 ? 'product' : 'products'}${
      filter !== 'all' ? ` · ${label}` : ''
    }`
    empty.hidden = n !== 0
  }

  function applyFilter(filter) {
    if (!productFilters.some((c) => c.id === filter)) return
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filterChip === filter)))
    const grid = section.querySelector('.products__grid')
    const swap = () => {
      items.forEach((i) => {
        const p = getProduct(i.querySelector('[data-product]').dataset.product)
        i.hidden = !matches(p, filter)
      })
      setCount(filter)
    }
    if (prefersReducedMotion()) return swap()
    gsap.to(grid, {
      opacity: 0,
      y: 8,
      duration: 0.15,
      ease: 'power1.in',
      onComplete: () => {
        swap()
        gsap.fromTo(grid, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' })
      },
    })
  }

  section.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter-chip]')
    if (chip && chip.getAttribute('aria-pressed') !== 'true') applyFilter(chip.dataset.filterChip)
  })

  // Category tile links preselect a filter, then nav.js scrolls here.
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-filter][href="#products"]')
    if (link) applyFilter(link.dataset.filter)
  })

  /* ---------------- Quick-view dialog ---------------- */
  const dialog = document.createElement('dialog')
  dialog.className = 'product-dialog'
  dialog.setAttribute('aria-labelledby', 'pd-title')
  document.body.append(dialog)
  let opener = null
  let returnFocus = true

  function openDialog(id, trigger) {
    const p = getProduct(id)
    if (!p) return
    opener = trigger
    returnFocus = true
    dialog.innerHTML = dialogMarkup(p)
    lockScroll()
    dialog.showModal()
    dialog.querySelector('[data-pd-close]').focus()
  }

  function closeDialog({ restore = true } = {}) {
    returnFocus = restore
    unlockScroll()
    if (dialog.open) dialog.close()
  }

  dialog.addEventListener('keydown', (e) => trapTab(e, dialog))
  dialog.addEventListener('close', () => {
    unlockScroll()
    if (returnFocus) opener?.focus({ preventScroll: true })
  })
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-pd-close]')) return closeDialog()
    if (e.target.closest('a[href^="#"]')) closeDialog({ restore: false })
  })

  section.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-product]')
    if (btn) openDialog(btn.dataset.product, btn)
  })

  setCount('all')
}
