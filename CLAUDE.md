# tris4u — agent context

Hebrew RTL marketing site for **משה מאיר**, blind repair in Tel Aviv (Gush Dan).

## What this project is

- A **Nuxt 4** fork of https://tris4u.co.il
- **5 static pages** with original copy preserved
- **SSR** in dev/production (`nuxt build`); **SSG** via `nuxt generate` (routes prerendered in `nuxt.config.ts`)

## What this project is not

- Not part of the **secretary** monorepo — lives at `../tris4u` next to `../secretary`
- Not a redesign task — the first milestone is **content parity only**; improvements are separate sessions

## Working locally

```bash
cd c:/dev/tris4u   # or ../tris4u from secretary
npm install
npm run dev
```

## Key files

| Path | Purpose |
|---|---|
| `app/pages/*.vue` | Route content (Hebrew copy from original site) |
| `app/layouts/default.vue` | Header, nav slot, footer tagline |
| `app/components/SiteNav.vue` | Main menu links |
| `app/assets/css/tris4u.css` | Site styles (green/gray theme) |
| `nuxt.config.ts` | RTL head, SEO meta, prerender rules |

## Conventions

- Keep **RTL** and **Hebrew** copy unless the user asks otherwise
- Match original URL paths: `/`, `/prices`, `/mitkapel`, `/hazaza`, `/contact`
- Phone: **0506-909095** (also formatted as 050-6-90-90-95 on some pages)
- Flat price messaging: **280 ₪ per folding blind, all-inclusive**

## When improving the site

Ask what kind of improvement is wanted (design, SEO, performance, contact form, deployment). The fork intentionally stops at static parity.
