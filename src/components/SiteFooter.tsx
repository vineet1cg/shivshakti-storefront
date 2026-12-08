import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS } from "@/data/business";
import { PureVegMark } from "./PureVegMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#1F1815] text-[#FAF6F0]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-bold text-white">{BUSINESS.name}</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#D8CEC4]">
            {BUSINESS.proprietor} · Serving Sector 16 since {BUSINESS.establishedYear}. Freshly cooked with{" "}
            {BUSINESS.ingredients.join(", ")}.
          </p>
          <div className="inline-flex rounded-full bg-white px-3 py-1">
            <PureVegMark label="100% Pure Vegetarian" size="md" />
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold uppercase tracking-wider text-[#E5B87A] text-xs">Visit & Hours</h3>
          <p className="flex items-start gap-2.5 text-[#EFE7DE]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B87A]" aria-hidden="true" />
            <span>{BUSINESS.address.full}</span>
          </p>
          <p className="flex items-start gap-2.5 tabular-nums text-[#EFE7DE]">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B87A]" aria-hidden="true" />
            <span>{BUSINESS.hours.summary}</span>
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/menu" className="text-sm font-medium text-white underline-offset-4 hover:underline">
              Full Menu
            </Link>
            <Link href="/gallery" className="text-sm font-medium text-white underline-offset-4 hover:underline">
              Photo Gallery
            </Link>
            <Link href="/visit" className="text-sm font-medium text-white underline-offset-4 hover:underline">
              Directions & Map
            </Link>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold uppercase tracking-wider text-[#E5B87A] text-xs">Contact Numbers</h3>
          <ul className="space-y-2.5">
            {BUSINESS.phones.map((phone) => (
              <li key={phone.digits} className="flex flex-wrap items-center gap-2">
                <a
                  href={phone.telHref}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 font-medium tabular-nums text-white hover:bg-white/20"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E5B87A]" aria-hidden="true" />
                  {phone.display}
                </a>
                <a
                  href={phone.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-[#EFE7DE] hover:bg-white/10"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-[#BFB3A8]">
        {BUSINESS.name} · {BUSINESS.address.shopNumber}, {BUSINESS.address.area}, {BUSINESS.address.city}
      </div>
    </footer>
  );
}
