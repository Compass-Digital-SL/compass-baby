/**
 * Editable business details for the Little Nest concept.
 *
 * DEMO CONFIGURATION: Little Nest is a fictional baby-essentials boutique.
 * Every contact, social and price value below is a placeholder and must be
 * replaced with real, verified business information before any real launch.
 */
export const config = {
  brand: {
    name: 'Little Nest',
    wordmark: 'Little Nest',
    tagline: 'Little Things. Big Love.',
    concept: 'Fictional portfolio concept by Compass Digital',
    copyright: '© 2026 Little Nest — Fictional portfolio concept',
  },

  // Placeholder contact details: intentionally non-functional.
  contact: {
    email: { label: 'Email', value: 'hello@example.com (placeholder)', href: null },
    phone: { label: 'Phone', value: 'Phone number to be confirmed', href: null },
    location: { label: 'Visit', value: 'Boutique location to be confirmed', href: null },
  },

  // Neutral social placeholders: they do not link to real accounts.
  social: [
    { label: 'Instagram (placeholder)', href: null },
    { label: 'Pinterest (placeholder)', href: null },
    { label: 'Facebook (placeholder)', href: null },
  ],

  // Display setting for SAMPLE prices only. Rendered with a plain "Rs" prefix
  // to avoid locale-dependent currency formatting across browsers.
  currency: { symbol: 'Rs', locale: 'en-US' },

  demo: {
    isDemo: true,
    notice:
      'Frontend preview with sample content. Products, prices and details are fictional; nothing is sold, sent or stored.',
  },
}

/** Formats a SAMPLE price for display. Not a real offer. */
export function formatSamplePrice(amount) {
  const n = new Intl.NumberFormat(config.currency.locale, { maximumFractionDigits: 0 }).format(amount)
  return `${config.currency.symbol} ${n}`
}
