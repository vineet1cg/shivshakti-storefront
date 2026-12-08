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
    title: "Shop No-77 Entrance View",
    caption: "Front view showing Shop No-77 storefront banner and dining setup",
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
    caption: "Classic bhajipav topped with fresh coriander and served with toasted pav",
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
