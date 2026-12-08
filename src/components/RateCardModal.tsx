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
