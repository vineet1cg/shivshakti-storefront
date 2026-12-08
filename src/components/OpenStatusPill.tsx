"use client";

import { useEffect, useState } from "react";
import { getOpeningStatus, type OpeningStatus } from "@/lib/hours";

export function OpenStatusPill({ initialStatus }: { initialStatus: OpeningStatus }) {
  const [status, setStatus] = useState<OpeningStatus>(initialStatus);

  useEffect(() => {
    const refresh = () => setStatus(getOpeningStatus());
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tabular-nums ${
        status.isOpen
          ? "border-[#15803D]/25 bg-[#15803D]/10 text-[#14532D]"
          : "border-[#1F1815]/15 bg-[#F2EAE0] text-[#574B45]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${status.isOpen ? "bg-[#15803D]" : "bg-[#B4650E]"}`}
      />
      <span className="font-semibold">{status.label}</span>
      <span className="hidden sm:inline text-[#574B45]">· {status.detail}</span>
    </span>
  );
}
