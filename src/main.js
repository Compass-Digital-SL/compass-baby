import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/sections.css'

import { config } from './config.js'
import { initSmoothScroll, ScrollTrigger } from './js/smooth-scroll.js'
import { initReveals } from './js/reveal.js'
import { initPlaceholders } from './js/placeholders.js'
import { initNav } from './js/nav.js'
import { initHero } from './js/hero.js'
import { initCategories } from './js/categories.js'
import { initProducts } from './js/products.js'
import { initNewborn } from './js/newborn.js'
import { initEssentials } from './js/essentials.js'
import { initStory } from './js/story.js'
import { initCta, initFooter } from './js/closing.js'

// Render sections first so placeholders and reveals see their markup.
initHero()
initCategories()
initProducts()
initNewborn()
initEssentials()
initStory()
initCta()
initFooter()

initPlaceholders()
initSmoothScroll()
initNav()
initReveals()

// Hide the preloader once the hero is ready (or soon after, as a failsafe).
function hidePreloader() {
  const pre = document.getElementById('preloader')
  if (!pre) return
  pre.classList.add('is-hidden')
  setTimeout(() => pre.remove(), 600)
}
if (document.readyState === 'complete') hidePreloader()
else window.addEventListener('load', hidePreloader)
setTimeout(hidePreloader, 2000)

// Fonts and late images change layout: keep ScrollTrigger positions accurate.
document.fonts?.ready.then(() => ScrollTrigger.refresh())
window.addEventListener('load', () => ScrollTrigger.refresh())

document.documentElement.dataset.demo = String(config.demo.isDemo)
