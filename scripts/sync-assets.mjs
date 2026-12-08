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
