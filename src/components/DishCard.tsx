import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "@/data/menu";
import { PureVegMark } from "./PureVegMark";

export function DishCard({ item }: { item: MenuItem }) {
  return (
    <Link
      href={`/menu?category=${item.sectionSlug}`}
      className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B]"
    >
      {item.image && (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EAE0]">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <PureVegMark label="" />
            <span className="text-sm font-bold tabular-nums text-[#A61B1B]">
              {item.priceInr !== null ? `₹${item.priceInr}` : "Ask at counter"}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold leading-snug text-[#1F1815]">
            {item.name}
          </h3>
          {item.description && (
            <p className="line-clamp-2 text-xs leading-relaxed text-[#574B45]">{item.description}</p>
          )}
        </div>
        <span className="text-xs font-semibold text-[#A61B1B] group-hover:underline">
          View in menu →
        </span>
      </div>
    </Link>
  );
}
