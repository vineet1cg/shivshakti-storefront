import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: `Browse real dish photography, Chopati seating photos, and the 4-page printed menu rate card for ${BUSINESS.name}.`,
};

export default function GalleryPage() {
  return <GalleryGrid />;
}
