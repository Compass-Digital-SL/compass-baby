/**
 * SAMPLE PRODUCT DATA: fictional concept products for the Little Nest boutique.
 *
 * Names, descriptions, feature labels and prices are demo values only. They
 * are not real products, offers or specifications, and must be replaced with
 * verified information before any real-world launch.
 *
 * Flags:
 *   featured  -> highlighted on the "Featured" collection tab
 *   newborn   -> shown in the "Made for the tiniest beginnings" section
 *   everyday  -> shown in the "Everyday essentials" section
 */
export const products = [
  {
    id: 'organic-romper',
    name: 'Organic Cotton Baby Romper',
    category: 'clothing',
    tagline: 'A soft first layer for everyday snuggles.',
    description:
      'A gentle pull-on romper in breathable organic cotton, with a wide envelope neckline and easy press-studs along the inseam for quick changes.',
    features: ['Organic cotton', 'Envelope neckline', 'Easy press-studs'],
    samplePrice: 3200,
    silhouette: 'romper',
    tone: 'peach',
    badge: 'New',
    featured: false,
    newborn: true,
  },
  {
    id: 'knit-blanket',
    name: 'Soft Knit Baby Blanket',
    category: 'nursery',
    tagline: 'A cosy wrap for naps and cuddles.',
    description:
      'A loosely knit blanket with a scalloped edge, light enough for layering and soft enough for the very first days at home.',
    features: ['Loose knit', 'Scalloped edge', 'Pram & cot size'],
    samplePrice: 4800,
    silhouette: 'blanket',
    tone: 'cream',
    badge: 'Featured',
    featured: true,
    newborn: true,
  },
  {
    id: 'newborn-gift-set',
    name: 'Newborn Gift Set',
    category: 'newborn',
    tagline: 'A thoughtful welcome for a brand-new arrival.',
    description:
      'A boxed set of first-day essentials: a swaddle, a bodysuit, a knotted hat and a soft comforter, ready to gift straight from the shelf.',
    features: ['Swaddle + bodysuit', 'Knotted hat', 'Gift-ready box'],
    samplePrice: 8900,
    silhouette: 'giftset',
    tone: 'butter',
    badge: 'Featured',
    featured: true,
    newborn: true,
  },
  {
    id: 'silicone-feeding-set',
    name: 'Silicone Feeding Set',
    category: 'feeding',
    tagline: 'Calmer mealtimes, fewer spills.',
    description:
      'A suction bowl, a soft-tip spoon and a roll-up bib in food-grade silicone that wipes clean in seconds.',
    features: ['Suction base', 'Soft-tip spoon', 'Wipe-clean bib'],
    samplePrice: 4200,
    silhouette: 'feedingset',
    tone: 'sage',
    badge: null,
    featured: false,
    everyday: true,
  },
  {
    id: 'feeding-bottle',
    name: 'Baby Feeding Bottle',
    category: 'feeding',
    tagline: 'An easy hold for little and big hands.',
    description:
      'An anti-colic bottle with a slow-flow teat and clear measure markings, shaped to be simple to grip and simple to clean.',
    features: ['Anti-colic teat', 'Clear markings', 'Easy to clean'],
    samplePrice: 2100,
    silhouette: 'bottle',
    tone: 'butter',
    badge: null,
    featured: false,
    everyday: true,
  },
  {
    id: 'wooden-activity-toy',
    name: 'Wooden Activity Toy',
    category: 'toys',
    tagline: 'Gentle play that grows with them.',
    description:
      'A stacking and sorting toy in smooth, rounded wood with water-based colour, made for curious hands and quiet focus.',
    features: ['Smooth wood', 'Water-based colour', 'Stack & sort'],
    samplePrice: 3600,
    silhouette: 'woodentoy',
    tone: 'sage',
    badge: 'New',
    featured: false,
  },
  {
    id: 'plush-teddy',
    name: 'Plush Teddy Bear',
    category: 'toys',
    tagline: 'A first friend for every adventure.',
    description:
      'A huggable teddy in brushed-soft plush with embroidered features and a weighted, cuddle-friendly body.',
    features: ['Brushed plush', 'Embroidered features', 'Cuddle weight'],
    samplePrice: 2900,
    silhouette: 'teddy',
    tone: 'peach',
    badge: 'Featured',
    featured: true,
    newborn: true,
  },
  {
    id: 'baby-bath-set',
    name: 'Baby Bath Set',
    category: 'bath',
    tagline: 'Soft landings after splash time.',
    description:
      'A hooded towel, a natural sponge and a gentle wash mitt, bundled for soothing top-to-toe bath routines.',
    features: ['Hooded towel', 'Natural sponge', 'Gentle wash mitt'],
    samplePrice: 3900,
    silhouette: 'bathset',
    tone: 'blue',
    badge: null,
    featured: false,
    everyday: true,
  },
  {
    id: 'storage-basket',
    name: 'Nursery Storage Basket',
    category: 'nursery',
    tagline: 'A tidy home for little things.',
    description:
      'A woven basket with soft rope handles, sized for blankets, toys and the small essentials that gather in a nursery.',
    features: ['Woven rope', 'Soft handles', 'Nursery sized'],
    samplePrice: 3400,
    silhouette: 'basket',
    tone: 'cream',
    badge: null,
    featured: false,
    everyday: true,
  },
  {
    id: 'sleeping-bag',
    name: 'Baby Sleeping Bag',
    category: 'newborn',
    tagline: 'Settled, snug and safe for sleep.',
    description:
      'A wearable sleeping bag with a two-way zip and adjustable shoulder snaps, keeping little ones cosy without loose covers.',
    features: ['Two-way zip', 'Shoulder snaps', 'Breathable fill'],
    samplePrice: 5600,
    silhouette: 'sleepingbag',
    tone: 'blue',
    badge: null,
    featured: false,
    newborn: true,
  },
  {
    id: 'stroller-organiser',
    name: 'Stroller Organiser',
    category: 'travel',
    tagline: 'Everything within easy reach.',
    description:
      'A clip-on organiser with insulated cup holders and a zip pocket, keeping bottles, keys and phone close on days out.',
    features: ['Insulated holders', 'Zip pocket', 'Universal clips'],
    samplePrice: 4400,
    silhouette: 'organiser',
    tone: 'blue',
    badge: null,
    featured: false,
    everyday: true,
  },
  {
    id: 'soft-baby-shoes',
    name: 'Soft Baby Shoes',
    category: 'accessories',
    tagline: 'First steps, softly supported.',
    description:
      'Flexible soft-sole shoes with a stretch collar that stays put, shaped to let little feet move and grow freely.',
    features: ['Soft flexible sole', 'Stay-put collar', 'Room to grow'],
    samplePrice: 2600,
    silhouette: 'shoes',
    tone: 'peach',
    badge: 'New',
    featured: false,
  },
]

export const getProduct = (id) => products.find((p) => p.id === id)

/** Human labels for category ids. */
export const categoryLabels = {
  clothing: 'Baby Clothing',
  feeding: 'Feeding Essentials',
  bath: 'Bath & Care',
  toys: 'Toys & Play',
  nursery: 'Nursery & Bedding',
  travel: 'Strollers & Travel',
  accessories: 'Baby Accessories',
  newborn: 'Newborn Essentials',
}

/** Filter chips for the Featured Products grid. */
export const productFilters = [
  { id: 'all', label: 'All' },
  { id: 'featured', label: 'Featured' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'feeding', label: 'Feeding' },
  { id: 'bath', label: 'Bath & Care' },
  { id: 'toys', label: 'Toys & Play' },
  { id: 'nursery', label: 'Nursery' },
  { id: 'travel', label: 'Travel' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'newborn', label: 'Newborn' },
]
