"use client";

import { X } from "lucide-react";
import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { NativeDialog } from "./NativeDialog";
import { PureVegMark } from "./PureVegMark";

interface DishPhotoModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function DishPhotoModal({ item, onClose }: DishPhotoModalProps) {
  return (
    <NativeDialog open={Boolean(item)} onClose={onClose} ariaLabelledBy="dish-modal-title" maxWidthClass="max-w-lg">
      {item && item.image ? (
        <div className="overflow-hidden rounded-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-white px-5 py-4">
            <div className="space-y-1">
              <PureVegMark />
              <h1 id="dish-modal-title" className="font-display text-xl font-bold text-[#1F1815]">
                {item.name}
              </h1>
              <p className="text-sm font-semibold tabular-nums text-[#A61B1B]">
                {item.priceInr !== null ? `₹${item.priceInr}` : "Ask at counter"}
              </p>
            </div>
            <button
              type="button"
              autoFocus
              aria-label="Close dish preview"
              onClick={onClose}
              className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[#FAF6F0] text-[#1F1815] hover:bg-[#F2EAE0]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative aspect-[4/3] w-full bg-[#1F1815]">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 640px) 92vw, 512px"
              className="object-contain"
            />
          </div>
          {item.description && (
            <p className="bg-white px-5 py-3.5 text-sm text-[#574B45]">{item.description}</p>
          )}
        </div>
      ) : null}
    </NativeDialog>
  );
}
