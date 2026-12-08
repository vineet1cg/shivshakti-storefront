import { ArrowRight, Clock, MapPin, MessageCircle, Navigation, Phone, Star, Utensils } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DishCard } from "@/components/DishCard";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { PureVegMark } from "@/components/PureVegMark";
import { BUSINESS } from "@/data/business";
import { MENU_SECTIONS, SIGNATURE_ITEMS } from "@/data/menu";
import { REVIEW_SUMMARY, REVIEWS } from "@/data/reviews";
import { getOpeningStatus } from "@/lib/hours";
import { getSectionPriceRange } from "@/lib/menu-filter";

export default function HomePage() {
  const initialStatus = getOpeningStatus();
  const featuredDishes = SIGNATURE_ITEMS.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[var(--border-subtle)] bg-[#FAF6F0]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="rounded-full border border-[#15803D]/25 bg-white px-3 py-1">
                <PureVegMark label={BUSINESS.dietaryLabel} size="md" />
              </div>
              <OpenStatusPill initialStatus={initialStatus} />
            </div>

            <div className="space-y-3.5">
              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#1F1815] sm:text-5xl">
                Fresh Pure Veg Bhajipav, Dosas &amp; Chopati Favorites.
              </h1>
              <p className="flex items-center gap-2 text-sm font-medium text-[#574B45]">
                <MapPin className="h-4 w-4 shrink-0 text-[#A61B1B]" aria-hidden="true" />
                <span>
                  {BUSINESS.address.shopNumber} · {BUSINESS.address.area}
                </span>
              </p>
              <p className="max-w-[65ch] text-base leading-relaxed text-[#574B45] sm:text-lg">
                {BUSINESS.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {BUSINESS.ingredients.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border-subtle)] bg-[#F2EAE0] px-3 py-1 text-xs font-semibold text-[#1F1815]"
                >
                  Prepared with {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/menu"
                className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A61B1B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8C1515]"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                Explore Full Menu (70 Items)
              </Link>
              <a
                href={BUSINESS.coordinates.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1F1815]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1F1815] hover:bg-[#F2EAE0]"
              >
                <Navigation className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
                Directions
              </a>
              <a
                href={BUSINESS.phones[0].telHref}
                className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1F1815]/20 bg-white px-5 py-3 text-sm font-semibold tabular-nums text-[#1F1815] hover:bg-[#F2EAE0]"
              >
                <Phone className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                {BUSINESS.phones[0].display}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#1F1815] shadow-xl">
              <Image
                src="/images/shop/storefront-wide.jpg"
                alt="Maha Shiv Shakti Special Bhajipav storefront at GH-5 Chopati, Sector 16, Gandhinagar"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#574B45]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F1815]">
                <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                <span className="tabular-nums">
                  {REVIEW_SUMMARY.rating.toFixed(1)} ({REVIEW_SUMMARY.totalCount} Google reviews)
                </span>
                <span>· {BUSINESS.priceRange}</span>
              </span>
              <span className="tabular-nums">Daily {BUSINESS.hours.summary}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1815]">
              Fresh From the Tawa &amp; Wok
            </h2>
            <p className="text-sm text-[#574B45]">
              Prices shown are for takeaway and dine-in.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#A61B1B] hover:underline"
          >
            Browse all food photos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((dish) => (
            <DishCard key={dish.id} item={dish} />
          ))}
        </div>
      </section>

      {/* 8-Category Menu Snapshot */}
      <section className="border-y border-[var(--border-subtle)] bg-[#F2EAE0]/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1815]">
              8 Categories · 70 Pure Veg Dishes
            </h2>
            <Link
              href="/menu"
              className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F1815] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#332924]"
            >
              Open Full Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MENU_SECTIONS.map((section) => (
              <Link
                key={section.slug}
                href={`/menu?category=${section.slug}`}
                className="card-lift flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-white p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#1F1815]">{section.title}</h3>
                    <span className="rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#574B45]">
                      {section.items.length} items
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#574B45]">{section.tagline}</p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs font-semibold">
                  <span className="tabular-nums text-[#A61B1B]">{getSectionPriceRange(section)}</span>
                  <span className="text-[#1F1815]">Browse →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seating & Verified Guest Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#F2EAE0]">
              <Image
                src="/images/dishes/veg-manchurian-rice.jpg"
                alt="Freshly wok-tossed Veg. Manchurian Rice served at Maha Shiv Shakti Special Bhajipav"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1815]">
                Open-Air Chopati Seating &amp; Fresh Preparation
              </h2>
              <p className="max-w-[65ch] text-sm leading-relaxed text-[#574B45]">
                {BUSINESS.seatingNote} {BUSINESS.prepTimeNote}
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/30 bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E]">
                <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                <span className="tabular-nums">
                  {REVIEW_SUMMARY.rating.toFixed(1)} Rating · {REVIEW_SUMMARY.totalCount} {REVIEW_SUMMARY.source}
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {REVIEWS.slice(0, 4).map((review) => (
                <blockquote
                  key={review.id}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-white p-4"
                >
                  <p className="max-w-[65ch] text-sm leading-relaxed text-[#1F1815]">“{review.quote}”</p>
                  <footer className="flex items-center justify-between text-xs text-[#574B45]">
                    <span className="font-semibold text-[#1F1815]">{review.author}</span>
                    <span aria-label={`${review.rating} out of 5 stars`} className="text-[#D97706]">
                      ★★★★★
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visit & Contact Band */}
      <section className="border-t border-[var(--border-subtle)] bg-[#F2EAE0]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center">
          <div className="space-y-2.5">
            <h2 className="font-display text-2xl font-bold text-[#1F1815] sm:text-3xl">
              {BUSINESS.address.shopNumber}, {BUSINESS.address.area}, {BUSINESS.address.city}
            </h2>
            <p className="flex max-w-[65ch] flex-wrap items-center gap-4 text-sm text-[#574B45]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
                {BUSINESS.hours.summary}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#A61B1B]" aria-hidden="true" />
                Sector 16, Gandhinagar {BUSINESS.address.postalCode}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.phones[0].whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#15803D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
            <Link
              href="/visit"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1F1815]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1F1815] hover:bg-[#FAF6F0]"
            >
              View Map &amp; All Numbers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
