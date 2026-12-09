# Maha Shiv Shakti Special Bhajipav — Storefront

A fast, mobile-first digital menu and brand showcase for **Maha Shiv Shakti Special Bhajipav** at GH-5 Chopati, Sector 16, Gandhinagar, Gujarat.

**Live:** [shivshakti-storefront.vercel.app](https://shivshakti-storefront.vercel.app)

## What's inside

- **`/`** — Editorial home page with hero, Pure Veg trust markers, live Open/Closed status, signature dishes, menu category overview, Google review highlights, and one-tap Directions / Call / WhatsApp actions.
- **`/menu`** — Full interactive menu of 70 dishes across 8 sections, with instant search, sticky category filters synced to `?category=<slug>`, and accessible dish-photo previews.
- **`/gallery`** — Curated photo gallery with category tabs, keyboard-navigable lightbox, and the printed rate card images.
- **`/visit`** — Shareable directions page with full address, weekly hours, live IST status, both phone numbers, WhatsApp links, and an embedded Google Map.

Also included: SEO metadata, Open Graph tags, `Restaurant` JSON-LD structured data, sitemap, robots, and a food-safe cache/security header config in [`vercel.json`](./vercel.json).

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19
- TypeScript (strict)
- Tailwind CSS v4
- [Vitest](https://vitest.dev/) for unit tests
- [lucide-react](https://lucide.dev/) icons

All content is statically typed and rendered at build time — there is no database or CMS.

## Getting started

**Requirements:** Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript with no emit |
| `npm test` | Run the Vitest suite |
| `npm run sync-assets` | Copy curated images from `whatsapp-media/` into `public/images/` |

## Project structure

```text
src/
├── app/                  # Routes: /, /menu, /gallery, /visit + layout, sitemap, robots
├── components/           # Header, footer, menu explorer, gallery, modals, cards
├── data/
│   ├── business.ts       # Name, address, hours, phones, maps, kitchen notes
│   ├── menu.ts           # 70 menu items across 8 sections + signature picks
│   ├── reviews.ts        # Google review highlights
│   └── gallery.ts        # Curated gallery items and categories
├── lib/
│   ├── hours.ts          # Asia/Kolkata Open/Closed computation
│   └── menu-filter.ts    # Search, category, and price-range helpers
└── __tests__/            # Data integrity, hours, and menu helper tests
```

Public images live in `public/images/{shop,menu,dishes}/`.

## Editing content

Business details and menu data are plain TypeScript, so updates are a one-file change:

- **Address, hours, phone numbers, maps** → [`src/data/business.ts`](./src/data/business.ts)
- **Dishes, prices, descriptions, signature picks** → [`src/data/menu.ts`](./src/data/menu.ts)
- **Reviews and rating summary** → [`src/data/reviews.ts`](./src/data/reviews.ts)
- **Gallery photos and tabs** → [`src/data/gallery.ts`](./src/data/gallery.ts)

The open/closed pill is computed in `Asia/Kolkata` time from the hours in `business.ts`, so keep `openTime` / `closeTime` in 24-hour `HH:MM` format.

### Images

Curated images are committed under `public/images/`. `npm run sync-assets` re-copies them from the original `whatsapp-media/` export, which is intentionally gitignored (along with `*.zip` archives). The script fails loudly if a source file is missing, so only run it when that export is available.

## Testing

```bash
npm test        # unit tests
npm run lint    # eslint
npm run typecheck
```

## Deployment

Deployed on Vercel as a standard Next.js app; `vercel.json` pins `npm ci` + `npm run build` and adds cache and security headers.

To point canonical URLs (sitemap, Open Graph, metadata) at a custom domain, set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Locally it falls back to `https://shivshakti-storefront.vercel.app`.

## Business info

- **Address:** Shop No-78, GH-5 Chopati, GH Road, Sector 16, Gandhinagar, Gujarat 382016
- **Hours:** Monday – Sunday, 3:30 PM – 11:00 PM IST
- **Phone:** +91 70414 60078 · +91 97231 63540
- **Dietary:** 100% Pure Vegetarian · prepared with Amul Butter and Amul Paneer
- **Google rating:** 5.0 ★ (10 reviews)

---

Private project. Content and photography belong to Maha Shiv Shakti Special Bhajipav.
