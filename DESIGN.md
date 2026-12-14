# DESIGN.md — Little Nest

The single source of truth for every visual value in this project. When a
number or colour is needed, it is defined here and implemented through the
tokens in `src/styles/tokens.css`. Never hard-code a colour in a component or
section style; use `var(--token)`.

## Concept

**Little Nest — "Little Things. Big Love."** A warm, playful, modern baby
boutique. The feeling is a premium international baby shop: soft, editorial and
tactile, built around beautiful product cards. It deliberately avoids generic
pastel-gradient baby templates and childish cartoon overload. The product cards
are the visual centre of the page.

This is a **fictional Compass Digital portfolio concept**. No real business is
implied, and all products, prices and details are clearly labelled sample
content.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--cream` | `#FAF5ED` | Main page background |
| `--soft-white` | `#FFFDF9` | Cards and raised surfaces |
| `--butter` | `#F2D98B` | Highlights, emphasis underline, accent button on dark |
| `--peach` | `#E9B6A5` | Warm tints, bullets, decorative shapes |
| `--sage` | `#A9B9A0` | Section tints, "New" badge, decorative shapes |
| `--blue` | `#B9D1DC` | Section tints, decorative shapes (powder blue) |
| `--cocoa` | `#59483D` | Primary text, primary buttons, dark CTA panel, footer |

**Derived, accessibility-driven (verified against WCAG 2.2 AA):**

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#3D3029` | Strongest body/headline text on light (~10:1 on cream) |
| `--ink-soft` | `#6A584B` | Muted body text on light (~5.2:1 on cream, AA) |
| `--accent-ink` | `#A5543A` | Terracotta emphasis / links on **light** surfaces (~4.7:1, AA) |
| `--on-cocoa` | `#FDF7EC` | Text on cocoa surfaces |
| `--on-cocoa-muted` | `#D8C7B6` | Muted text on cocoa (AA) |

**Rule:** terracotta (`--accent-ink`) is for light surfaces only. On the cocoa
CTA panel and footer, emphasis uses `--butter`, because terracotta on cocoa
fails contrast.

Tints (`--peach-tint`, `--butter-tint`, `--sage-tint`, `--blue-tint`,
`--cream-deep`) are used as soft section backgrounds so each section has its own
gentle mood without hard colour blocks.

## Typography

- **Display:** `Baloo 2` (600–800) — a friendly, rounded display face for the
  playful oversized headlines.
- **Body / UI:** `Nunito Sans` (400–700) — a clean, warm humanist sans.
- Loaded from Google Fonts with `preconnect` and `display=swap`.

| Style | Setting |
|---|---|
| H1 | `clamp(2.9rem, 8.4vw, 6.5rem)`, weight 800, line-height ~1.02 |
| H2 | `clamp(2.1rem, 5vw, 4.25rem)` |
| H3 | `clamp(1.25rem, 2.4vw, 1.7rem)` |
| Lead | `clamp(1.0625rem, …, 1.3rem)` |
| Body | `1.0625rem / 1.65` |
| Eyebrow | `0.74rem`, uppercase, letter-spacing `0.16em`, weight 700 |

**Emphasis:** a headline's key word is written `*word*` in the data and rendered
as `<em>` with the `.em-script` treatment: a terracotta word sitting on a soft
butter highlight pill. On cocoa surfaces the word turns butter instead.

## Layout & components

| Element | Rule |
|---|---|
| Container | `max-width: 1280px`; side padding 32 / 24 / 18px (`--gutter`) |
| Radius | Soft and rounded: 14 / 22 / 32 / 44px, plus full pills |
| Buttons | Pill shaped. Primary = cocoa fill, cream text. Secondary = soft-white with cocoa outline. Min target 44px |
| Product cards | Soft-white, 32px radius, 4:5 media, gentle lift and quick-view on hover/focus |
| Badges | "New" = sage, "Featured" = cocoa |
| Focus | Visible 3px terracotta outline with offset on every control |
| Breakpoints | Mobile < 560, then 560 / 680 / 900 / 1000 / 1200 for grids; mobile menu below 900px |

## Motion

- **Stack:** GSAP 3 + ScrollTrigger, with Lenis smooth scrolling synced to the
  GSAP ticker (`src/js/smooth-scroll.js`).
- **Feel:** gentle and soft — scroll reveals (`data-reveal`), staggered groups,
  slow floating of decorative shapes and hero frames, smooth card hovers.
- **Performance:** animate `transform` and `opacity` only.
- **Reduced motion:** `prefers-reduced-motion` disables Lenis, floats and
  reveals; all content is fully visible without animation. Motion is never
  required to understand or use the page.

## Imagery

All product and lifestyle imagery is implemented as **original designed SVG
placeholders** (`src/js/placeholders.js`) in the brand palette, so the page is
complete and licence-clean with no third-party photos. Every image slot keeps a
meaningful `alt` and a `data-ph` silhouette, so real licensed photography can be
dropped into `public/assets/…` later without any markup change. A missing image
never shows a broken-image icon. See `CREDITS.md`.

## Truthfulness

No invented business facts: no real addresses, awards, customer counts,
ratings, testimonials, warranties, delivery promises or contact details.
Products and prices are fictional sample content, clearly labelled, and all
contact/social values in `src/config.js` are placeholders.
