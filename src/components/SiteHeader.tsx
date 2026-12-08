"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BUSINESS } from "@/data/business";
import type { OpeningStatus } from "@/lib/hours";
import { OpenStatusPill } from "./OpenStatusPill";
import { PureVegMark } from "./PureVegMark";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit Us" },
];

export function SiteHeader({ initialStatus }: { initialStatus: OpeningStatus }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A61B1B]"
          >
            <span className="font-display text-lg font-bold tracking-tight text-[#1F1815] sm:text-xl">
              {BUSINESS.shortName}
            </span>
            <span className="flex items-center gap-2 text-[11px] font-medium text-[#574B45]">
              <span>GH-5 Chopati · Sector 16</span>
              <PureVegMark label="Pure Veg" />
            </span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B] ${
                  active
                    ? "bg-[#1F1815] text-[#FAF6F0]"
                    : "text-[#574B45] hover:bg-[#F2EAE0] hover:text-[#1F1815]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden lg:block">
            <OpenStatusPill initialStatus={initialStatus} />
          </div>
          <a
            href={BUSINESS.phones[0].telHref}
            className="btn-press hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A61B1B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8C1515] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B1B]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Call</span>
          </a>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white text-[#1F1815] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[var(--border-subtle)] bg-[#FAF6F0] px-4 py-4 md:hidden"
        >
          <div className="mb-3">
            <OpenStatusPill initialStatus={initialStatus} />
          </div>
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-base font-medium ${
                      active ? "bg-[#1F1815] text-white" : "text-[#1F1815] hover:bg-[#F2EAE0]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href={BUSINESS.phones[0].telHref}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#A61B1B] px-4 py-3 text-base font-semibold text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">Call {BUSINESS.phones[0].display}</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
