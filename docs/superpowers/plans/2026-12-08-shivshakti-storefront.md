# Maha Shiv Shakti Storefront Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fast, mobile-first Next.js App Router digital menu and brand showcase storefront for **Maha Shiv Shakti Special Bhajipav (GH-5)** using the curated local assets in `whatsapp-media/`.

**Architecture:** A 1 + 2 hybrid Next.js App Router storefront where `/` delivers every essential diner signal (storefront hero, signature dishes, 8-category menu snapshot, verified Google reviews, hours, directions, and dual phone/WhatsApp links) while `/menu`, `/gallery`, and `/visit` provide deep interactive exploration and shareable URLs. All business data, reviews, gallery items, and all 70 menu items live in strict TypeScript modules under `src/data/` paired with pure filtering/hours helpers under `src/lib/` so a future WhatsApp order tray or Gujarati toggle can layer on cleanly.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript (`strict: true`), Tailwind CSS v4, `lucide-react`, `next/font/google` (`Fraunces` + `Plus Jakarta Sans`), Vitest.

## Global Constraints

- Brand name: `Maha Shiv Shakti Special Bhajipav` (signboard: `R. M. Prajapati`, GH-5 Chopati).
- Language: 100% English copy throughout v1 (no Gujarati toggle in v1).
- Tone: Warm Street-Dining Editorial; fresh and appetizing without a heavy heritage/legacy pitch (`Since 1996` used only as concise factual metadata where helpful).
- Dietary & Ingredients: 100% Pure Vegetarian (`Pure Veg`), prepared with Amul Butter, Amul Paneer, and Ankur Groundnut Oil; minimum ~20 minutes preparation note on menu.
- Address & Coordinates: `Shop No-78, GH-5 Chopati, GH Road, Sector 16, Gandhinagar, Gujarat 382016, India` (`23.23226547241211, 72.64968872070312`).
- Hours: Monday – Sunday, `3:30 PM – 11:00 PM` (`15:30–23:00` `Asia/Kolkata`).
- Phones: `+91 70414 60078` (`070414 60078`) and `+91 97231 63540` (`097231 63540`).
- Curated imagery: Strictly 30 curated HD images from `whatsapp-media/` copied to `public/images/{shop,menu,dishes}/` (no competitor screenshots, no scribbled menu `WA0016.jpg`, no hands/order slips).
- Native dialogs: Use `<dialog>` with `showModal()`, `overscroll-behavior: contain` on `dialog:modal` and `dialog::backdrop`, and bounding-rect light-dismiss fallback; never add `role="dialog"`, `aria-modal`, or `overflow: hidden` on `body`.
- Explicit non-goals: No shopping cart, checkout, payment gateway, or backend database.

---

### Task 1: Project Scaffolding, Dependencies & Curated Asset Sync

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `eslint.config.mjs`
- Create: `vitest.config.ts`
- Create: `scripts/sync-assets.mjs`
- Create: `src/__tests__/setup.test.ts`
- Output: `public/images/shop/*.jpg`, `public/images/menu/*.jpg`, `public/images/dishes/*.jpg` (30 files)

**Interfaces:**
- Consumes: `whatsapp-media/IMG-*.jpg`
- Produces: Next.js + Vitest toolchain and all 30 curated images under `public/images/`

- [ ] **Step 1: Write `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, and `vitest.config.ts`**

Create `package.json`:
```json
{
  "name": "shivshakti-storefront",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "sync-assets": "node scripts/sync-assets.mjs"
  },
  "dependencies": {
    "lucide-react": "^0.511.0",
    "next": "^15.3.3",
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3.3.1",
    "@tailwindcss/postcss": "^4.1.7",
    "@types/node": "^22.15.18",
    "@types/react": "^19.1.4",
    "@types/react-dom": "^19.1.3",
    "eslint": "^9.27.0",
    "eslint-config-next": "^15.3.3",
    "tailwindcss": "^4.1.7",
    "typescript": "^5.8.3",
    "vitest": "^3.1.4"
  }
}
```

Create `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `next.config.ts`:
```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
```

Create `postcss.config.mjs`:
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

Create `eslint.config.mjs`:
```js
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [".next/**", "out/**", "scripts/**"],
  },
];

export default eslintConfig;
```

Create `vitest.config.ts`:
```ts
import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/__tests__/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

- [ ] **Step 2: Write `scripts/sync-assets.mjs` to copy the exact 30 curated HD assets**

Create `scripts/sync-assets.mjs`:
```js
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "whatsapp-media");
const DEST_DIR = path.join(ROOT, "public", "images");

const ASSET_MAP = [
  ["shop/storefront-wide.jpg", "IMG-20261120-WA0024.jpg"],
  ["shop/storefront-seating.jpg", "IMG-20261120-WA0018.jpg"],
  ["shop/storefront-angle.jpg", "IMG-20261120-WA0020.jpg"],
  ["menu/rate-card-1-bhajipau-pulav.jpg", "IMG-20261119-WA0008.jpg"],
  ["menu/rate-card-2-chinese-sides.jpg", "IMG-20261119-WA0010.jpg"],
  ["menu/rate-card-3-rice-dalbati-pizza.jpg", "IMG-20261119-WA0012.jpg"],
  ["menu/rate-card-4-south-indian.jpg", "IMG-20261119-WA0014.jpg"],
  ["dishes/bhajipav-oil.jpg", "IMG-20261120-WA0037.jpg"],
  ["dishes/bhajipav-butter.jpg", "IMG-20261120-WA0059.jpg"],
  ["dishes/veg-pulav.jpg", "IMG-20261120-WA0061.jpg"],
  ["dishes/manchurian-dry.jpg", "IMG-20261120-WA0030.jpg"],
  ["dishes/manchurian-dry-alt.jpg", "IMG-20261120-WA0032.jpg"],
  ["dishes/mysore-masala-dosa.jpg", "IMG-20261120-WA0065.jpg"],
  ["dishes/cheese-masala-dosa.jpg", "IMG-20261120-WA0069.jpg"],
  ["dishes/cheese-masala-dosa-alt.jpg", "IMG-20261120-WA0075.jpg"],
  ["dishes/masala-dosa.jpg", "IMG-20261120-WA0047.jpg"],
  ["dishes/masala-dosa-alt.jpg", "IMG-20261120-WA0050.jpg"],
  ["dishes/plain-dosa.jpg", "IMG-20261122-WA0037.jpg"],
  ["dishes/cheese-mysore-dosa.jpg", "IMG-20261204-WA0001.jpg"],
  ["dishes/veg-hakka-noodles.jpg", "IMG-20261120-WA0077.jpg"],
  ["dishes/italian-pizza.jpg", "IMG-20261120-WA0085.jpg"],
  ["dishes/italian-pizza-alt.jpg", "IMG-20261120-WA0087.jpg"],
  ["dishes/manchurian-noodles.jpg", "IMG-20261121-WA0032.jpg"],
  ["dishes/paneer-chilli-dry.jpg", "IMG-20261122-WA0000.jpg"],
  ["dishes/sp-tadka-dalbati.jpg", "IMG-20261122-WA0039.jpg"],
  ["dishes/hot-and-sour-soup.jpg", "IMG-20261122-WA0052.jpg"],
  ["dishes/masala-papad.jpg", "IMG-20261123-WA0001.jpg"],
  ["dishes/veg-fried-rice.jpg", "IMG-20261123-WA0035.jpg"],
  ["dishes/veg-manchurian-rice.jpg", "IMG-20261125-WA0018.jpg"],
  ["dishes/manchow-soup.jpg", "IMG-20261129-WA0021.jpg"],
];

for (const [destRel, srcName] of ASSET_MAP) {
  const srcPath = path.join(SRC_DIR, srcName);
  const destPath = path.join(DEST_DIR, destRel);
  if (!existsSync(srcPath)) {
    throw new Error(`Missing source asset: ${srcPath}`);
  }
  mkdirSync(path.dirname(destPath), { recursive: true });
  copyFileSync(srcPath, destPath);
}

console.log(`Synced ${ASSET_MAP.length} curated assets into public/images/`);
```

- [ ] **Step 3: Write smoke test `src/__tests__/setup.test.ts`**

```ts
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("curated public assets", () => {
  it("contains storefront cover and first rate card image", () => {
    expect(existsSync(path.join(process.cwd(), "public/images/shop/storefront-wide.jpg"))).toBe(true);
    expect(existsSync(path.join(process.cwd(), "public/images/menu/rate-card-1-bhajipau-pulav.jpg"))).toBe(true);
  });
});
```

- [ ] **Step 4: Install packages, sync assets, and verify smoke test + typecheck**

Run:
```bash
npm install && npm run sync-assets && npm test && npm run typecheck
```
Expected: `Synced 30 curated assets into public/images/`, `1 passed (1)`, `tsc --noEmit` exits 0.

- [ ] **Step 5: Commit Task 1**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs eslint.config.mjs vitest.config.ts scripts/sync-assets.mjs src/__tests__/setup.test.ts public/images
git commit -m "chore: scaffold Next.js project and sync curated imagery"
```

---

### Task 2: Business Data, Reviews, Gallery & IST Hours Helper (TDD)

**Files:**
- Create: `src/__tests__/hours-and-data.test.ts`
- Create: `src/lib/hours.ts`
- Create: `src/data/business.ts`
- Create: `src/data/reviews.ts`
- Create: `src/data/gallery.ts`

**Interfaces:**
- Produces `getOpeningStatus(now?: Date): { isOpen: boolean; label: string; detail: string }`
- Produces `BUSINESS`, `REVIEWS`, `REVIEW_SUMMARY`, `GALLERY_ITEMS`, `RATE_CARD_PAGES`, `GalleryCategory`

- [ ] **Step 1: Write failing test `src/__tests__/hours-and-data.test.ts`**

```ts
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BUSINESS } from "@/data/business";
import { GALLERY_ITEMS, RATE_CARD_PAGES } from "@/data/gallery";
import { REVIEW_SUMMARY, REVIEWS } from "@/data/reviews";
import { getOpeningStatus } from "@/lib/hours";

describe("getOpeningStatus (Asia/Kolkata 15:30-23:00)", () => {
  it("reports closed just before 3:30 PM IST", () => {
    // 15:29 IST = 09:59 UTC
    const result = getOpeningStatus(new Date("2026-12-08T09:59:00Z"));
    expect(result.isOpen).toBe(false);
    expect(result.label).toBe("Closed");
    expect(result.detail).toContain("3:30 PM");
  });

  it("reports open at 3:30 PM IST", () => {
    // 15:30 IST = 10:00 UTC
    const result = getOpeningStatus(new Date("2026-12-08T10:00:00Z"));
    expect(result.isOpen).toBe(true);
    expect(result.label).toBe("Open Now");
    expect(result.detail).toContain("11:00 PM");
  });

  it("reports open at 10:59 PM IST", () => {
    // 22:59 IST = 17:29 UTC
    const result = getOpeningStatus(new Date("2026-12-08T17:29:00Z"));
    expect(result.isOpen).toBe(true);
  });

  it("reports closed at 11:00 PM IST", () => {
    // 23:00 IST = 17:30 UTC
    const result = getOpeningStatus(new Date("2026-12-08T17:30:00Z"));
    expect(result.isOpen).toBe(false);
  });
});

describe("business, reviews, and gallery data integrity", () => {
  it("uses Shop No-78 and both verified phones", () => {
    expect(BUSINESS.address.shopNumber).toBe("Shop No-78");
    expect(BUSINESS.phones).toHaveLength(2);
    expect(BUSINESS.phones.map((p) => p.digits)).toEqual(["7041460078", "9723163540"]);
  });

  it("has 30 unique curated gallery items with valid files on disk", () => {
    expect(GALLERY_ITEMS).toHaveLength(30);
    expect(RATE_CARD_PAGES).toHaveLength(4);
    for (const item of GALLERY_ITEMS) {
      const fullPath = path.join(process.cwd(), "public", item.src);
      expect(existsSync(fullPath), `Missing image ${item.src}`).toBe(true);
      expect(item.width).toBeGreaterThan(0);
      expect(item.height).toBeGreaterThan(0);
    }
  });

  it("has verified 5.0 review summary and featured reviews", () => {
    expect(REVIEW_SUMMARY.rating).toBe(5.0);
    expect(REVIEW_SUMMARY.totalCount).toBe(10);
    expect(REVIEWS.length).toBeGreaterThanOrEqual(4);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/hours-and-data.test.ts`
Expected: FAIL with module not found errors for `@/data/business`, `@/data/gallery`, `@/data/reviews`, `@/lib/hours`.

- [ ] **Step 3: Implement `src/lib/hours.ts`, `src/data/business.ts`, `src/data/reviews.ts`, and `src/data/gallery.ts`**

Create `src/lib/hours.ts`:
```ts
export interface OpeningStatus {
  isOpen: boolean;
  label: "Open Now" | "Closed";
  detail: string;
}

const OPEN_MINUTES = 15 * 60 + 30; // 3:30 PM IST
const CLOSE_MINUTES = 23 * 60; // 11:00 PM IST

export function getOpeningStatus(now: Date = new Date()): OpeningStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const totalMinutes = hour * 60 + minute;

  if (totalMinutes >= OPEN_MINUTES && totalMinutes < CLOSE_MINUTES) {
    return {
      isOpen: true,
      label: "Open Now",
      detail: "Open until 11:00 PM",
    };
  }

  return {
    isOpen: false,
    label: "Closed",
    detail: totalMinutes < OPEN_MINUTES ? "Opens today at 3:30 PM" : "Opens tomorrow at 3:30 PM",
  };
}
```

Create `src/data/business.ts`:
```ts
export interface PhoneContact {
  label: string;
  display: string;
  digits: string;
  telHref: string;
  whatsappHref: string;
}

export const BUSINESS = {
  name: "Maha Shiv Shakti Special Bhajipav",
  shortName: "Maha Shiv Shakti",
  listingTitle: "Maha Shiv Shakti Bhajipav GH-5",
  proprietor: "R. M. Prajapati",
  tagline: "Pure Veg Chopati Dining — Bhajipav, Dosas, Chinese, Dalbati & Pizza",
  description:
    "Pure vegetarian family restaurant at GH-5 Chopati, Sector 16, Gandhinagar. Known for authentic Bhajipav, Veg Pulav, South Indian Dosas, Indo-Chinese starters & noodles, Hot & Sour and Manchow Soups, Special Tadka Dalbati, and Italian Pizza freshly prepared with Amul Butter, Amul Paneer, and Ankur Groundnut Oil.",
  establishedYear: 1996,
  dietaryLabel: "100% Pure Vegetarian",
  ingredients: ["Amul Butter", "Amul Paneer", "Ankur Groundnut Oil"],
  prepTimeNote: "Every order is prepared fresh — please allow a minimum of 20 minutes.",
  seatingNote: "Open-air Chopati seating and takeaway available daily.",
  address: {
    shopNumber: "Shop No-78",
    area: "GH-5 Chopati, GH Road, Sector 16",
    city: "Gandhinagar",
    state: "Gujarat",
    postalCode: "382016",
    country: "India",
    full: "Shop No-78, GH-5 Chopati, GH Road, Sector 16, Gandhinagar, Gujarat 382016",
  },
  coordinates: {
    lat: 23.23226547241211,
    lng: 72.64968872070312,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=23.23226547241211,72.64968872070312",
    embedUrl: "https://maps.google.com/maps?q=23.23226547241211,72.64968872070312&z=17&output=embed",
  },
  hours: {
    summary: "Monday – Sunday, 3:30 PM – 11:00 PM",
    openTime: "15:30",
    closeTime: "23:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  priceRange: "₹200–400 per person",
  phones: [
    {
      label: "Primary",
      display: "+91 70414 60078",
      digits: "7041460078",
      telHref: "tel:+917041460078",
      whatsappHref: "https://wa.me/917041460078",
    },
    {
      label: "Secondary",
      display: "+91 97231 63540",
      digits: "9723163540",
      telHref: "tel:+919723163540",
      whatsappHref: "https://wa.me/919723163540",
    },
  ] satisfies PhoneContact[],
} as const;
```

Create `src/data/reviews.ts`:
```ts
export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  relativeTime: string;
  quote: string;
}

export const REVIEW_SUMMARY = {
  rating: 5.0,
  totalCount: 10,
  source: "Google Reviews",
  pricePerPerson: "₹200–400",
} as const;

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-srikkant",
    author: "Srikkant Nair",
    rating: 5,
    relativeTime: "Recent",
    quote: "Excellent food — I have been coming here for the last five years. Great food and nice people.",
  },
  {
    id: "rev-gourav",
    author: "Gourav Prajapat",
    rating: 5,
    relativeTime: "Recent",
    quote: "Best food in Gandhinagar.",
  },
  {
    id: "rev-ae-gaming",
    author: "AE gaming is live",
    rating: 5,
    relativeTime: "Recent",
    quote: "Best service and best foods.",
  },
  {
    id: "rev-nilesh",
    author: "Nilesh Prajapati",
    rating: 5,
    relativeTime: "Recent",
    quote: "Excellent response.",
  },
  {
    id: "rev-fiza",
    author: "Fiza S",
    rating: 5,
    relativeTime: "Recent",
    quote: "Best food corner.",
  },
  {
    id: "rev-anil",
    author: "Anil Prajapati",
    rating: 5,
    relativeTime: "Recent",
    quote: "Best food.",
  },
];
```

Create `src/data/gallery.ts`:
```ts
export type GalleryCategory =
  | "all"
  | "storefront"
  | "bhajipau-pulav"
  | "dosas"
  | "chinese-soups"
  | "dalbati-rice-pizza"
  | "rate-card";

export interface GalleryCategoryTab {
  slug: GalleryCategory;
  label: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "all">;
  src: string;
  width: number;
  height: number;
}

export const GALLERY_TABS: GalleryCategoryTab[] = [
  { slug: "all", label: "All Photos" },
  { slug: "storefront", label: "Storefront & Seating" },
  { slug: "bhajipau-pulav", label: "Bhajipau & Pulav" },
  { slug: "dosas", label: "South Indian Dosas" },
  { slug: "chinese-soups", label: "Chinese & Soups" },
  { slug: "dalbati-rice-pizza", label: "Dalbati, Rice & Pizza" },
  { slug: "rate-card", label: "Menu Rate Card" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "shop-wide",
    title: "GH-5 Chopati Storefront",
    caption: "Illuminated main storefront and open-air Chopati seating at Sector 16",
    category: "storefront",
    src: "/images/shop/storefront-wide.jpg",
    width: 4160,
    height: 2340,
  },
  {
    id: "shop-seating",
    title: "Chopati Dining Tables",
    caption: "Evening open-air family seating area and kitchen counter",
    category: "storefront",
    src: "/images/shop/storefront-seating.jpg",
    width: 4032,
    height: 3024,
  },
  {
    id: "shop-angle",
    title: "Stall No-78 Entrance View",
    caption: "Front view showing Stall No-78 banner and dining setup",
    category: "storefront",
    src: "/images/shop/storefront-angle.jpg",
    width: 4032,
    height: 3024,
  },
  {
    id: "dish-bhajipav-butter",
    title: "Bhajipav (Butter)",
    caption: "Rich spiced bhaji topped with Amul Butter and toasted pav",
    category: "bhajipau-pulav",
    src: "/images/dishes/bhajipav-butter.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "dish-bhajipav-oil",
    title: "Bhajipav (Oil)",
    caption: "Classic bhajipav prepared in Ankur Groundnut Oil with fresh coriander",
    category: "bhajipau-pulav",
    src: "/images/dishes/bhajipav-oil.jpg",
    width: 1200,
    height: 1600,
  },
  {
    id: "dish-veg-pulav",
    title: "Veg. Pulav (Oil)",
    caption: "Aromatic tawa pulav served with fresh onion, lemon, and spiced chutney",
    category: "bhajipau-pulav",
    src: "/images/dishes/veg-pulav.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "dish-mysore-masala-dosa",
    title: "Sp. Mysore Masala Dosa",
    caption: "Crisp golden Mysore masala dosa served with sambar and coconut chutney",
    category: "dosas",
    src: "/images/dishes/mysore-masala-dosa.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "dish-cheese-masala-dosa",
    title: "Sp. Cheese Masala Dosa",
    caption: "Generously topped with freshly grated cheese and coriander",
    category: "dosas",
    src: "/images/dishes/cheese-masala-dosa.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "dish-cheese-masala-dosa-alt",
    title: "Cheese Masala Dosa Platter",
    caption: "Overhead view of Sp. Cheese Masala Dosa with sambar and chutney",
    category: "dosas",
    src: "/images/dishes/cheese-masala-dosa-alt.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "dish-cheese-mysore-dosa",
    title: "Sp. Cheese Mysore Dosa",
    caption: "Mysore spiced dosa finished with grated cheese",
    category: "dosas",
    src: "/images/dishes/cheese-mysore-dosa.jpg",
    width: 960,
    height: 1280,
  },
  {
    id: "dish-masala-dosa",
    title: "Masala Dosa (Oil)",
    caption: "Crispy masala dosa with spiced potato filling",
    category: "dosas",
    src: "/images/dishes/masala-dosa.jpg",
    width: 1200,
    height: 1600,
  },
  {
    id: "dish-masala-dosa-alt",
    title: "Masala Dosa Top View",
    caption: "Served hot with sambar and fresh white chutney",
    category: "dosas",
    src: "/images/dishes/masala-dosa-alt.jpg",
    width: 1200,
    height: 1600,
  },
  {
    id: "dish-plain-dosa",
    title: "Plain Dosa (Oil)",
    caption: "Crisp golden plain dosa",
    category: "dosas",
    src: "/images/dishes/plain-dosa.jpg",
    width: 1600,
    height: 1372,
  },
  {
    id: "dish-manchurian-dry",
    title: "Veg. Manchurian Dry",
    caption: "Crispy vegetable manchurian tossed with spring onions and garlic",
    category: "chinese-soups",
    src: "/images/dishes/manchurian-dry.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "dish-manchurian-dry-alt",
    title: "Veg. Manchurian Dry Close-Up",
    caption: "Freshly garnished with chopped spring onion greens",
    category: "chinese-soups",
    src: "/images/dishes/manchurian-dry-alt.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "dish-paneer-chilli-dry",
    title: "Paneer Chilli Dry",
    caption: "Prepared with Amul Paneer, capsicum, onions, and spring greens",
    category: "chinese-soups",
    src: "/images/dishes/paneer-chilli-dry.jpg",
    width: 1280,
    height: 1172,
  },
  {
    id: "dish-veg-hakka-noodles",
    title: "Veg. Hakka Noodles",
    caption: "Wok-tossed vegetables and noodles with fresh herbs",
    category: "chinese-soups",
    src: "/images/dishes/veg-hakka-noodles.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "dish-manchurian-noodles",
    title: "Veg. Manchurian Noodles",
    caption: "Hakka noodles topped with vegetable manchurian balls",
    category: "chinese-soups",
    src: "/images/dishes/manchurian-noodles.jpg",
    width: 3120,
    height: 4160,
  },
  {
    id: "dish-hot-sour-soup",
    title: "Hot & Sour Soup",
    caption: "Served piping hot with crispy fried noodles",
    category: "chinese-soups",
    src: "/images/dishes/hot-and-sour-soup.jpg",
    width: 3120,
    height: 4160,
  },
  {
    id: "dish-manchow-soup",
    title: "Manchow Soup",
    caption: "Rich Indo-Chinese Manchow soup with crispy noodles on the side",
    category: "chinese-soups",
    src: "/images/dishes/manchow-soup.jpg",
    width: 3601,
    height: 3598,
  },
  {
    id: "dish-tadka-dalbati",
    title: "Sp. Tadka Dalbati (4 Pcs.)",
    caption: "Crushed bati topped with ghee, coriander, and rich spiced dal tadka",
    category: "dalbati-rice-pizza",
    src: "/images/dishes/sp-tadka-dalbati.jpg",
    width: 3329,
    height: 2884,
  },
  {
    id: "dish-veg-fried-rice",
    title: "Veg. Fried Rice",
    caption: "Wok-fried rice garnished with spring onions and coriander",
    category: "dalbati-rice-pizza",
    src: "/images/dishes/veg-fried-rice.jpg",
    width: 3508,
    height: 3475,
  },
  {
    id: "dish-veg-manchurian-rice",
    title: "Veg. Manchurian Rice",
    caption: "Fried rice tossed with manchurian and fresh spring onions",
    category: "dalbati-rice-pizza",
    src: "/images/dishes/veg-manchurian-rice.jpg",
    width: 4070,
    height: 4114,
  },
  {
    id: "dish-italian-pizza",
    title: "Italian Pizza",
    caption: "Topped generously with shredded cheese over seasoned veggies",
    category: "dalbati-rice-pizza",
    src: "/images/dishes/italian-pizza.jpg",
    width: 3120,
    height: 4160,
  },
  {
    id: "dish-italian-pizza-alt",
    title: "Italian Pizza Overhead",
    caption: "Freshly baked Italian Pizza plated for Chopati dining",
    category: "dalbati-rice-pizza",
    src: "/images/dishes/italian-pizza-alt.jpg",
    width: 3120,
    height: 4160,
  },
  {
    id: "dish-masala-papad",
    title: "Masala Papad",
    caption: "Crisp roasted papad topped with fresh tomatoes, onions, cucumber, and coriander",
    category: "dalbati-rice-pizza",
    src: "/images/dishes/masala-papad.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "rate-1",
    title: "Menu Page 1 — Bhajipau & Pulav",
    caption: "Official printed rate list for Bhajipau (250g) and Pulav (400g)",
    category: "rate-card",
    src: "/images/menu/rate-card-1-bhajipau-pulav.jpg",
    width: 2825,
    height: 3846,
  },
  {
    id: "rate-2",
    title: "Menu Page 2 — Chinese & Sides",
    caption: "Official printed rate list for Chinese starters, noodles, soups, and papad/salads",
    category: "rate-card",
    src: "/images/menu/rate-card-2-chinese-sides.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "rate-3",
    title: "Menu Page 3 — Rice, Dalbati & Pizza",
    caption: "Official printed rate list for Rice, Dalbati, and Pizza",
    category: "rate-card",
    src: "/images/menu/rate-card-3-rice-dalbati-pizza.jpg",
    width: 3024,
    height: 4032,
  },
  {
    id: "rate-4",
    title: "Menu Page 4 — South Indian",
    caption: "Official printed rate list for all South Indian Dosas",
    category: "rate-card",
    src: "/images/menu/rate-card-4-south-indian.jpg",
    width: 3024,
    height: 4032,
  },
];

export const RATE_CARD_PAGES = GALLERY_ITEMS.filter((item) => item.category === "rate-card");
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/__tests__/hours-and-data.test.ts`
Expected: `6 passed (6)`.

- [ ] **Step 5: Commit Task 2**

```bash
git add src/lib/hours.ts src/data/business.ts src/data/reviews.ts src/data/gallery.ts src/__tests__/hours-and-data.test.ts
git commit -m "feat: add verified business, reviews, gallery data and IST hours helper"
```

---

### Task 3: Full 70-Item Menu Data & Filter Helper (TDD)

**Files:**
- Create: `src/__tests__/menu.test.ts`
- Create: `src/data/menu.ts`
- Create: `src/lib/menu-filter.ts`

**Interfaces:**
- Produces `MENU_SECTIONS`, `ALL_MENU_ITEMS`, `SIGNATURE_ITEMS`, `MenuSection`, `MenuItem`
- Produces `filterMenuSections(sections: MenuSection[], categorySlug: string, query: string): MenuSection[]`
- Produces `getSectionPriceRange(section: MenuSection): string`

- [ ] **Step 1: Write failing test `src/__tests__/menu.test.ts`**

```ts
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ALL_MENU_ITEMS, MENU_SECTIONS, SIGNATURE_ITEMS } from "@/data/menu";
import { filterMenuSections, getSectionPriceRange } from "@/lib/menu-filter";

describe("menu dataset integrity", () => {
  it("contains all 8 sections and exactly 70 items", () => {
    expect(MENU_SECTIONS).toHaveLength(8);
    expect(ALL_MENU_ITEMS).toHaveLength(70);
  });

  it("has valid image paths for every photographed dish", () => {
    const withImages = ALL_MENU_ITEMS.filter((item) => Boolean(item.image));
    expect(withImages).toHaveLength(19);
    for (const item of withImages) {
      const fullPath = path.join(process.cwd(), "public", item.image!);
      expect(existsSync(fullPath), `Missing dish image ${item.image}`).toBe(true);
    }
  });

  it("handles Sp. Cheese Mysore Dosa unprinted price explicitly and prices all other 69 items", () => {
    const mysoreCheese = ALL_MENU_ITEMS.find((i) => i.id === "sp-cheese-mysore-dosa");
    expect(mysoreCheese?.priceInr).toBeNull();
    const priced = ALL_MENU_ITEMS.filter((i) => i.priceInr !== null);
    expect(priced).toHaveLength(69);
    for (const item of priced) {
      expect(item.priceInr).toBeGreaterThan(0);
    }
  });

  it("exposes signature items with photos", () => {
    expect(SIGNATURE_ITEMS.length).toBeGreaterThanOrEqual(6);
    for (const item of SIGNATURE_ITEMS) {
      expect(item.image).toBeTruthy();
    }
  });
});

describe("menu filtering helpers", () => {
  it("filters by category slug", () => {
    const filtered = filterMenuSections(MENU_SECTIONS, "pizza", "");
    expect(filtered).toHaveLength(1);
    expect(filtered[0].items).toHaveLength(2);
  });

  it("treats unknown or 'all' category as all sections", () => {
    expect(filterMenuSections(MENU_SECTIONS, "all", "")).toHaveLength(8);
    expect(filterMenuSections(MENU_SECTIONS, "nonexistent", "")).toHaveLength(8);
  });

  it("searches case-insensitively across dish name and description", () => {
    const amul = filterMenuSections(MENU_SECTIONS, "all", "amul paneer");
    expect(amul.flatMap((s) => s.items).map((i) => i.name)).toContain("Paneer Chilli Dry");

    const dalbati = filterMenuSections(MENU_SECTIONS, "all", "  tadka  ");
    expect(dalbati.flatMap((s) => s.items).length).toBeGreaterThanOrEqual(2);
  });

  it("formats section price ranges cleanly", () => {
    const bhajipau = MENU_SECTIONS.find((s) => s.slug === "bhajipau")!;
    expect(getSectionPriceRange(bhajipau)).toBe("₹20 – ₹200");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/menu.test.ts`
Expected: FAIL because `@/data/menu` and `@/lib/menu-filter` do not exist yet.

- [ ] **Step 3: Implement `src/data/menu.ts` with all 8 sections & 70 items**

Create `src/data/menu.ts`:
```ts
export interface MenuItem {
  id: string;
  name: string;
  sectionSlug: string;
  priceInr: number | null;
  description?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  isSignature?: boolean;
}

export interface MenuSection {
  slug: string;
  title: string;
  portionNote?: string;
  tagline: string;
  items: MenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    slug: "bhajipau",
    title: "Bhajipau",
    portionNote: "250 Grms",
    tagline: "Rich, slow-simmered vegetable bhaji served with soft toasted pav",
    items: [
      {
        id: "bhajipau-oil",
        name: "Bhajipau (Oil)",
        sectionSlug: "bhajipau",
        priceInr: 120,
        description: "Prepared in Ankur Groundnut Oil with fresh coriander and pav.",
        image: "/images/dishes/bhajipav-oil.jpg",
        imageWidth: 1200,
        imageHeight: 1600,
      },
      {
        id: "bhajipau-butter",
        name: "Bhajipau (Butter)",
        sectionSlug: "bhajipau",
        priceInr: 140,
        description: "Generously topped and toasted with Amul Butter.",
        image: "/images/dishes/bhajipav-butter.jpg",
        imageWidth: 3024,
        imageHeight: 4032,
        isSignature: true,
      },
      { id: "bhaji-without-pau-oil", name: "Bhaji (Without Pau Oil)", sectionSlug: "bhajipau", priceInr: 100 },
      { id: "bhaji-without-pau-butter", name: "Bhaji (Without Pau Butter)", sectionSlug: "bhajipau", priceInr: 120 },
      { id: "extra-double-pau-oil", name: "Extra Double Pau (Oil)", sectionSlug: "bhajipau", priceInr: 20 },
      { id: "extra-double-pau-butter", name: "Extra Double Pau (Butter)", sectionSlug: "bhajipau", priceInr: 30 },
      { id: "lasan-ni-chatani-full", name: "Lasan Ni Chatani (Full)", sectionSlug: "bhajipau", priceInr: 120 },
      { id: "lasan-ni-chatani-half", name: "Lasan Ni Chatani (Half)", sectionSlug: "bhajipau", priceInr: 60 },
      { id: "pau-packet-12", name: "Pau Packet (12 Nang)", sectionSlug: "bhajipau", priceInr: 60 },
      { id: "cheese-bhajipau", name: "Cheese Bhajipau", sectionSlug: "bhajipau", priceInr: 150 },
      { id: "cheese-butter-bhajipau", name: "Cheese Butter Bhajipau", sectionSlug: "bhajipau", priceInr: 200 },
      { id: "paneer-bhajipau", name: "Paneer Bhajipau", sectionSlug: "bhajipau", priceInr: 170 },
      { id: "paneer-butter-bhajipau", name: "Paneer Butter Bhajipau", sectionSlug: "bhajipau", priceInr: 200 },
    ],
  },
  {
    slug: "pulav",
    title: "Pulav",
    portionNote: "400 Grms",
    tagline: "Aromatic tawa vegetable pulav finished to order",
    items: [
      {
        id: "pulav-oil",
        name: "Pulav (Oil)",
        sectionSlug: "pulav",
        priceInr: 120,
        description: "Prepared in Ankur Groundnut Oil with garden vegetables.",
        image: "/images/dishes/veg-pulav.jpg",
        imageWidth: 3024,
        imageHeight: 4032,
        isSignature: true,
      },
      { id: "pulav-butter", name: "Pulav (Butter)", sectionSlug: "pulav", priceInr: 140 },
      { id: "cheese-pulav", name: "Cheese Pulav", sectionSlug: "pulav", priceInr: 150 },
      { id: "cheese-butter-pulav", name: "Cheese Butter Pulav", sectionSlug: "pulav", priceInr: 200 },
      { id: "paneer-butter-pulav", name: "Paneer Butter Pulav", sectionSlug: "pulav", priceInr: 200 },
    ],
  },
  {
    slug: "chinese",
    title: "Chinese",
    tagline: "Wok-tossed Indo-Chinese starters, noodles, and hot soups",
    items: [
      {
        id: "veg-manchurian-dry",
        name: "Veg. Manchurian Dry",
        sectionSlug: "chinese",
        priceInr: 120,
        image: "/images/dishes/manchurian-dry.jpg",
        imageWidth: 3024,
        imageHeight: 4032,
        isSignature: true,
      },
      {
        id: "veg-manchurian-noodles",
        name: "Veg. Manchurian Noodles",
        sectionSlug: "chinese",
        priceInr: 140,
        image: "/images/dishes/manchurian-noodles.jpg",
        imageWidth: 3120,
        imageHeight: 4160,
      },
      { id: "veg-chopsi-manchurian-dry", name: "Veg. Chopsi Manchurian Dry", sectionSlug: "chinese", priceInr: 150 },
      { id: "veg-manchurian-gravy", name: "Veg. Manchurian Gravy", sectionSlug: "chinese", priceInr: 130 },
      { id: "veg-manchurian-noodles-gravy", name: "Veg. Manchurian Noodles Gravy", sectionSlug: "chinese", priceInr: 150 },
      {
        id: "veg-hakka-noodles",
        name: "Veg. Hakka Noodles",
        sectionSlug: "chinese",
        priceInr: 120,
        image: "/images/dishes/veg-hakka-noodles.jpg",
        imageWidth: 3024,
        imageHeight: 4032,
        isSignature: true,
      },
      { id: "veg-schezwan-noodles", name: "Veg. Schezwan Noodles", sectionSlug: "chinese", priceInr: 130 },
      { id: "veg-chowmein", name: "Veg. Chowmein", sectionSlug: "chinese", priceInr: 130 },
      { id: "veg-chowmein-gravy", name: "Veg. Chowmein Gravy", sectionSlug: "chinese", priceInr: 140 },
      { id: "chinese-bhel", name: "Chinese Bhel", sectionSlug: "chinese", priceInr: 150 },
      {
        id: "paneer-chilli-dry",
        name: "Paneer Chilli Dry",
        sectionSlug: "chinese",
        priceInr: 200,
        description: "Prepared with Amul Paneer, capsicum, and spring onions.",
        image: "/images/dishes/paneer-chilli-dry.jpg",
        imageWidth: 1280,
        imageHeight: 1172,
        isSignature: true,
      },
      { id: "paneer-chilli-noodles", name: "Paneer Chilli Noodles", sectionSlug: "chinese", priceInr: 200 },
      { id: "paneer-chilli-gravy", name: "Paneer Chilli Gravy", sectionSlug: "chinese", priceInr: 200 },
      {
        id: "hot-and-sour-soup",
        name: "Hot & Sour Soup",
        sectionSlug: "chinese",
        priceInr: 100,
        description: "Served with crispy fried noodles.",
        image: "/images/dishes/hot-and-sour-soup.jpg",
        imageWidth: 3120,
        imageHeight: 4160,
      },
      {
        id: "manchow-soup",
        name: "Manchow Soup",
        sectionSlug: "chinese",
        priceInr: 100,
        description: "Served with crispy fried noodles.",
        image: "/images/dishes/manchow-soup.jpg",
        imageWidth: 3601,
        imageHeight: 3598,
      },
    ],
  },
  {
    slug: "khane-ke-sath",
    title: "Khane Ke Sath",
    portionNote: "Sides & Salads",
    tagline: "Crisp papads, fresh salads, and cool buttermilk",
    items: [
      { id: "buttermilk", name: "Buttermilk", sectionSlug: "khane-ke-sath", priceInr: 20 },
      { id: "roasted-papad", name: "Roasted Papad", sectionSlug: "khane-ke-sath", priceInr: 25 },
      {
        id: "masala-papad",
        name: "Masala Papad",
        sectionSlug: "khane-ke-sath",
        priceInr: 60,
        image: "/images/dishes/masala-papad.jpg",
        imageWidth: 3024,
        imageHeight: 4032,
      },
      { id: "fry-papad", name: "Fry Papad", sectionSlug: "khane-ke-sath", priceInr: 30 },
      { id: "cheese-masala-papad", name: "Cheese Masala Papad", sectionSlug: "khane-ke-sath", priceInr: 100 },
      { id: "tomato-onion-salad", name: "Tomato & Onion Salad (1 Plate)", sectionSlug: "khane-ke-sath", priceInr: 50 },
      { id: "veg-mix-salad", name: "Veg. Mix Salad (1 Plate)", sectionSlug: "khane-ke-sath", priceInr: 50 },
    ],
  },
  {
    slug: "rice",
    title: "Rice",
    tagline: "Wok-fried rice combinations with sauces and crisp veggies",
    items: [
      {
        id: "veg-fried-rice",
        name: "Veg. Fried Rice",
        sectionSlug: "rice",
        priceInr: 130,
        image: "/images/dishes/veg-fried-rice.jpg",
        imageWidth: 3508,
        imageHeight: 3475,
      },
      {
        id: "veg-manchurian-rice",
        name: "Veg. Manchurian Rice",
        sectionSlug: "rice",
        priceInr: 140,
        image: "/images/dishes/veg-manchurian-rice.jpg",
        imageWidth: 4070,
        imageHeight: 4114,
      },
      { id: "veg-schezwan-rice", name: "Veg. Schezwan Rice", sectionSlug: "rice", priceInr: 130 },
      { id: "noodles-rice", name: "Noodles Rice", sectionSlug: "rice", priceInr: 150 },
      { id: "triple-rice", name: "Triple Rice", sectionSlug: "rice", priceInr: 200 },
      { id: "hong-kong-rice", name: "Hong Kong Rice", sectionSlug: "rice", priceInr: 150 },
      { id: "paneer-chilli-rice", name: "Paneer Chilli Rice", sectionSlug: "rice", priceInr: 200 },
    ],
  },
  {
    slug: "dalbati",
    title: "Dalbati",
    tagline: "Hearty Rajasthani-style dalbati, dal tadka, and jeera rice",
    items: [
      {
        id: "sp-tadka-dalbati",
        name: "Sp. Tadka Dalbati (4 Pcs.)",
        sectionSlug: "dalbati",
        priceInr: 150,
        description: "Served with special spiced dal tadka.",
        image: "/images/dishes/sp-tadka-dalbati.jpg",
        imageWidth: 3329,
        imageHeight: 2884,
        isSignature: true,
      },
      { id: "dalbati-4-pcs", name: "Dalbati (4 Pcs.)", sectionSlug: "dalbati", priceInr: 120 },
      { id: "extra-bati", name: "Extra Bati", sectionSlug: "dalbati", priceInr: 20 },
      { id: "extra-ghee-20gm", name: "Extra Ghee (20 gm)", sectionSlug: "dalbati", priceInr: 30 },
      { id: "gol-jaggery", name: "Gol (Jaggery)", sectionSlug: "dalbati", priceInr: 20 },
      { id: "dal-tadka", name: "Dal Tadka", sectionSlug: "dalbati", priceInr: 110 },
      { id: "jeera-rice", name: "Jeera Rice", sectionSlug: "dalbati", priceInr: 100 },
    ],
  },
  {
    slug: "pizza",
    title: "Pizza",
    tagline: "Freshly baked Chopati pizzas loaded with melted cheese",
    items: [
      {
        id: "italian-pizza",
        name: "Italian Pizza",
        sectionSlug: "pizza",
        priceInr: 150,
        image: "/images/dishes/italian-pizza.jpg",
        imageWidth: 3120,
        imageHeight: 4160,
        isSignature: true,
      },
      { id: "italian-double-cheese-pizza", name: "Italian Double Cheese Pizza", sectionSlug: "pizza", priceInr: 180 },
    ],
  },
  {
    slug: "south-indian",
    title: "South Indian",
    tagline: "Crispy golden dosas served with hot sambar and fresh coconut chutney",
    items: [
      { id: "sp-shivshakti-masala-dosa", name: "Sp. Shivshakti Masala Dosa", sectionSlug: "south-indian", priceInr: 200 },
      {
        id: "masala-dosa",
        name: "Masala Dosa",
        sectionSlug: "south-indian",
        priceInr: 120,
        image: "/images/dishes/masala-dosa.jpg",
        imageWidth: 1200,
        imageHeight: 1600,
      },
      {
        id: "plain-dosa",
        name: "Plain Dosa",
        sectionSlug: "south-indian",
        priceInr: 100,
        image: "/images/dishes/plain-dosa.jpg",
        imageWidth: 1600,
        imageHeight: 1372,
      },
      { id: "butter-masala-dosa", name: "Butter Masala Dosa", sectionSlug: "south-indian", priceInr: 140 },
      { id: "butter-plain-dosa", name: "Butter Plain Dosa", sectionSlug: "south-indian", priceInr: 120 },
      { id: "paper-masala-dosa", name: "Paper Masala Dosa", sectionSlug: "south-indian", priceInr: 150 },
      { id: "paper-plain-dosa", name: "Paper Plain Dosa", sectionSlug: "south-indian", priceInr: 140 },
      { id: "paneer-masala-dosa", name: "Paneer Masala Dosa", sectionSlug: "south-indian", priceInr: 150 },
      { id: "paneer-plain-dosa", name: "Paneer Plain Dosa", sectionSlug: "south-indian", priceInr: 140 },
      {
        id: "cheese-masala-dosa",
        name: "Cheese Masala Dosa",
        sectionSlug: "south-indian",
        priceInr: 150,
        image: "/images/dishes/cheese-masala-dosa.jpg",
        imageWidth: 3024,
        imageHeight: 4032,
        isSignature: true,
      },
      { id: "cheese-plain-dosa", name: "Cheese Plain Dosa", sectionSlug: "south-indian", priceInr: 140 },
      {
        id: "sp-mysore-masala-dosa",
        name: "Sp. Mysore Masala Dosa",
        sectionSlug: "south-indian",
        priceInr: 180,
        image: "/images/dishes/mysore-masala-dosa.jpg",
        imageWidth: 3024,
        imageHeight: 4032,
        isSignature: true,
      },
      { id: "sp-mysore-plain-dosa", name: "Sp. Mysore Plain Dosa", sectionSlug: "south-indian", priceInr: 140 },
      {
        id: "sp-cheese-mysore-dosa",
        name: "Sp. Cheese Mysore Dosa",
        sectionSlug: "south-indian",
        priceInr: null,
        description: "House special Mysore dosa topped with shredded cheese.",
        image: "/images/dishes/cheese-mysore-dosa.jpg",
        imageWidth: 960,
        imageHeight: 1280,
      },
    ],
  },
];

export const ALL_MENU_ITEMS: MenuItem[] = MENU_SECTIONS.flatMap((section) => section.items);

export const SIGNATURE_ITEMS: MenuItem[] = ALL_MENU_ITEMS.filter((item) => item.isSignature);
```

- [ ] **Step 4: Implement `src/lib/menu-filter.ts`**

Create `src/lib/menu-filter.ts`:
```ts
import type { MenuSection } from "@/data/menu";

export function filterMenuSections(
  sections: MenuSection[],
  categorySlug: string,
  query: string
): MenuSection[] {
  const normalizedCategory = categorySlug.trim().toLowerCase();
  const hasMatchingCategory =
    normalizedCategory !== "" &&
    normalizedCategory !== "all" &&
    sections.some((section) => section.slug === normalizedCategory);

  const categoryFiltered = hasMatchingCategory
    ? sections.filter((section) => section.slug === normalizedCategory)
    : sections;

  const q = query.trim().toLowerCase();
  if (!q) {
    return categoryFiltered;
  }

  return categoryFiltered
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        const nameMatch = item.name.toLowerCase().includes(q);
        const descMatch = item.description ? item.description.toLowerCase().includes(q) : false;
        const sectionMatch = section.title.toLowerCase().includes(q);
        return nameMatch || descMatch || sectionMatch;
      }),
    }))
    .filter((section) => section.items.length > 0);
}

export function getSectionPriceRange(section: MenuSection): string {
  const prices = section.items
    .map((item) => item.priceInr)
    .filter((price): price is number => price !== null);

  if (prices.length === 0) {
    return "Ask at counter";
  }

  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? `₹${min}` : `₹${min} – ₹${max}`;
}
```

- [ ] **Step 5: Run test to verify it passes and commit**

Run: `npx vitest run src/__tests__/menu.test.ts`
Expected: `8 passed (8)`.

```bash
git add src/data/menu.ts src/lib/menu-filter.ts src/__tests__/menu.test.ts
git commit -m "feat: add typed 70-item menu dataset and filter helpers"
```

---

### Task 4: Design System Tokens, SEO Metadata & Chrome (`SiteHeader`, `SiteFooter`, `OpenStatusPill`, `PureVegMark`)

**Files:**
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`
- Create: `src/app/robots.ts`
- Create: `src/app/sitemap.ts`
- Create: `src/components/PureVegMark.tsx`
- Create: `src/components/OpenStatusPill.tsx`
- Create: `src/components/SiteHeader.tsx`
- Create: `src/components/SiteFooter.tsx`

**Interfaces:**
- Consumes `BUSINESS`, `getOpeningStatus`
- Produces root layout, typography CSS variables (`--font-display`, `--font-sans`), color tokens, JSON-LD, and global navigation shell

- [ ] **Step 1: Write `src/app/globals.css`**

```css
@import "tailwindcss";

:root {
  --bg-canvas: #faf6f0;
  --bg-surface: #ffffff;
  --bg-subtle: #f2eae0;
  --ink-primary: #1f1815;
  --ink-secondary: #574b45;
  --brand-crimson: #a61b1b;
  --brand-crimson-hover: #8c1515;
  --brand-gold: #b4650e;
  --veg-green: #15803d;
  --border-subtle: rgba(31, 24, 21, 0.1);
}

html {
  scroll-behavior: smooth;
  -webkit-tap-highlight-color: transparent;
}

body {
  background-color: var(--bg-canvas);
  color: var(--ink-primary);
  font-family: var(--font-sans), system-ui, -apple-system, sans-serif;
  text-rendering: optimizeLegibility;
}

.font-display {
  font-family: var(--font-display), Georgia, serif;
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

/* Native top-layer modal scroll containment (no body overflow locking) */
dialog:modal {
  overscroll-behavior: contain;
}

dialog::backdrop {
  background-color: rgba(20, 14, 11, 0.72);
  backdrop-filter: blur(4px);
  overflow: hidden;
  overscroll-behavior: contain;
}

/* Tactile button press and scoped hover */
.btn-press {
  transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms ease-out,
    border-color 150ms ease-out, color 150ms ease-out;
}

.btn-press:active {
  transform: scale(0.98);
}

@media (hover: hover) {
  .card-lift {
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease-out,
      border-color 200ms ease-out;
  }

  .card-lift:hover {
    transform: translateY(-2px);
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Write `src/components/PureVegMark.tsx` and `src/components/OpenStatusPill.tsx`**

Create `src/components/PureVegMark.tsx`:
```tsx
interface PureVegMarkProps {
  label?: string;
  size?: "sm" | "md";
}

export function PureVegMark({ label = "Pure Veg", size = "sm" }: PureVegMarkProps) {
  const boxSize = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  const dotSize = size === "md" ? "h-2 w-2" : "h-1.5 w-1.5";

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#15803D]">
      <span
        aria-hidden="true"
        className={`inline-flex ${boxSize} items-center justify-center rounded-[3px] border-[1.5px] border-[#15803D] bg-white`}
      >
        <span className={`${dotSize} rounded-full bg-[#15803D]`} />
      </span>
      {label ? <span>{label}</span> : <span className="sr-only">Vegetarian</span>}
    </span>
  );
}
```

Create `src/components/OpenStatusPill.tsx`:
```tsx
"use client";

import { useEffect, useState } from "react";
import { getOpeningStatus, type OpeningStatus } from "@/lib/hours";

export function OpenStatusPill({ initialStatus }: { initialStatus: OpeningStatus }) {
  const [status, setStatus] = useState<OpeningStatus>(initialStatus);

  useEffect(() => {
    const refresh = () => setStatus(getOpeningStatus());
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tabular-nums ${
        status.isOpen
          ? "border-[#15803D]/25 bg-[#15803D]/10 text-[#14532D]"
          : "border-[#1F1815]/15 bg-[#F2EAE0] text-[#574B45]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${status.isOpen ? "bg-[#15803D]" : "bg-[#B4650E]"}`}
      />
      <span className="font-semibold">{status.label}</span>
      <span className="hidden sm:inline text-[#574B45]">· {status.detail}</span>
    </span>
  );
}
```

- [ ] **Step 3: Write `src/components/SiteHeader.tsx` and `src/components/SiteFooter.tsx`**

Create `src/components/SiteHeader.tsx`:
```tsx
"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BUSINESS } from "@/data/business";
import type { OpeningStatus } from "@/lib/hours";
import { OpenStatusPill } from "./OpenStatusPill";
import { PureVegMark } from "./PureVegMark";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit Us" },
];

export function SiteHeader({ initialStatus }: { initialStatus: OpeningStatus }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A61B1B]"
          >
            <span className="font-display text-lg font-bold tracking-tight text-[#1F1815] sm:text-xl">
              {BUSINESS.shortName}
            </span>
            <span className="flex items-center gap-2 text-[11px] font-medium text-[#574B45]">
              <span>GH-5 Chopati · Sector 16</span>
              <PureVegMark label="Pure Veg" />
            </span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B] ${
                  active
                    ? "bg-[#1F1815] text-[#FAF6F0]"
                    : "text-[#574B45] hover:bg-[#F2EAE0] hover:text-[#1F1815]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden lg:block">
            <OpenStatusPill initialStatus={initialStatus} />
          </div>
          <a
            href={BUSINESS.phones[0].telHref}
            className="btn-press hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A61B1B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8C1515] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Call</span>
          </a>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white text-[#1F1815] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[var(--border-subtle)] bg-[#FAF6F0] px-4 py-4 md:hidden"
        >
          <div className="mb-3">
            <OpenStatusPill initialStatus={initialStatus} />
          </div>
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-base font-medium ${
                      active ? "bg-[#1F1815] text-white" : "text-[#1F1815] hover:bg-[#F2EAE0]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href={BUSINESS.phones[0].telHref}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#A61B1B] px-4 py-3 text-base font-semibold text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">Call {BUSINESS.phones[0].display}</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
```

Create `src/components/SiteFooter.tsx`:
```tsx
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS } from "@/data/business";
import { PureVegMark } from "./PureVegMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#1F1815] text-[#FAF6F0]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-bold text-white">{BUSINESS.name}</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#D8CEC4]">
            {BUSINESS.proprietor} · Serving Sector 16 since {BUSINESS.establishedYear}. Freshly cooked with{" "}
            {BUSINESS.ingredients.join(", ")}.
          </p>
          <div className="inline-flex rounded-full bg-white px-3 py-1">
            <PureVegMark label="100% Pure Vegetarian" size="md" />
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold uppercase tracking-wider text-[#E5B87A] text-xs">Visit & Hours</h3>
          <p className="flex items-start gap-2.5 text-[#EFE7DE]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B87A]" aria-hidden="true" />
            <span>{BUSINESS.address.full}</span>
          </p>
          <p className="flex items-start gap-2.5 tabular-nums text-[#EFE7DE]">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B87A]" aria-hidden="true" />
            <span>{BUSINESS.hours.summary}</span>
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/menu" className="text-sm font-medium text-white underline-offset-4 hover:underline">
              Full Menu
            </Link>
            <Link href="/gallery" className="text-sm font-medium text-white underline-offset-4 hover:underline">
              Photo Gallery
            </Link>
            <Link href="/visit" className="text-sm font-medium text-white underline-offset-4 hover:underline">
              Directions & Map
            </Link>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold uppercase tracking-wider text-[#E5B87A] text-xs">Contact Numbers</h3>
          <ul className="space-y-2.5">
            {BUSINESS.phones.map((phone) => (
              <li key={phone.digits} className="flex flex-wrap items-center gap-2">
                <a
                  href={phone.telHref}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 font-medium tabular-nums text-white hover:bg-white/20"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E5B87A]" aria-hidden="true" />
                  {phone.display}
                </a>
                <a
                  href={phone.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-[#EFE7DE] hover:bg-white/10"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-[#BFB3A8]">
        {BUSINESS.name} · {BUSINESS.address.shopNumber}, {BUSINESS.address.area}, {BUSINESS.address.city}
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Write `src/app/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts`**

Create `src/app/layout.tsx`:
```tsx
import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BUSINESS } from "@/data/business";
import { REVIEW_SUMMARY } from "@/data/reviews";
import { getOpeningStatus } from "@/lib/hours";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS.name} | GH-5 Chopati, Gandhinagar`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description: BUSINESS.description,
  openGraph: {
    title: `${BUSINESS.name} — Pure Veg Family Restaurant`,
    description: BUSINESS.description,
    type: "website",
    images: [
      {
        url: "/images/shop/storefront-wide.jpg",
        width: 4160,
        height: 2340,
        alt: `${BUSINESS.name} storefront at GH-5 Chopati, Sector 16, Gandhinagar`,
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const initialStatus = getOpeningStatus();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS.name,
    servesCuisine: ["Pav Bhaji", "South Indian", "Indo-Chinese", "Dal Bati", "Pizza"],
    priceRange: "₹200-400",
    telephone: BUSINESS.phones.map((p) => p.display),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.address.shopNumber}, ${BUSINESS.address.area}`,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.coordinates.lat,
      longitude: BUSINESS.coordinates.lng,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: BUSINESS.hours.days,
      opens: BUSINESS.hours.openTime,
      closes: BUSINESS.hours.closeTime,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: REVIEW_SUMMARY.rating,
      reviewCount: REVIEW_SUMMARY.totalCount,
    },
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1F1815] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader initialStatus={initialStatus} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
```

Create `src/app/robots.ts`:
```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
```

Create `src/app/sitemap.ts`:
```ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/menu", "/gallery", "/visit"];
  const now = new Date();
  return routes.map((route) => ({
    url: `https://mahashivshaktibhajipav.example${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
```

- [ ] **Step 5: Verify TypeScript & ESLint and commit**

Run: `npm run typecheck && npm run lint`
Expected: 0 errors.

```bash
git add src/app/globals.css src/app/layout.tsx src/app/robots.ts src/app/sitemap.ts src/components/PureVegMark.tsx src/components/OpenStatusPill.tsx src/components/SiteHeader.tsx src/components/SiteFooter.tsx
git commit -m "feat: add warm editorial design tokens, layout, SEO, and global header/footer"
```

---

### Task 5: Native Modal Infrastructure & Reusable Dish/Modal Components

**Files:**
- Create: `src/components/NativeDialog.tsx`
- Create: `src/components/DishPhotoModal.tsx`
- Create: `src/components/RateCardModal.tsx`
- Create: `src/components/LightboxModal.tsx`
- Create: `src/components/DishCard.tsx`

**Interfaces:**
- Consumes `MenuItem`, `GalleryItem`, `RATE_CARD_PAGES`
- Produces accessible native `<dialog>` overlays (zero manual focus trap or `role="dialog"`) and `DishCard`

- [ ] **Step 1: Write `src/components/NativeDialog.tsx`**

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function NativeDialog({
  open,
  onClose,
  ariaLabelledBy,
  children,
  maxWidthClass = "max-w-2xl",
}: NativeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={ariaLabelledBy}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = "";
        }
        onClose();
      }}
      onPointerDown={(e) => {
        if (dialogRef.current) {
          pressedOutsideRef.current = isOutside(e, dialogRef.current);
        }
      }}
      onPointerUp={(e) => {
        if (dialogRef.current && pressedOutsideRef.current && isOutside(e, dialogRef.current)) {
          dialogRef.current.close();
        }
        pressedOutsideRef.current = false;
      }}
      className={`m-auto w-[calc(100%-2rem)] ${maxWidthClass} rounded-2xl border border-[var(--border-subtle)] bg-[#FAF6F0] p-0 text-[#1F1815] shadow-2xl`}
    >
      {open ? children : null}
    </dialog>
  );
}
```

- [ ] **Step 2: Write `src/components/DishPhotoModal.tsx`, `src/components/RateCardModal.tsx`, and `src/components/LightboxModal.tsx`**

Create `src/components/DishPhotoModal.tsx`:
```tsx
"use client";

import { X } from "lucide-react";
import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { NativeDialog } from "./NativeDialog";
import { PureVegMark } from "./PureVegMark";

interface DishPhotoModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function DishPhotoModal({ item, onClose }: DishPhotoModalProps) {
  return (
    <NativeDialog open={Boolean(item)} onClose={onClose} ariaLabelledBy="dish-modal-title" maxWidthClass="max-w-lg">
      {item && item.image ? (
        <div className="overflow-hidden rounded-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-white px-5 py-4">
            <div className="space-y-1">
              <PureVegMark />
              <h1 id="dish-modal-title" className="font-display text-xl font-bold text-[#1F1815]">
                {item.name}
              </h1>
              <p className="text-sm font-semibold tabular-nums text-[#A61B1B]">
                {item.priceInr !== null ? `₹${item.priceInr}` : "Ask at counter"}
              </p>
            </div>
            <button
              type="button"
              autoFocus
              aria-label="Close dish preview"
              onClick={onClose}
              className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[#FAF6F0] text-[#1F1815] hover:bg-[#F2EAE0]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative aspect-[4/3] w-full bg-[#1F1815]">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 640px) 92vw, 512px"
              className="object-contain"
            />
          </div>
          {item.description && (
            <p className="bg-white px-5 py-3.5 text-sm text-[#574B45]">{item.description}</p>
          )}
        </div>
      ) : null}
    </NativeDialog>
  );
}
```

Create `src/components/RateCardModal.tsx`:
```tsx
"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { RATE_CARD_PAGES } from "@/data/gallery";
import { NativeDialog } from "./NativeDialog";

interface RateCardModalProps {
  open: boolean;
  onClose: () => void;
}

export function RateCardModal({ open, onClose }: RateCardModalProps) {
  const [index, setIndex] = useState(0);
  const current = RATE_CARD_PAGES[index];

  const prev = () => setIndex((i) => (i - 1 + RATE_CARD_PAGES.length) % RATE_CARD_PAGES.length);
  const next = () => setIndex((i) => (i + 1) % RATE_CARD_PAGES.length);

  return (
    <NativeDialog open={open} onClose={onClose} ariaLabelledBy="rate-card-title" maxWidthClass="max-w-2xl">
      <div className="flex flex-col overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-white px-5 py-4">
          <div>
            <h1 id="rate-card-title" className="font-display text-lg font-bold text-[#1F1815] sm:text-xl">
              {current.title}
            </h1>
            <p className="text-xs text-[#574B45] tabular-nums">
              Page {index + 1} of {RATE_CARD_PAGES.length} · {current.caption}
            </p>
          </div>
          <button
            type="button"
            autoFocus
            aria-label="Close menu rate card"
            onClick={onClose}
            className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[#FAF6F0] text-[#1F1815] hover:bg-[#F2EAE0]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-[3/4] max-h-[68vh] w-full bg-[#1F1815]">
          <Image
            src={current.src}
            alt={current.title}
            fill
            sizes="(max-width: 768px) 92vw, 672px"
            className="object-contain"
          />
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-white px-5 py-3">
          <button
            type="button"
            onClick={prev}
            className="btn-press inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[#1F1815] hover:bg-[#F2EAE0]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </button>
          <div className="flex gap-1.5">
            {RATE_CARD_PAGES.map((page, idx) => (
              <button
                key={page.id}
                type="button"
                aria-label={`View menu page ${idx + 1}`}
                aria-current={idx === index ? "true" : undefined}
                onClick={() => setIndex(idx)}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  idx === index ? "bg-[#A61B1B]" : "bg-[#1F1815]/20 hover:bg-[#1F1815]/40"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            className="btn-press inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[#1F1815] hover:bg-[#F2EAE0]"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </NativeDialog>
  );
}
```

Create `src/components/LightboxModal.tsx`:
```tsx
"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import type { GalleryItem } from "@/data/gallery";
import { NativeDialog } from "./NativeDialog";

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}

export function LightboxModal({ items, activeIndex, onChangeIndex, onClose }: LightboxModalProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, activeIndex, items.length, onChangeIndex]);

  return (
    <NativeDialog open={isOpen} onClose={onClose} ariaLabelledBy="lightbox-title" maxWidthClass="max-w-3xl">
      {current && activeIndex !== null ? (
        <div className="flex flex-col overflow-hidden rounded-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-white px-5 py-4">
            <div>
              <h1 id="lightbox-title" className="font-display text-lg font-bold text-[#1F1815] sm:text-xl">
                {current.title}
              </h1>
              <p className="text-xs text-[#574B45]">
                {activeIndex + 1} of {items.length} · {current.caption}
              </p>
            </div>
            <button
              type="button"
              autoFocus
              aria-label="Close photo viewer"
              onClick={onClose}
              className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[#FAF6F0] text-[#1F1815] hover:bg-[#F2EAE0]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-[#1F1815]">
            <Image
              src={current.src}
              alt={current.title}
              fill
              sizes="(max-width: 768px) 92vw, 768px"
              className="object-contain"
            />
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-white px-5 py-3">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              className="btn-press inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[#1F1815] hover:bg-[#F2EAE0]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              className="btn-press inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[#1F1815] hover:bg-[#F2EAE0]"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </NativeDialog>
  );
}
```

- [ ] **Step 3: Write `src/components/DishCard.tsx`**

```tsx
import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "@/data/menu";
import { PureVegMark } from "./PureVegMark";

export function DishCard({ item }: { item: MenuItem }) {
  return (
    <Link
      href={`/menu?category=${item.sectionSlug}`}
      className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B]"
    >
      {item.image && (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EAE0]">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <PureVegMark label="" />
            <span className="text-sm font-bold tabular-nums text-[#A61B1B]">
              {item.priceInr !== null ? `₹${item.priceInr}` : "Ask at counter"}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold leading-snug text-[#1F1815]">
            {item.name}
          </h3>
          {item.description && (
            <p className="line-clamp-2 text-xs leading-relaxed text-[#574B45]">{item.description}</p>
          )}
        </div>
        <span className="text-xs font-semibold text-[#A61B1B] group-hover:underline">
          View in menu →
        </span>
      </div>
    </Link>
  );
}
```

- [ ] **Step 4: Run typecheck & lint and commit**

Run: `npm run typecheck && npm run lint`
Expected: 0 errors.

```bash
git add src/components/NativeDialog.tsx src/components/DishPhotoModal.tsx src/components/RateCardModal.tsx src/components/LightboxModal.tsx src/components/DishCard.tsx
git commit -m "feat: add accessible native dialog modals and dish cards"
```

---

### Task 6: Home Page (`/`) — Editorial Storefront

**Files:**
- Create: `src/app/page.tsx`

**Interfaces:**
- Consumes `BUSINESS`, `MENU_SECTIONS`, `SIGNATURE_ITEMS`, `REVIEWS`, `REVIEW_SUMMARY`, `getOpeningStatus`, `getSectionPriceRange`, `DishCard`, `OpenStatusPill`, `PureVegMark`

- [ ] **Step 1: Implement `src/app/page.tsx`**

```tsx
import { ArrowRight, Clock, MapPin, MessageCircle, Navigation, Phone, Star, Utensils } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DishCard } from "@/components/DishCard";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { PureVegMark } from "@/components/PureVegMark";
import { BUSINESS } from "@/data/business";
import { MENU_SECTIONS, SIGNATURE_ITEMS } from "@/data/menu";
import { REVIEW_SUMMARY, REVIEWS } from "@/data/reviews";
import { getOpeningStatus } from "@/lib/hours";
import { getSectionPriceRange } from "@/lib/menu-filter";

export default function HomePage() {
  const initialStatus = getOpeningStatus();
  const featuredDishes = SIGNATURE_ITEMS.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[var(--border-subtle)] bg-[#FAF6F0]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="rounded-full border border-[#15803D]/25 bg-white px-3 py-1">
                <PureVegMark label={BUSINESS.dietaryLabel} size="md" />
              </div>
              <OpenStatusPill initialStatus={initialStatus} />
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B4650E]">
                {BUSINESS.address.shopNumber} · {BUSINESS.address.area}
              </p>
              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#1F1815] sm:text-5xl">
                Fresh Pure Veg Bhajipav, Dosas & Chopati Favorites.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#574B45] sm:text-lg">
                {BUSINESS.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {BUSINESS.ingredients.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border-subtle)] bg-[#F2EAE0] px-3 py-1 text-xs font-semibold text-[#1F1815]"
                >
                  Prepared with {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/menu"
                className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A61B1B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8C1515]"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                Explore Full Menu (70 Items)
              </Link>
              <a
                href={BUSINESS.coordinates.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1F1815]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1F1815] hover:bg-[#F2EAE0]"
              >
                <Navigation className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
                Directions
              </a>
              <a
                href={BUSINESS.phones[0].telHref}
                className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1F1815]/20 bg-white px-5 py-3 text-sm font-semibold tabular-nums text-[#1F1815] hover:bg-[#F2EAE0]"
              >
                <Phone className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                {BUSINESS.phones[0].display}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#1F1815] shadow-xl">
              <Image
                src="/images/shop/storefront-wide.jpg"
                alt="Maha Shiv Shakti Special Bhajipav storefront at GH-5 Chopati, Sector 16, Gandhinagar"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#574B45]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F1815]">
                <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                <span className="tabular-nums">
                  {REVIEW_SUMMARY.rating.toFixed(1)} ({REVIEW_SUMMARY.totalCount} Google reviews)
                </span>
                <span>· {BUSINESS.priceRange}</span>
              </span>
              <span className="tabular-nums">Daily {BUSINESS.hours.summary}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A61B1B]">
              Signature Dishes
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1815]">
              Fresh From the Tawa & Wok
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#A61B1B] hover:underline"
          >
            Browse all food photos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((dish) => (
            <DishCard key={dish.id} item={dish} />
          ))}
        </div>
      </section>

      {/* 8-Category Menu Snapshot */}
      <section className="border-y border-[var(--border-subtle)] bg-[#F2EAE0]/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B4650E]">
                Complete Menu
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1815]">
                8 Categories · 70 Pure Veg Dishes
              </h2>
            </div>
            <Link
              href="/menu"
              className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F1815] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#332924]"
            >
              Open Full Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MENU_SECTIONS.map((section) => (
              <Link
                key={section.slug}
                href={`/menu?category=${section.slug}`}
                className="card-lift flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-white p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#1F1815]">{section.title}</h3>
                    <span className="rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#574B45]">
                      {section.items.length} items
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#574B45]">{section.tagline}</p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs font-semibold">
                  <span className="tabular-nums text-[#A61B1B]">{getSectionPriceRange(section)}</span>
                  <span className="text-[#1F1815]">Browse →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seating & Verified Guest Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#F2EAE0]">
              <Image
                src="/images/shop/storefront-seating.jpg"
                alt="Open-air Chopati seating at Maha Shiv Shakti Special Bhajipav"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/30 bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E]">
                <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                <span className="tabular-nums">
                  {REVIEW_SUMMARY.rating.toFixed(1)} Rating · {REVIEW_SUMMARY.totalCount} {REVIEW_SUMMARY.source}
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1815]">
                Open-Air Chopati Seating & Fresh Preparation
              </h2>
              <p className="text-sm leading-relaxed text-[#574B45]">
                {BUSINESS.seatingNote} {BUSINESS.prepTimeNote}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {REVIEWS.slice(0, 4).map((review) => (
                <blockquote
                  key={review.id}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-white p-4"
                >
                  <p className="text-sm leading-relaxed text-[#1F1815]">“{review.quote}”</p>
                  <footer className="flex items-center justify-between text-xs text-[#574B45]">
                    <span className="font-semibold text-[#1F1815]">{review.author}</span>
                    <span aria-label={`${review.rating} out of 5 stars`} className="text-[#D97706]">
                      ★★★★★
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visit & Contact Band */}
      <section className="border-t border-[var(--border-subtle)] bg-[#F2EAE0]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A61B1B]">
              Visit Us Today
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1F1815] sm:text-3xl">
              {BUSINESS.address.shopNumber}, {BUSINESS.address.area}, {BUSINESS.address.city}
            </h2>
            <p className="flex flex-wrap items-center gap-4 text-sm text-[#574B45]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
                {BUSINESS.hours.summary}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
                Sector 16, Gandhinagar {BUSINESS.address.postalCode}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.phones[0].whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#15803D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
            <Link
              href="/visit"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1F1815]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1F1815] hover:bg-[#FAF6F0]"
            >
              View Map & All Numbers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
```

- [ ] **Step 2: Verify build & lint and commit**

Run: `npm run typecheck && npm run lint && npm run build`
Expected: PASS cleanly with static `/` generation.

```bash
git add src/app/page.tsx
git commit -m "feat: implement editorial Home storefront page"
```

---

### Task 7: Dedicated `/menu`, `/gallery`, and `/visit` Routes

**Files:**
- Create: `src/components/MenuExplorer.tsx`
- Create: `src/app/menu/page.tsx`
- Create: `src/components/GalleryGrid.tsx`
- Create: `src/app/gallery/page.tsx`
- Create: `src/app/visit/page.tsx`

**Interfaces:**
- Consumes `MENU_SECTIONS`, `ALL_MENU_ITEMS`, `filterMenuSections`, `GALLERY_ITEMS`, `GALLERY_TABS`, `DishPhotoModal`, `RateCardModal`, `LightboxModal`, `BUSINESS`, `getOpeningStatus`

- [ ] **Step 1: Write `src/components/MenuExplorer.tsx` and `src/app/menu/page.tsx`**

Create `src/components/MenuExplorer.tsx`:
```tsx
"use client";

import { Camera, FileText, Search, X } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { BUSINESS } from "@/data/business";
import { ALL_MENU_ITEMS, MENU_SECTIONS, type MenuItem } from "@/data/menu";
import { filterMenuSections } from "@/lib/menu-filter";
import { DishPhotoModal } from "./DishPhotoModal";
import { PureVegMark } from "./PureVegMark";
import { RateCardModal } from "./RateCardModal";

export function MenuExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") ?? "all";

  const [category, setCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [rateCardOpen, setRateCardOpen] = useState(false);

  const visibleSections = useMemo(
    () => filterMenuSections(MENU_SECTIONS, category, query),
    [category, query]
  );

  const selectCategory = (slug: string) => {
    setCategory(slug);
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    const qs = params.toString();
    router.replace(qs ? `/menu?${qs}` : "/menu", { scroll: false });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <PureVegMark label={`${BUSINESS.dietaryLabel} · ${ALL_MENU_ITEMS.length} Items`} size="md" />
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1F1815] sm:text-4xl">
            Full Menu & Rate List
          </h1>
          <p className="max-w-2xl text-sm text-[#574B45]">
            All dishes are prepared fresh with {BUSINESS.ingredients.join(", ")}. {BUSINESS.prepTimeNote}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRateCardOpen(true)}
          className="btn-press inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#1F1815]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#1F1815] hover:bg-[#F2EAE0]"
        >
          <FileText className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
          View Printed Rate Card (4 Pages)
        </button>
      </div>

      {/* Sticky Filter & Search Bar */}
      <div className="sticky top-[65px] z-30 -mx-4 mb-8 border-b border-[var(--border-subtle)] bg-[#FAF6F0]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={`btn-press shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold min-h-[38px] ${
                category === "all"
                  ? "bg-[#A61B1B] text-white"
                  : "border border-[var(--border-subtle)] bg-white text-[#1F1815] hover:bg-[#F2EAE0]"
              }`}
            >
              All ({ALL_MENU_ITEMS.length})
            </button>
            {MENU_SECTIONS.map((sec) => (
              <button
                key={sec.slug}
                type="button"
                onClick={() => selectCategory(sec.slug)}
                className={`btn-press shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold min-h-[38px] ${
                  category === sec.slug
                    ? "bg-[#A61B1B] text-white"
                    : "border border-[var(--border-subtle)] bg-white text-[#1F1815] hover:bg-[#F2EAE0]"
                }`}
              >
                {sec.title}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#574B45]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dosa, bhajipav, paneer..."
              aria-label="Search menu items"
              className="min-h-[44px] w-full rounded-full border border-[var(--border-subtle)] bg-white pl-10 pr-10 text-base text-[#1F1815] placeholder:text-[#574B45]/70 focus:border-[#A61B1B] focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#574B45] hover:bg-[#F2EAE0]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Menu Results */}
      {visibleSections.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-10 text-center space-y-3">
          <p className="font-display text-xl font-bold text-[#1F1815]">No dishes matched “{query}”</p>
          <p className="text-sm text-[#574B45]">
            Try clearing your search or switching back to all 8 menu categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              selectCategory("all");
            }}
            className="btn-press inline-flex min-h-[44px] items-center rounded-full bg-[#A61B1B] px-5 py-2 text-sm font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {visibleSections.map((section) => (
            <section key={section.slug} aria-labelledby={`sec-${section.slug}`} className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                <div>
                  <h2 id={`sec-${section.slug}`} className="font-display text-2xl font-bold text-[#1F1815]">
                    {section.title}
                    {section.portionNote && (
                      <span className="ml-2 text-sm font-medium text-[#574B45]">
                        ({section.portionNote})
                      </span>
                    )}
                  </h2>
                  <p className="text-xs text-[#574B45]">{section.tagline}</p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-[#574B45]">
                  {section.items.length} {section.items.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {section.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-white p-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {item.image && (
                        <button
                          type="button"
                          onClick={() => setSelectedDish(item)}
                          aria-label={`Preview photo of ${item.name}`}
                          className="btn-press relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#F2EAE0]"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </button>
                      )}
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <PureVegMark label="" />
                          <h3 className="truncate font-semibold text-[#1F1815]">{item.name}</h3>
                        </div>
                        {item.description && (
                          <p className="text-xs text-[#574B45]">{item.description}</p>
                        )}
                        {item.image && (
                          <button
                            type="button"
                            onClick={() => setSelectedDish(item)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#A61B1B] hover:underline"
                          >
                            <Camera className="h-3 w-3" aria-hidden="true" />
                            View dish photo
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="text-base font-bold tabular-nums text-[#1F1815]">
                        {item.priceInr !== null ? `₹${item.priceInr}` : "Ask at counter"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <DishPhotoModal item={selectedDish} onClose={() => setSelectedDish(null)} />
      <RateCardModal open={rateCardOpen} onClose={() => setRateCardOpen(false)} />
    </div>
  );
}
```

Create `src/app/menu/page.tsx`:
```tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuExplorer } from "@/components/MenuExplorer";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Menu & Rate List",
  description: `Explore all 70 pure vegetarian dishes across Bhajipau, Pulav, Chinese, Rice, Dalbati, Pizza, and South Indian Dosas at ${BUSINESS.name}.`,
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#574B45]">
          Loading menu...
        </div>
      }
    >
      <MenuExplorer />
    </Suspense>
  );
}
```

- [ ] **Step 2: Write `src/components/GalleryGrid.tsx` and `src/app/gallery/page.tsx`**

Create `src/components/GalleryGrid.tsx`:
```tsx
"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { GALLERY_ITEMS, GALLERY_TABS, type GalleryCategory } from "@/data/gallery";
import { LightboxModal } from "./LightboxModal";

export function GalleryGrid() {
  const [activeTab, setActiveTab] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeTab === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8 space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A61B1B]">
          Curated Photography
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#1F1815] sm:text-4xl">
          Dishes, Chopati Seating & Rate Card
        </h1>
        <p className="max-w-2xl text-sm text-[#574B45]">
          Real photos from Shop No-78 at GH-5 Chopati, Sector 16 — tap any photo to inspect full size.
        </p>
      </div>

      <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
        {GALLERY_TABS.map((tab) => (
          <button
            key={tab.slug}
            type="button"
            onClick={() => {
              setActiveTab(tab.slug);
              setLightboxIndex(null);
            }}
            className={`btn-press min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
              activeTab === tab.slug
                ? "bg-[#A61B1B] text-white"
                : "border border-[var(--border-subtle)] bg-white text-[#1F1815] hover:bg-[#F2EAE0]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EAE0]">
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="space-y-1 p-4">
              <h2 className="font-display text-lg font-semibold text-[#1F1815]">{item.title}</h2>
              <p className="line-clamp-2 text-xs text-[#574B45]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
```

Create `src/app/gallery/page.tsx`:
```tsx
import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: `Browse real dish photography, Chopati seating photos, and the 4-page printed menu rate card for ${BUSINESS.name}.`,
};

export default function GalleryPage() {
  return <GalleryGrid />;
}
```

- [ ] **Step 3: Write `src/app/visit/page.tsx`**

```tsx
import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import type { Metadata } from "next";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { PureVegMark } from "@/components/PureVegMark";
import { BUSINESS } from "@/data/business";
import { getOpeningStatus } from "@/lib/hours";

export const metadata: Metadata = {
  title: "Visit Us & Directions",
  description: `Find ${BUSINESS.name} at ${BUSINESS.address.full}. Open daily ${BUSINESS.hours.summary}. Call or WhatsApp directly.`,
};

export default function VisitPage() {
  const initialStatus = getOpeningStatus();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8 space-y-3 border-b border-[var(--border-subtle)] pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <PureVegMark label={BUSINESS.dietaryLabel} size="md" />
          <OpenStatusPill initialStatus={initialStatus} />
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#1F1815] sm:text-4xl">
          Visit {BUSINESS.shortName} at GH-5 Chopati
        </h1>
        <p className="max-w-2xl text-sm text-[#574B45]">
          {BUSINESS.address.full} · Open daily from 3:30 PM to 11:00 PM for Chopati dine-in and takeaway.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#1F1815]">Location & Directions</h2>
            <p className="flex items-start gap-2.5 text-sm text-[#574B45]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A61B1B]" aria-hidden="true" />
              <span>{BUSINESS.address.full}</span>
            </p>
            <p className="text-xs tabular-nums text-[#574B45]">
              GPS Coordinates: {BUSINESS.coordinates.lat.toFixed(6)}, {BUSINESS.coordinates.lng.toFixed(6)}
            </p>
            <a
              href={BUSINESS.coordinates.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#A61B1B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8C1515]"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Open in Google Maps
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#1F1815]">Call or WhatsApp</h2>
            <div className="space-y-3">
              {BUSINESS.phones.map((phone) => (
                <div
                  key={phone.digits}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[#FAF6F0] p-3.5"
                >
                  <div>
                    <p className="text-xs font-medium text-[#574B45]">{phone.label} Line</p>
                    <p className="text-base font-bold tabular-nums text-[#1F1815]">{phone.display}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={phone.telHref}
                      className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1F1815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#362C27]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call
                    </a>
                    <a
                      href={phone.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#15803D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-3">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#1F1815]">
              <Clock className="h-5 w-5 text-[#A61B1B]" aria-hidden="true" />
              Opening Hours
            </h2>
            <dl className="divide-y divide-[var(--border-subtle)] text-sm">
              {BUSINESS.hours.days.map((day) => (
                <div key={day} className="flex items-center justify-between py-2">
                  <dt className="font-medium text-[#1F1815]">{day}</dt>
                  <dd className="tabular-nums text-[#574B45]">3:30 PM – 11:00 PM</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-white shadow-sm">
            <iframe
              title="Map showing Maha Shiv Shakti Special Bhajipav at GH-5 Chopati, Sector 16, Gandhinagar"
              src={BUSINESS.coordinates.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full border-0 lg:h-[620px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Run full test suite, typecheck, lint, and production build**

Run: `npm test && npm run typecheck && npm run lint && npm run build`
Expected: All unit tests pass, 0 type/lint errors, and `next build` builds `/`, `/menu`, `/gallery`, `/visit`, `/robots.txt`, `/sitemap.xml` cleanly.

- [ ] **Step 5: Commit Task 7**

```bash
git add src/components/MenuExplorer.tsx src/app/menu/page.tsx src/components/GalleryGrid.tsx src/app/gallery/page.tsx src/app/visit/page.tsx
git commit -m "feat: add interactive menu, gallery lightbox, and visit routes"
```

---

### Task 8: Browser Verification & Design Polish Audit

**Files:**
- Verify: All routes (`/`, `/menu`, `/gallery`, `/visit`) in live browser at `1440x900` and `390x844`
- Run: Impeccable design checks (`impeccable critique` / `audit` / `polish`), `fix-layout-shift`, and `better-interface` checks

- [ ] **Step 1: Start production server and verify HTTP 200 across all routes**

Run:
```bash
npm run start -- -p 3100
```
Wait for `Ready`, then check routes `/`, `/menu`, `/menu?category=south-indian`, `/gallery`, `/visit` in Chrome/browser subagent at desktop (`1440x900`) and mobile (`390x844`):
- Zero console errors, zero failed network requests, zero broken images (`complete && naturalWidth > 0`).
- Verify category filtering, search + clear, `RateCardModal` page cycling + `Esc`/backdrop dismiss, `DishPhotoModal`, and `LightboxModal` arrow navigation.
- Run Impeccable visual/layout checks (`npx impeccable doctor --json` and `.gemini/skills/impeccable/scripts/impeccable check` / hook verification) and fix any findings.

- [ ] **Step 2: Re-run final verification gates after any polish edits**

Run: `npm test && npm run typecheck && npm run lint && npm run build`
Expected: 100% pass with zero warnings or errors.

- [ ] **Step 3: Commit any final polish fixes**

```bash
git status && git commit -m "chore: polish storefront after live browser and design audit"
```
