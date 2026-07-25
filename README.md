# tris4u

Static Hebrew marketing site for **משה מאיר — תיקון תריסים** (blind repair in Tel Aviv).

This repo is a **Nuxt fork** of the live site at [tris4u.co.il](https://tris4u.co.il). Content matches the original; UX and SEO are tuned for lead generation (click-to-call, WhatsApp, trust signals, per-page meta, JSON-LD, sitemap).

## Stack

- **Nuxt 4** — SSR by default
- **SSG** — all seven routes are prerendered (`routeRules` + `npm run generate`)
- **RTL Hebrew** — `dir="rtl"` and `lang="he"`

## Pages (match original URLs)

| Route | Content |
|---|---|
| `/` | Home — services, exclusions, flat 280 ₪ pricing |
| `/shirutim` | Full service list — what Moshe does and does not do |
| `/prices` | Pricing details |
| `/mitkapel` | Manual rolling blinds — care guide and repair |
| `/halonot-hazaza` | Aluminum sliding windows — locks, alignment, stuck windows |
| `/hazaza` | Sliding blinds guide |
| `/contact` | Phone and service area |

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build & preview

```bash
# SSR production build
npm run build
npm run preview

# Static site generation (SSG)
npm run generate
npm run preview
```

## Repo layout

- `app/pages/` — one Vue file per route
- `app/layouts/default.vue` — shared header, nav, footer tagline
- `app/components/SiteNav.vue` — main navigation
- `app/assets/css/tris4u.css` — styles cloned from the original site

## Related repos

- **secretary** (`../secretary`) — David's AI secretary; tracks this project but does not commit the `tris4u` codebase (see secretary `.gitignore`).

## Scope note

**Fork only** — preserve content and structure from tris4u.co.il. Do not redesign or add features unless explicitly requested in a new task.
