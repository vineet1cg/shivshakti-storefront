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
