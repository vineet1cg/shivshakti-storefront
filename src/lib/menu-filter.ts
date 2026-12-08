import type { MenuSection } from "@/data/menu";

/** Filters menu sections by category slug and case-insensitive search query. */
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
    .map((section) => {
      const sectionMatch = section.title.toLowerCase().includes(q);
      return {
        ...section,
        items: section.items.filter((item) => {
          const nameMatch = item.name.toLowerCase().includes(q);
          const descMatch = item.description ? item.description.toLowerCase().includes(q) : false;
          return nameMatch || descMatch || sectionMatch;
        }),
      };
    })
    .filter((section) => section.items.length > 0);
}

/** Formats the min–max INR price range for a menu section. */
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
