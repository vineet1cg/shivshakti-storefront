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
