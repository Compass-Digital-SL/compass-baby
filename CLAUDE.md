# CLAUDE.md — Little Nest project brief

Source of truth for every task in this repository. Read it, `DESIGN.md` and
`CREDITS.md` before changing any file.

## Project

- **Repository:** `Compass-Digital-SL/compass-baby`
- **Project name:** `little-nest`
- **What it is:** a warm, premium **landing-page** concept for **Little Nest**, a
  fictional baby-essentials boutique ("Little Things. Big Love.").
- **Who made it:** an independent Compass Digital portfolio concept. Never imply
  that a real business commissioned, approved or owns it.
- **Scope:** one polished landing page only.
- **Out of scope:** ecommerce backend, cart, checkout, payment, authentication,
  inventory, databases, live stock.

## Brand

Little Nest sells everyday essentials for newborns, babies and toddlers:
clothing, feeding, bath & care, toys, nursery & bedding, strollers & travel,
accessories and newborn essentials. Personality: warm, playful, premium,
gentle, memorable. Product cards are the visual centre of the page.

## Stack

- Vanilla HTML + CSS + modular ES modules, built with Vite.
- GSAP 3 + ScrollTrigger and Lenis (vendored from npm) for gentle motion.
- Baloo 2 (display) + Nunito Sans (body), Node 22.
- Server Components / frameworks are not used; this is a static page.

## Hard rules

- **Never invent facts:** no real addresses, awards, customer counts, ratings,
  testimonials, warranties, delivery promises or contact details. Products and
  prices are clearly labelled fictional sample content.
- **`DESIGN.md` decides every visual value.** Tokens live in
  `src/styles/tokens.css`; never hard-code colours in component/section styles.
- **Imagery:** original designed SVG placeholders only (`src/js/placeholders.js`).
  A missing image must show a designed placeholder, never a broken-image icon.
  Any real photography added later must be licence-verified and listed in
  `CREDITS.md`.
- **Accessibility:** WCAG 2.2 AA — contrast, visible focus, keyboard-operable
  menu and dialog, meaningful `alt`, skip link, `prefers-reduced-motion`.
- Forms and interactions are local, demo-only; they never send network requests.
- No new runtime dependency without asking first.

## Content lives in

- Business details, tagline, contact/social placeholders, currency → `src/config.js`
- Products (sample) → `src/data/products.js`
- Categories → `src/data/categories.js`
- Hero copy → `src/data/hero.js`

## Files

```
index.html
src/main.js               entry: styles, sections, smooth scroll, reveals, placeholders, nav
src/config.js             brand + demo placeholders + sample price formatter
src/data/*.js             hero copy, categories, products (sample content)
src/js/smooth-scroll.js   Lenis + GSAP ticker; scroll helpers; modal helpers
src/js/reveal.js          data-reveal scroll utilities
src/js/placeholders.js    designed SVG fallbacks for missing images
src/js/nav.js             header, anchors, header theme, mobile menu
src/js/hero.js            hero section + floating decoration
src/js/categories.js      8 category tiles (filter the grid)
src/js/products.js        Featured Products grid, filters, quick-view dialog
src/js/newborn.js         newborn editorial feature
src/js/essentials.js      everyday essentials list
src/js/story.js           brand story
src/js/closing.js         final CTA panel + footer
src/styles/tokens.css     design tokens
src/styles/base.css       reset, typography, focus, skip link, utilities
src/styles/components.css  buttons, chips, cards, badges, placeholder art
src/styles/sections.css   header, menu, section layouts, dialog, footer
public/favicon.svg        brand mark
public/assets/…           optional licensed photography (drop-in; placeholders otherwise)
```

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Git & deployment

- This is a showcase repository; the landing page is published on `main`.
- Preserve repository history; never force-push; never push to a personal repo.
- Deployed on Vercel (Compass Digital / team NUVIRA). Reuse the existing matching
  project; do not create duplicates.
