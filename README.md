# Little Nest

A warm, premium baby-essentials boutique **landing page** — a Compass Digital
portfolio concept.

> **Little Things. Big Love.** · *A little world of wonder.*

Little Nest is a **fictional** brand. Every product, price and detail on the
page is clearly labelled sample content; nothing is sold, sent or stored.

## Stack

- Vanilla HTML + CSS, modular ES modules (no framework)
- [Vite](https://vitejs.dev/) build tooling
- [GSAP](https://gsap.com/) + ScrollTrigger and [Lenis](https://lenis.darkroom.engineering/) for gentle scroll motion (vendored from npm)
- Google Fonts: Baloo 2 (display) + Nunito Sans (body)
- Node 22

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # serve the production build
```

## Page structure

```
header (fixed)         logo, nav, shopping-bag icon, Shop Collection CTA
#hero                  "A little world of wonder" — copy, buttons, layered visual
#categories            Shop by category — 8 editorial tiles that filter the grid
#products              Featured Products — filterable grid + quick-view dialog (the centrepiece)
#newborn               "Made for the tiniest beginnings" — newborn editorial
#essentials            "The practical little heroes" — everyday picks
#story                 "Little moments matter" — brand story
#cta                   "Ready for their next little adventure?" — closing panel
footer                 placeholder contact/social, demo notice
```

## Key interactions

- **Category filtering:** category tiles and filter chips (including a
  *Featured* tab) filter the product grid; the count is announced via
  `aria-live`.
- **Quick view:** each product opens a native `<dialog>` with a larger image,
  description, sample price and close button — focus-trapped, closes on Escape /
  backdrop / ✕, and returns focus to the opener. No cart or checkout.
- **Navigation:** smooth anchor scrolling with a fixed-header offset, an active
  link indicator, and an accessible mobile menu below 900px.

## Design & content rules

- `DESIGN.md` is the source of truth for every visual value; tokens live in
  `src/styles/tokens.css`.
- Content lives in `src/config.js` and `src/data/*.js`. Prices are illustrative
  sample values (prefixed `Rs`) and must be replaced before any real launch.
- **No invented facts:** no real addresses, awards, ratings, testimonials,
  warranties, delivery promises or contact details.
- **Imagery:** all visuals are original designed SVG placeholders — no
  third-party photos. Real photography can be dropped into `public/assets/…`
  later. See `CREDITS.md`.

## Accessibility & quality

- Targets WCAG 2.2 AA: verified colour contrast, visible focus, keyboard-
  operable menu and dialog, meaningful `alt` text, a skip link, and full
  `prefers-reduced-motion` support.
- Responsive from 360px up; no horizontal overflow; product rails/grids reflow
  from 1 to 4 columns.
- QA checked with Playwright across desktop and iPhone emulation: sections
  render, filters work, the quick-view dialog opens/closes, the mobile menu
  works, no broken images and no console errors.

## Project

Little Nest is an independent Compass Digital portfolio concept. It is not a
real business and implies no affiliation with any real company.
