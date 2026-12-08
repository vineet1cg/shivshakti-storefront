"use client";

import { MapPin, Navigation } from "lucide-react";
import { useState } from "react";
import { BUSINESS } from "@/data/business";

export function VisitMapCard() {
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-3.5">
        <span className="text-sm font-semibold text-[#1F1815]">Map & Coordinates</span>
        <a
          href={BUSINESS.coordinates.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-[#A61B1B] hover:underline"
        >
          Open in Google Maps →
        </a>
      </div>

      {showEmbed ? (
        <div className="h-[340px] w-full bg-[#F2EAE0]">
          <iframe
            title="Map showing Maha Shiv Shakti Special Bhajipav at GH-5 Chopati, Sector 16, Gandhinagar"
            src={BUSINESS.coordinates.embedUrl}
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <div className="flex flex-col items-start justify-between gap-4 bg-[#FAF6F0] p-6 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F1815]">
              <MapPin className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
              GH-5 Chopati, Sector 16, Gandhinagar
            </p>
            <p className="text-xs tabular-nums text-[#574B45]">
              {BUSINESS.coordinates.lat.toFixed(6)}, {BUSINESS.coordinates.lng.toFixed(6)} · Gujarat 382016
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowEmbed(true)}
              className="btn-press inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#1F1815]/20 bg-white px-4 py-2 text-xs font-semibold text-[#1F1815] hover:bg-[#F2EAE0]"
            >
              Load Embedded Map
            </button>
            <a
              href={BUSINESS.coordinates.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#A61B1B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8C1515]"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              Open Google Maps
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
