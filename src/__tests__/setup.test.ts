import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("curated public assets", () => {
  it("contains storefront cover and first rate card image", () => {
    expect(existsSync(path.join(process.cwd(), "public/images/shop/storefront-wide.jpg"))).toBe(true);
    expect(existsSync(path.join(process.cwd(), "public/images/menu/rate-card-1-bhajipau-pulav.jpg"))).toBe(true);
  });
});
