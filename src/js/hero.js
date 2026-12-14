import { hero } from '../data/hero.js'
import { gsap, prefersReducedMotion } from './smooth-scroll.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Renders *word* emphasis as <em>. */
const withEm = (s) => escape(s).replace(/\*([^*]+)\*/g, '<em>$1</em>')

/** "#hero": warm boutique opening with copy, buttons and a layered visual. */
export function initHero() {
  const section = document.getElementById('hero')
  if (!section) return

  section.innerHTML = `
    <div class="hero__shapes" aria-hidden="true">
      <span class="blob blob--butter" data-float="1"></span>
      <span class="blob blob--sage" data-float="2"></span>
      <span class="blob blob--blue" data-float="3"></span>
      <span class="hero__sparkle hero__sparkle--1">✦</span>
      <span class="hero__sparkle hero__sparkle--2">✦</span>
    </div>
    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="eyebrow" data-reveal="fade">${escape(hero.eyebrow)}</p>
        <h1 class="hero__title em-script" id="hero-title" data-reveal>${withEm(hero.title)}</h1>
        <p class="hero__lead lead" data-reveal data-reveal-delay="0.05">${escape(hero.lead)}</p>
        <div class="hero__actions" data-reveal data-reveal-delay="0.1">
          ${hero.actions
            .map(
              (a) =>
                `<a class="btn btn--${a.variant === 'primary' ? 'primary' : 'secondary'}" href="${a.href}">${escape(
                  a.label,
                )}${a.variant === 'primary' ? '<span class="btn__arrow" aria-hidden="true">→</span>' : ''}</a>`,
            )
            .join('')}
        </div>
        <ul class="hero__notes" role="list" data-reveal-group data-reveal-delay="0.2">
          ${hero.notes.map((n) => `<li class="hero__note">${escape(n)}</li>`).join('')}
        </ul>
      </div>

      <div class="hero__visual" data-reveal="scale" data-reveal-delay="0.1">
        <div class="hero__frame hero__frame--main">
          <img alt="A softly lit arrangement of baby essentials in a warm nursery" draggable="false"
            data-ph="blanket" data-ph-tone="peach" data-ph-label="Lifestyle photo placeholder" />
        </div>
        <div class="hero__frame hero__frame--teddy" data-float="2">
          <img alt="A soft plush teddy bear" draggable="false"
            data-ph="teddy" data-ph-tone="butter" data-ph-label="Product photo placeholder" />
        </div>
        <div class="hero__frame hero__frame--bottle" data-float="1">
          <img alt="A baby feeding bottle" draggable="false"
            data-ph="bottle" data-ph-tone="sage" data-ph-label="Product photo placeholder" />
        </div>
        <div class="hero__badge" data-float="3">
          <span class="hero__badge-big">Little</span>
          <span class="hero__badge-small">things, big love</span>
        </div>
      </div>
    </div>
    <p class="hero__demo-note container">${escape(
      'Little Nest is a fictional boutique concept by Compass Digital. Products and prices shown are sample content.',
    )}</p>`

  // Gentle floating motion on decorative elements (desktop + motion only).
  if (prefersReducedMotion()) return
  gsap.utils.toArray('[data-float]').forEach((el, i) => {
    gsap.to(el, {
      y: i % 2 ? 16 : -16,
      x: i % 3 ? 8 : -8,
      duration: 3.4 + (i % 3),
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      delay: i * 0.25,
    })
  })
}
