"use client";

import { Camera, FileText, Search, X } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BUSINESS } from "@/data/business";
import { ALL_MENU_ITEMS, MENU_SECTIONS, type MenuItem } from "@/data/menu";
import { filterMenuSections } from "@/lib/menu-filter";
import { DishPhotoModal } from "./DishPhotoModal";
import { PureVegMark } from "./PureVegMark";
import { RateCardModal } from "./RateCardModal";

export function MenuExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlCategory = searchParams.get("category") ?? "all";

  const [category, setCategory] = useState<string>(urlCategory);
  const [query, setQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [rateCardOpen, setRateCardOpen] = useState(false);

  useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);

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
            Full Menu &amp; Rate List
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
          <div className="flex gap-2 overflow-x-auto py-1">
            <button
              type="button"
              aria-pressed={category === "all"}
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
                aria-pressed={category === sec.slug}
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
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Menu Results */}
      {visibleSections.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-10 text-center space-y-3">
          <p className="font-display text-xl font-bold text-[#1F1815]">No dishes matched &ldquo;{query}&rdquo;</p>
          <p className="text-sm text-[#574B45]">
            Try clearing your search or switching back to all {MENU_SECTIONS.length} menu categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              selectCategory("all");
            }}
            className="btn-press inline-flex min-h-[44px] items-center rounded-full bg-[#A61B1B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#8C1515]"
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
