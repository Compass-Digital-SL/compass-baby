import { config } from '../config.js'
import { categories } from '../data/categories.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** "#cta": warm, memorable closing panel. */
export function initCta() {
  const section = document.getElementById('cta')
  if (!section) return

  section.innerHTML = `
    <div class="container">
      <div class="cta-panel" data-reveal="scale">
        <div class="cta-panel__shapes" aria-hidden="true">
          <span class="blob blob--butter"></span>
          <span class="blob blob--peach"></span>
          <span class="blob blob--blue"></span>
          <span class="cta-panel__sparkle">✦</span>
        </div>
        <p class="eyebrow eyebrow--center">Little Nest</p>
        <h2 class="cta-panel__title em-script">Ready for their next <em>little adventure</em>?</h2>
        <p class="cta-panel__lead">
          Explore the full collection and find the gentle, everyday pieces made for every little moment ahead.
        </p>
        <div class="cta-panel__actions">
          <a class="btn btn--primary btn--lg" href="#products">Explore the Collection <span class="btn__arrow" aria-hidden="true">→</span></a>
          <a class="btn btn--secondary btn--lg" href="#categories">Shop by category</a>
        </div>
      </div>
    </div>`
}

/** Site footer, built from config placeholders. No real contact details. */
export function initFooter() {
  const footer = document.getElementById('site-footer')
  if (!footer) return
  const { brand, contact, social, copyright, demo } = {
    ...config,
    demo: config.demo,
  }

  footer.innerHTML = `
    <div class="container site-footer__inner">
      <div class="site-footer__brand">
        <a class="logo" href="#top" aria-label="Little Nest, back to top">
          <svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <path d="M6 26c0-7 6-12 14-12s14 5 14 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M8 26c2.9 3.1 7.1 5 12 5s9.1-1.9 12-5" fill="none" stroke="var(--peach)" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="20" cy="20" r="3.8" class="logo__egg"/>
          </svg>
          <span class="logo__word">${escape(config.brand.name)}</span>
        </a>
        <p class="site-footer__tagline">${escape(config.brand.tagline)}</p>
        <p class="site-footer__concept">${escape(config.brand.concept)}</p>
      </div>

      <nav class="site-footer__col" aria-label="Shop">
        <h2 class="site-footer__heading">Shop</h2>
        <ul role="list" class="site-footer__links">
          ${categories
            .map((c) => `<li><a href="#products" data-filter="${c.filter}">${escape(c.name)}</a></li>`)
            .join('')}
        </ul>
      </nav>

      <nav class="site-footer__col" aria-label="Explore">
        <h2 class="site-footer__heading">Explore</h2>
        <ul role="list" class="site-footer__links">
          <li><a href="#products">Featured products</a></li>
          <li><a href="#newborn">Newborn collection</a></li>
          <li><a href="#essentials">Everyday essentials</a></li>
          <li><a href="#story">Our story</a></li>
        </ul>
      </nav>

      <div class="site-footer__col">
        <h2 class="site-footer__heading">Say hello</h2>
        <ul role="list" class="site-footer__contact">
          <li><span class="site-footer__label">${escape(contact.email.label)}</span> ${escape(contact.email.value)}</li>
          <li><span class="site-footer__label">${escape(contact.phone.label)}</span> ${escape(contact.phone.value)}</li>
          <li><span class="site-footer__label">${escape(contact.location.label)}</span> ${escape(contact.location.value)}</li>
        </ul>
        <ul role="list" class="site-footer__social">
          ${social.map((s) => `<li><span class="site-footer__chip">${escape(s.label)}</span></li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="container site-footer__bar">
      <p class="site-footer__demo">${escape(demo.notice)}</p>
      <div class="site-footer__bottom">
        <p class="site-footer__copy">${escape(copyright ?? config.brand.copyright)}</p>
        <a class="site-footer__top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </div>`
}
