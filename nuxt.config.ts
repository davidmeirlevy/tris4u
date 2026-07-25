// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/tris4u.css'],
  app: {
    head: {
      htmlAttrs: { dir: 'rtl', lang: 'he' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        {
          name: 'keywords',
          content:
            'תיקון תריסים, תיקון תריסים במרכז, תריסים, תריסי הזזה, תיקון תריסים, תיקוני תריסים, תיקון תריסים בתל אביב, תיקון תריסים ת\'\'א, תריסים מתקפלים, תיקון חלונות',
        },
        {
          name: 'description',
          content: 'משה מאיר מומחה לתיקון תריסים מתקפלים ללא ארגז בתל אביב',
        },
      ],
    },
  },
  routeRules: {
    '/': { prerender: true },
    '/prices': { prerender: true },
    '/mitkapel': { prerender: true },
    '/hazaza': { prerender: true },
    '/contact': { prerender: true },
  },
})
