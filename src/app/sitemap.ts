import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/menu", "/gallery", "/visit", "/promo"];
  const now = new Date();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shivshakti-storefront.vercel.app";
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
