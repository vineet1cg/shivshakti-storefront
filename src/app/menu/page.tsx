import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuExplorer } from "@/components/MenuExplorer";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Menu & Rate List",
  description: `Explore all 70 pure vegetarian dishes across Bhajipau, Pulav, Chinese, Rice, Dalbati, Pizza, and South Indian Dosas at ${BUSINESS.name}.`,
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#574B45]">
          Loading menu...
        </div>
      }
    >
      <MenuExplorer />
    </Suspense>
  );
}
