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
