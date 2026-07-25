// https://nuxt.com/docs/api/configuration/nuxt-config
import { site } from './app/utils/site'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/tris4u.css'],
  app: {
    head: {
      htmlAttrs: { dir: 'rtl', lang: 'he' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: site.defaultTitle,
      meta: [
        { name: 'description', content: site.defaultDescription },
        {
          name: 'keywords',
          content:
            'תיקון תריסים, תיקון תריסי גלילה ידניים, החלפת רצועות לתריס, תיקון מנגנוני תריס, תיקון חלונות הזזה מאלומיניום, תיקון מנעולים לחלונות הזזה, כיוון חלונות שנתקעים, תיקון תריסים בתל אביב, תריסים מתקפלים, משה מאיר',
        },
        { name: 'author', content: 'משה מאיר' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:site_name', content: site.shortName },
        { property: 'og:locale', content: 'he_IL' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  routeRules: {
    '/': { prerender: true },
    '/prices': { prerender: true },
    '/mitkapel': { prerender: true },
    '/hazaza': { prerender: true },
    '/contact': { prerender: true },
    '/shirutim': { prerender: true },
    '/halonot-hazaza': { prerender: true },
  },
})
