import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BUSINESS } from "@/data/business";
import { REVIEW_SUMMARY } from "@/data/reviews";
import { getOpeningStatus } from "@/lib/hours";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://shivshakti-storefront.vercel.app"),
  title: {
    default: `${BUSINESS.name} | GH-5 Chopati, Gandhinagar`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description: BUSINESS.description,
  openGraph: {
    title: `${BUSINESS.name} — Pure Veg Family Restaurant`,
    description: BUSINESS.description,
    type: "website",
    images: [
      {
        url: "/images/shop/storefront-wide.jpg",
        width: 4160,
        height: 2340,
        alt: `${BUSINESS.name} storefront at GH-5 Chopati, Sector 16, Gandhinagar`,
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const initialStatus = getOpeningStatus();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS.name,
    servesCuisine: ["Pav Bhaji", "South Indian", "Indo-Chinese", "Dal Bati", "Pizza"],
    priceRange: "₹200-400",
    telephone: BUSINESS.phones.map((p) => p.display),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.address.shopNumber}, ${BUSINESS.address.area}`,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.coordinates.lat,
      longitude: BUSINESS.coordinates.lng,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: BUSINESS.hours.days,
      opens: BUSINESS.hours.openTime,
      closes: BUSINESS.hours.closeTime,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: REVIEW_SUMMARY.rating,
      reviewCount: REVIEW_SUMMARY.totalCount,
    },
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1F1815] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader initialStatus={initialStatus} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
