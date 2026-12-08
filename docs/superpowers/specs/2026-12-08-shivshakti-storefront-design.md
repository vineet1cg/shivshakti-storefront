# Maha Shiv Shakti Bhajipav GH-5 — Next.js Storefront Design Specification

**Date:** 2026-12-08  
**Project Root:** `/home/wind/Projects/Hotel/ShivShakti`  
**Status:** Draft for Spec Review

---

## 1. Overview & Goals

Build a fast, mobile-first Next.js (App Router) digital menu and brand showcase storefront for **Maha Shiv Shakti Special Bhajipav (GH-5)** in Gandhinagar, Gujarat, using the verified business information, menu rate card, and curated photography extracted in `whatsapp-media/`.

### Primary Goals
1. Give hungry local diners immediate access on **`/` (Home)** to the storefront identity, Pure Veg & ingredient quality highlights, live Open/Closed status, signature dishes, menu category overview, Google reviews highlight, and one-tap Directions / Call / WhatsApp links.
2. Provide dedicated shareable sub-routes (**`/menu`**, **`/gallery`**, **`/visit`**) for deep menu browsing, full-resolution dish & shop photography, and direct location/contact sharing (e.g., via QR codes or WhatsApp links).
3. Keep the architecture cleanly typed and modular so future optional enhancements — specifically a **WhatsApp Order Builder** and an **EN / ગુજરાતી language toggle** — can be added later without restructuring pages or data models.

### Explicit Non-Goals (YAGNI)
- No shopping cart, checkout flow, or online payment gateway in v1.
- No Gujarati translation toggle in v1 (100% English copy throughout).
- No heavy "heritage / legacy" storytelling pitch; keep copy fresh, appetizing, and factual (`Since 1996` appears only as concise factual metadata where helpful, not as a theme).
- No backend database or CMS; all menu, review, gallery, and business metadata live in typed static TypeScript modules for zero-latency static generation.

---

## 2. Verified Business & Content Truth

All copy and structured data must come strictly from verified business resources in `whatsapp-media/` and the live Google Business Profile:

- **Brand Name:** Maha Shiv Shakti Special Bhajipav (also known as `Maha shiv shakti bhajipav GH-5`; signboard credit: `R. M. Prajapati`)
- **Category & Dietary Identity:** 100% Pure Vegetarian Family Restaurant (`Pure Veg`)
- **Address:** Shop No-78, GH-5 Chopati, GH Road, Sector 16, Gandhinagar, Gujarat 382016, India
- **Map Coordinates:** `23.23226547241211, 72.64968872070312`
- **Google Maps Link:** `https://www.google.com/maps/search/?api=1&query=23.23226547241211,72.64968872070312`
- **Hours:** Monday – Sunday, `3:30 PM – 11:00 PM` (`15:30–23:00` IST)
- **Phone Numbers:** `+91 70414 60078` (`070414 60078`) and `+91 97231 63540` (`097231 63540`)
- **WhatsApp Deep Links:** `https://wa.me/917041460078` and `https://wa.me/919723163540`
- **Key Ingredients / Kitchen Notes (from Rate Card & Chat):**
  - Prepared using **Amul Butter**, **Amul Paneer**, and **Ankur Groundnut Oil**.
  - Freshly made to order (minimum ~20 minutes preparation time noted on menu card).
  - Outdoor Chopati seating and takeaway available.
- **Google Rating Snapshot:** `5.0 ★` (`10 Google reviews`), `₹200–400 per person` reported range.

---

## 3. Information Architecture & Routes (1 + 2 Hybrid)

### Global Chrome (All Routes)
- **Sticky Header:**
  - Compact brand mark (`Maha Shiv Shakti` + Pure Veg dot indicator) linking to `/`.
  - Desktop nav links: `Home` (`/`), `Menu` (`/menu`), `Gallery` (`/gallery`), `Visit` (`/visit`).
  - Live `Open Now` / `Closed · Opens 3:30 PM` status pill (computed in `Asia/Kolkata` timezone) + primary `Call` or `Menu` quick action.
  - Accessible mobile navigation drawer / bar with 44px+ touch targets and keyboard Escape/focus handling.
- **Footer:**
  - Address (`Shop No-78, GH-5 Chopati, Sector 16, Gandhinagar`), daily hours (`3:30 PM – 11:00 PM`), clickable phone & WhatsApp links for both numbers, quick route links, and Pure Veg note.

### Route 1: `/` (Home — Complete Overview)
1. **Editorial Hero:**
   - Asymmetric split layout: concise headline, Pure Veg + Amul Butter / Ankur Groundnut Oil trust chips, live Open/Closed status, and primary CTAs (`Explore Full Menu` → `/menu`, `Get Directions` → Google Maps, `Call Now` → `tel:+917041460078`).
   - High-priority LCP hero image (`IMG-20261120-WA0024.jpg` storefront exterior) with explicit aspect ratio / dimensions to prevent layout shift (`CLS = 0`).
2. **Signature Dishes Showcase:**
   - Curated 6–8 featured dish cards from our photographed items (`Bhajipav (Butter)`, `Sp. Mysore Masala Dosa`, `Veg. Manchurian Dry`, `Sp. Tadka Dalbati (4 Pcs.)`, `Paneer Chilli Dry`, `Italian Pizza`, `Veg. Hakka Noodles`, `Sp. Cheese Masala Dosa`) with crisp HD photos, `₹` prices, and links into `/menu`.
3. **8-Category Menu Snapshot:**
   - Clean grid of all 8 menu sections (`Bhajipau (250 Grms)`, `Pulav (400 Grms)`, `Chinese`, `Khane Ke Sath`, `Rice`, `Dalbati`, `Pizza`, `South Indian`) showing item counts, price ranges, and deep links to `/menu?category=<slug>`.
4. **Dining Experience & Guest Reviews:**
   - Highlights `5.0 ★` (`10 Google reviews`), verified review quotes (e.g., *"Execellent food i came here from last five years great food and nice peoples."* — Srikkant Nair; *"Best food in gandhinagar"* — Gourav Prajapat; *"Best service and best fods"* — AE gaming is live; *"Best food corner"* — Fiza S), Pure Veg kitchen standards (Amul Butter, Amul Paneer, Ankur Groundnut Oil), and Chopati outdoor seating photo (`IMG-20261120-WA0018.jpg`).
5. **Visit & Contact Band:**
   - Shop No-78 address card, daily timings, tap-to-call & WhatsApp buttons for both `70414 60078` and `97231 63540`, and direct link to `/visit` and Google Maps.

### Route 2: `/menu` (Full Interactive Menu Explorer)
- **Controls:**
  - Sticky category filter pills (`All (70)`, plus each of the 8 sections) synced with `?category=<slug>` URL query parameter so links from Home and shares work cleanly.
  - Instant search input filtering by dish name, category, or description (with clear button and empty-state reset).
  - Toggle/button to **"View Rate Card Photos"** opening an accessible modal/viewer for the 4 clean physical menu pages (`IMG-20261119-WA0008/10/12/14.jpg`).
- **Menu Sections & Items (`70` items total):**
  - Clean tabular `₹` pricing (`font-variant-numeric: tabular-nums`), Pure Veg indicator, optional preparation note (e.g., `Prepared with Amul Paneer`), and thumbnail indicator for all **19 dishes that have photography** (clicking opens a crisp dish photo preview modal).
  - Unprinted item `Sp. Cheese Mysore Dosa` (photographed in WhatsApp Dec 4) renders cleanly with `"Ask at counter"` instead of a missing/broken price.
  - Rate card note displayed clearly at the bottom/header of the menu: *Prepared with Amul Butter & Ankur Groundnut Oil · Freshly made on order (min. 20 mins).*

### Route 3: `/gallery` (Curated Photo Gallery)
- **Filter Tabs:** `All`, `Storefront & Seating`, `Bhajipau & Pulav`, `Dosas`, `Chinese & Soups`, `Dalbati, Rice & Pizza`.
- **Curated Asset Set (`30` images):** `3` storefront/seating shots (`IMG-20261120-WA0024.jpg`, `WA0018.jpg`, `WA0020.jpg`), `4` clean rate card pages (`IMG-20261119-WA0008/10/12/14.jpg`), and `23` sharpest HD dish photos across all `19` photographed dishes (strictly excluding competitor screenshots, scribbled menu `WA0016.jpg`, duplicate low-res copies, and shots with hands/order slips).
- **Accessible Lightbox:** Click any photo to inspect full-size with dish label, category, keyboard Left/Right/Escape navigation, focus restoration on close, and touch-friendly controls.

### Route 4: `/visit` (Directions, Hours & Contact)
- Dedicated shareable page with:
  - Full address (`Shop No-78, GH-5 Chopati, Sector 16, Gandhinagar, Gujarat 382016`), coordinates (`23.23226547241211, 72.64968872070312`), and Chopati landmark notes.
  - Weekly schedule table (`Monday – Sunday: 3:30 PM – 11:00 PM`) + live IST Open/Closed indicator.
  - Both phone cards (`+91 70414 60078`, `+91 97231 63540`) with Call (`tel:`) and WhatsApp (`https://wa.me/...`) buttons.
  - Responsive embedded Google Maps iframe (`q=23.23226547241211,72.64968872070312`) with fallback `"Open in Google Maps"` button if offline/blocked.

---

## 4. Visual Direction & Design Tokens

- **Direction:** Warm Street-Dining Editorial (light-mode primary, cozy evening Chopati warmth).
- **Color Palette (WCAG AA+ checked):**
  - `--bg-canvas`: `#FAF6F0` (warm ivory)
  - `--bg-surface`: `#FFFFFF` (crisp card surface)
  - `--bg-subtle`: `#F2EAE0` (warm sand section contrast)
  - `--ink-primary`: `#1F1815` (deep espresso)
  - `--ink-secondary`: `#574B45` (warm charcoal-brown)
  - `--brand-crimson`: `#A61B1B` (signboard crimson primary CTA / accents; hover `#8C1515`)
  - `--brand-gold`: `#B4650E` (warm saffron-gold accent)
  - `--veg-green`: `#15803D` (Pure Veg emblem & Open status)
  - `--border-subtle`: `rgba(31, 24, 21, 0.10)`
- **Typography (`next/font/google`):**
  - Display / Headings: `Fraunces` (warm editorial serif with character, zero FOUT).
  - Body / UI: `Plus Jakarta Sans` (crisp geometric-humanist sans, `tabular-nums` for `₹` prices and hours).
- **Motion & Native Feel:**
  - Use `ease-out` transitions (`150ms–250ms`), subtle press feedback (`scale(0.98)`), and CSS/Framer-free or lightweight CSS transitions on category filters & modals without scroll-jacking or gratuitous animations.
  - Respect `prefers-reduced-motion: reduce`.
  - Mobile-first tap targets (`>= 44px`), `-webkit-tap-highlight-color: transparent`, hover rules scoped with `@media (hover: hover)`, and explicit image dimensions everywhere (`CLS = 0`).

---

## 5. Technical Architecture & File Structure

- **Framework:** Next.js 15+ (App Router), TypeScript (`strict: true`), Tailwind CSS v4.
- **Asset Strategy:** A deterministic setup script/copy step moves only the curated HD images from `whatsapp-media/` into `public/images/{shop,menu,dishes}/` with clean semantic kebab-case filenames (e.g., `public/images/shop/storefront-wide.jpg`, `public/images/dishes/bhajipav-butter.jpg`). Original `whatsapp-media/` and zip archives remain untouched.
- **Proposed Source Layout:**
  - `src/app/layout.tsx` — Fonts, metadata, OpenGraph, `Restaurant` JSON-LD, Header & Footer shell.
  - `src/app/page.tsx` — Home (`/`).
  - `src/app/menu/page.tsx` — Interactive Menu (`/menu`).
  - `src/app/gallery/page.tsx` — Curated Gallery (`/gallery`).
  - `src/app/visit/page.tsx` — Directions & Contact (`/visit`).
  - `src/data/business.ts` — Verified shop details, hours, phones, coordinates, quality badges.
  - `src/data/menu.ts` — Typed categories & all 70 menu items (`id`, `name`, `sectionSlug`, `priceInr`, `portion`, `description`, `image`, `isSignature`).
  - `src/data/gallery.ts` — Curated gallery items & 4 physical rate card pages.
  - `src/data/reviews.ts` — Verified customer review highlights & rating summary.
  - `src/lib/hours.ts` — Pure helper `getOpeningStatus(now?: Date)` evaluating `Asia/Kolkata` (`15:30–23:00`) open/closed state.
  - `src/lib/menu-filter.ts` — Pure helper `filterMenuItems(sections, categorySlug, query)` for case-insensitive search and category filtering.
  - `src/components/` — Focused single-responsibility UI components (`SiteHeader`, `SiteFooter`, `OpenStatusPill`, `DishCard`, `MenuExplorer`, `RateCardModal`, `GalleryGrid`, `LightboxModal`, `PureVegMark`).
  - `src/__tests__/` — Vitest unit tests for `hours.ts`, `menu-filter.ts`, and `menu.ts` data integrity.

---

## 6. SEO, Accessibility & Verification

- **SEO:** Per-route metadata (`title`, `description`, OpenGraph image pointing to `storefront-wide.jpg`), `robots.ts`, `sitemap.ts`, and `Schema.org/Restaurant` JSON-LD on `layout.tsx` / `page.tsx` (`servesCuisine: ["Pav Bhaji", "South Indian", "Indo-Chinese", "Dal Bati", "Pizza"]`, `Shop No-78`, hours, phones).
- **Accessibility:** Semantic landmarks (`header`, `nav`, `main`, `footer`), `skip-to-content` link, visible `:focus-visible` rings, native `<dialog>` or ARIA-compliant focus-trapped modals (`RateCardModal`, `LightboxModal`), and descriptive `alt` text on every image.
- **Verification Gates:**
  1. `npx vitest run` — unit tests for menu filtering, menu integrity (all 70 items, valid image paths), and IST open/closed boundary cases (`15:29`, `15:30`, `22:59`, `23:00`).
  2. `npm run lint && npm run build` — zero TypeScript, ESLint, or static generation errors.
  3. Live Chromium/browser verification across desktop (`1440px`) and mobile (`390px`) viewports checking all 4 routes, zero broken images, zero console errors, category filtering, search, and lightbox/modal interaction, followed by Impeccable `critique` / `audit` / `polish` passes.
