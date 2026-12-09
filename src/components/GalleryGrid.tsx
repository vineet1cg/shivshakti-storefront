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
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#1F1815] sm:text-4xl">
          Dishes, Chopati Seating &amp; Rate Card
        </h1>
        <p className="max-w-2xl text-sm text-[#574B45]">
          Real photos from Shop No-78 at GH-5 Chopati, Sector 16 — tap any photo to inspect full size.
        </p>
      </div>

      <div className="mb-8 flex gap-2 overflow-x-auto py-1">
        {GALLERY_TABS.map((tab) => (
          <button
            key={tab.slug}
            type="button"
            aria-pressed={activeTab === tab.slug}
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
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden ${
                item.category === "rate-card" || item.width / item.height > 1.5
                  ? "bg-[#181210]"
                  : "bg-[#F2EAE0]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={
                  item.category === "rate-card" || item.width / item.height > 1.5
                    ? "object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    : "object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                }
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
