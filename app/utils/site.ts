const PRICE_BEFORE_VAT = 280
const VAT_RATE = 0.18
const PRICE_WITH_VAT = Math.round(PRICE_BEFORE_VAT * (1 + VAT_RATE))

export const site = {
  name: 'משה מאיר — תיקון תריסים',
  shortName: 'תריסי משה מאיר',
  tagline: 'תיקון תריסי גלילה ידניים וחלונות הזזה — גוש דן',
  phone: '0506-909095',
  phoneDisplay: '050-690-9095',
  phoneTel: '+972506909095',
  whatsapp: 'https://wa.me/972506909095',
  area: 'גוש דן',
  city: 'תל אביב',
  price: PRICE_BEFORE_VAT,
  priceWithVat: PRICE_WITH_VAT,
  vatRate: VAT_RATE,
  priceLabel: `${PRICE_BEFORE_VAT} ₪ + מע"מ`,
  priceLabelWithTotal: `${PRICE_BEFORE_VAT} ₪ + מע"מ (${PRICE_WITH_VAT} ₪)`,
  url: 'https://tris4u.co.il',
  defaultTitle: `משה מאיר — תיקון תריסים בתל אביב | מחיר קבוע ${PRICE_BEFORE_VAT} ₪ + מע"מ`,
  defaultDescription: `משה מאיר — תיקון תריסי גלילה ידניים, החלפת רצועות, מנגנונים וחלונות הזזה מאלומיניום בגוש דן. לא מתקן תריסים חשמליים, תריסי חנויות או זגגות. ${PRICE_BEFORE_VAT} ₪ + מע"מ (${PRICE_WITH_VAT} ₪) לתריס מתקפל.`,
} as const

export type PageSeo = {
  title: string
  description: string
  path: string
}

export const pages: Record<string, PageSeo> = {
  '/': {
    title: 'משה מאיר — תיקון תריסים וחלונות הזזה | גוש דן',
    description:
      `תיקון תריסי גלילה ידניים, החלפת רצועות, מנגנונים וחלונות הזזה מאלומיניום בגוש דן. לא תריסים חשמליים, לא תריסי חנויות, לא זגגות. ${PRICE_BEFORE_VAT} ₪ + מע"מ (${PRICE_WITH_VAT} ₪) לתריס.`,
    path: '/',
  },
  '/shirutim': {
    title: 'שירותי תיקון תריסים וחלונות | משה מאיר, גוש דן',
    description:
      'תיקון תריסי גלילה ידניים, החלפת רצועות, מנגנוני תריס, חלונות הזזה מאלומיניום, מנעולים וכיוון חלונות שנתקעים. לא מתקן חשמלי, חנויות או זגגות.',
    path: '/shirutim',
  },
  '/halonot-hazaza': {
    title: 'תיקון חלונות הזזה מאלומיניום | מנעולים וכיוון — משה מאיר',
    description:
      'תיקון חלונות הזזה מאלומיניום, מנעולים לחלונות הזזה וכיוון חלונות שנתקעים בגוש דן. לא מחליף זכוכיות ולא עובד זגגות.',
    path: '/halonot-hazaza',
  },
  '/prices': {
    title: `מחירי תיקון תריסים | ${PRICE_BEFORE_VAT} ₪ + מע"מ לתריס מתקפל — משה מאיר`,
    description: `מחיר קבוע ${PRICE_BEFORE_VAT} ₪ + מע"מ (${PRICE_WITH_VAT} ₪) לכל תריס מתקפל — חלון או דלת למרפסת. ללא תוספות באמצע העבודה. תיקון תריסים בתל אביב וגוש דן.`,
    path: '/prices',
  },
  '/mitkapel': {
    title: 'תיקון תריסי גלילה ידניים | החלפת רצועות ומנגנונים — משה מאיר',
    description:
      `תיקון תריסי גלילה ידניים (מתקפלים), החלפת רצועות וחבלים, תיקון מנגנוני תריס — ${PRICE_BEFORE_VAT} ₪ + מע"מ (${PRICE_WITH_VAT} ₪) לתריס בגוש דן. לא תריסים חשמליים.`,
    path: '/mitkapel',
  },
  '/hazaza': {
    title: 'תיקון תריסי הזזה | גלגלים, מנופים, שלות — משה מאיר',
    description:
      'תיקון תריסי הזזה במרפסות — החלפת גלגלים, מנופים, סגרים ושלות. שירות בגוש דן. התקשרו לייעוץ ותיאום.',
    path: '/hazaza',
  },
  '/contact': {
    title: 'צרו קשר — הזמנת תיקון תריסים | משה מאיר, גוש דן',
    description:
      'התקשרו ל-050-690-9095 להזמנת תיקון תריסים בגוש דן. משה מאיר — הוגן, אמין, זול וזריז.',
    path: '/contact',
  },
}
