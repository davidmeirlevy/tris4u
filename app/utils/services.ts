import { site } from '~/utils/site'

export type OfferedService = {
  title: string
  description: string
  link?: string
}

export const offeredServices: OfferedService[] = [
  {
    title: 'תיקון תריסי גלילה ידניים',
    description:
      `תריסים מתקפלים עם חבל — חלון או דלת למרפסת, עם ארגז או בלי. מחיר קבוע ${site.priceLabelWithTotal} לתריס.`,
    link: '/mitkapel',
  },
  {
    title: 'החלפת רצועות לתריס',
    description: 'רצועות שמרימות את התריס, חבלים שנקרעו — החלפה מקצועית עם אחריות.',
    link: '/mitkapel',
  },
  {
    title: 'תיקון מנגנוני תריס',
    description: 'קפיצים, שלבים שבורים, מנגנוני הרמה וגלילה — תיקון מלא של מנגנון התריס.',
    link: '/mitkapel',
  },
  {
    title: 'תיקון חלונות הזזה מאלומיניום',
    description: 'גלגלים, מסילות, שלות ופרופילים — תיקון חלונות הזזה בבית ובמרפסת.',
    link: '/halonot-hazaza',
  },
  {
    title: 'תיקון מנעולים לחלונות הזזה',
    description: 'מנעולים תקולים, ידיות וסגרים — החזרת החלון לסגירה ובטיחות תקינה.',
    link: '/halonot-hazaza',
  },
  {
    title: 'כיוון ותיקון חלונות שנתקעים',
    description: 'חלון שלא נפתח או לא נסגר? כיוון, שחרור ותיקון — בלי להחליף את כל החלון.',
    link: '/halonot-hazaza',
  },
]

export const excludedServices = [
  'לא מתקן תריסים חשמליים',
  'לא מתקן תריסי חנויות',
  'לא מחליף זכוכיות ולא מבצע עבודות זגגות',
] as const
