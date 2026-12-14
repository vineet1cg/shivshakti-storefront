import { Clock, Facebook, Instagram, MapPin, MessageCircle, Navigation, Phone, UtensilsCrossed, Youtube } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { PureVegMark } from "@/components/PureVegMark";
import { BUSINESS } from "@/data/business";
import { SIGNATURE_ITEMS } from "@/data/menu";
import { getOpeningStatus } from "@/lib/hours";

export const metadata: Metadata = {
  title: "Official Promo & Links",
  description: `Quick links for ${BUSINESS.name} at ${BUSINESS.address.full}. Browse the menu, get GPS directions, or order via WhatsApp & Call.`,
};

export default function PromoPage() {
  const initialStatus = getOpeningStatus();
  const primaryPhone = BUSINESS.phones[0];
  const featured = SIGNATURE_ITEMS.filter((item) => item.image).slice(0, 4);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Compact Brand Card */}
      <section className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-white shadow-sm">
        <div className="relative aspect-[16/9] w-full bg-[#1F1815]">
          <Image
            src="/images/shop/storefront-wide.jpg"
            alt={`${BUSINESS.listingTitle} at Shop No-78, GH-5 Chopati`}
            fill
            priority
            sizes="(max-width: 672px) 100vw, 672px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1815]/90 via-[#1F1815]/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <PureVegMark label={BUSINESS.dietaryLabel} size="sm" />
              <OpenStatusPill initialStatus={initialStatus} />
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {BUSINESS.listingTitle}
            </h1>
            <p className="mt-1 text-xs text-white/85 sm:text-sm">
              Serving since {BUSINESS.establishedYear} · {BUSINESS.address.shopNumber}, {BUSINESS.address.area}, {BUSINESS.address.city}
            </p>
          </div>
        </div>

        {/* Primary Action Stack (Instagram & YouTube Link-in-Bio) */}
        <div className="space-y-3 p-5 sm:p-6">
          <Link
            href="/menu"
            className="btn-press flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#A61B1B] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#8C1515]"
          >
            <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
            Explore Full Menu (70+ Pure Veg Dishes)
          </Link>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={primaryPhone.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Order
            </a>
            <a
              href={BUSINESS.coordinates.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[#FAF6F0] px-4 py-3 text-sm font-semibold text-[#1F1815] hover:bg-[#F2EAE0]"
            >
              <Navigation className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
              Directions (Shop No-78)
            </a>
          </div>

          <a
            href={primaryPhone.telHref}
            className="btn-press flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#1F1815] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#362C27]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {primaryPhone.display}
          </a>
        </div>
      </section>

      {/* Crowd Favorites */}
      <section className="mt-8 space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-xl font-bold text-[#1F1815]">Chopati Favorites</h2>
          <Link href="/gallery" className="text-xs font-semibold text-[#A61B1B] hover:underline">
            View all photos →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3.5">
          {featured.map((item) => (
            <Link
              key={item.id}
              href={`/menu?category=${item.sectionSlug}`}
              className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white transition hover:border-[#A61B1B]/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EAE0]">
                <Image
                  src={item.image!}
                  alt={item.name}
                  fill
                  sizes="(max-width: 672px) 50vw, 320px"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-3">
                <p className="line-clamp-1 text-sm font-semibold text-[#1F1815]">{item.name}</p>
                {item.priceInr !== null && (
                  <p className="mt-0.5 text-xs font-bold tabular-nums text-[#A61B1B]">₹{item.priceInr}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Official Social Channels */}
      <section className="mt-8 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1F1815]">Follow Us</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <a
            href={BUSINESS.socials.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-white p-4 hover:border-[#A61B1B]/40"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6F0] text-[#A61B1B]">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#1F1815]">Instagram Reels &amp; Updates</p>
              <p className="text-xs text-[#574B45]">{BUSINESS.socials.instagram.handle}</p>
            </div>
          </a>

          <a
            href={BUSINESS.socials.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-white p-4 hover:border-[#A61B1B]/40"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6F0] text-[#A61B1B]">
              <Youtube className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#1F1815]">YouTube Shorts &amp; Kitchen</p>
              <p className="text-xs text-[#574B45]">{BUSINESS.socials.youtube.handle}</p>
            </div>
          </a>

          <a
            href={BUSINESS.socials.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-white p-4 hover:border-[#A61B1B]/40 sm:col-span-2"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6F0] text-[#A61B1B]">
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#1F1815]">Facebook Page</p>
              <p className="text-xs text-[#574B45]">{BUSINESS.socials.facebook.handle}</p>
            </div>
          </a>
        </div>
      </section>

      {/* Hours & Address Footer Card */}
      <section className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[#FAF6F0] p-5 text-xs text-[#574B45] space-y-2">
        <p className="flex items-center gap-2 font-medium text-[#1F1815]">
          <Clock className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
          Open Daily: {BUSINESS.hours.summary}
        </p>
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A61B1B]" aria-hidden="true" />
          <span>{BUSINESS.address.full}</span>
        </p>
        <p className="pt-1 text-[11px] text-[#574B45]/90">{BUSINESS.prepTimeNote}</p>
      </section>
    </div>
  );
}
