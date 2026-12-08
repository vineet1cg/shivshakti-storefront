import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { OpenStatusPill } from "@/components/OpenStatusPill";
import { PureVegMark } from "@/components/PureVegMark";
import { VisitMapCard } from "@/components/VisitMapCard";
import { BUSINESS } from "@/data/business";
import { getOpeningStatus } from "@/lib/hours";

export const metadata: Metadata = {
  title: "Visit Us & Directions",
  description: `Find ${BUSINESS.name} at ${BUSINESS.address.full}. Open daily ${BUSINESS.hours.summary}. Call or WhatsApp directly.`,
};

export default function VisitPage() {
  const initialStatus = getOpeningStatus();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8 space-y-3 border-b border-[var(--border-subtle)] pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <PureVegMark label={BUSINESS.dietaryLabel} size="md" />
          <OpenStatusPill initialStatus={initialStatus} />
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#1F1815] sm:text-4xl">
          Visit {BUSINESS.shortName} at GH-5 Chopati
        </h1>
        <p className="max-w-2xl text-sm text-[#574B45]">
          {BUSINESS.address.full} · Open daily from 3:30 PM to 11:00 PM for Chopati dine-in and takeaway.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#1F1815]">Location &amp; Directions</h2>
            <p className="flex items-start gap-2.5 text-sm text-[#574B45]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A61B1B]" aria-hidden="true" />
              <span>{BUSINESS.address.full}</span>
            </p>
            <p className="text-xs tabular-nums text-[#574B45]">
              GPS Coordinates: {BUSINESS.coordinates.lat.toFixed(6)}, {BUSINESS.coordinates.lng.toFixed(6)}
            </p>
            <a
              href={BUSINESS.coordinates.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#A61B1B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8C1515]"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Open in Google Maps
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#1F1815]">Call or WhatsApp</h2>
            <div className="space-y-3">
              {BUSINESS.phones.map((phone) => (
                <div
                  key={phone.digits}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[#FAF6F0] p-3.5"
                >
                  <div>
                    <p className="text-xs font-medium text-[#574B45]">{phone.label} Line</p>
                    <p className="text-base font-bold tabular-nums text-[#1F1815]">{phone.display}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={phone.telHref}
                      className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1F1815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#362C27]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call
                    </a>
                    <a
                      href={phone.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#15803D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-3">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#1F1815]">
              <Clock className="h-5 w-5 text-[#A61B1B]" aria-hidden="true" />
              Opening Hours
            </h2>
            <dl className="divide-y divide-[var(--border-subtle)] text-sm">
              {BUSINESS.hours.days.map((day) => (
                <div key={day} className="flex items-center justify-between py-2">
                  <dt className="font-medium text-[#1F1815]">{day}</dt>
                  <dd className="tabular-nums text-[#574B45]">3:30 PM – 11:00 PM</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#F2EAE0] shadow-sm">
            <div className="relative aspect-[16/10] w-full bg-[#181210]">
              <Image
                src="/images/shop/storefront-angle.jpg"
                alt="Maha Shiv Shakti Special Bhajipav storefront at Stall No-78, GH-5 Chopati"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] bg-white px-6 py-4">
              <div>
                <p className="font-display text-lg font-bold text-[#1F1815]">
                  Stall No-78 · GH-5 Chopati, Sector 16
                </p>
                <p className="text-xs text-[#574B45]">
                  GH Road, Sector 16, Gandhinagar 382016
                </p>
              </div>
              <a
                href={BUSINESS.coordinates.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#1F1815]/20 bg-[#FAF6F0] px-4 py-2 text-xs font-semibold text-[#1F1815] hover:bg-[#F2EAE0]"
              >
                <Navigation className="h-3.5 w-3.5 text-[#A61B1B]" aria-hidden="true" />
                Directions
              </a>
            </div>
          </div>

          <VisitMapCard />
        </div>
      </div>
    </div>
  );
}
