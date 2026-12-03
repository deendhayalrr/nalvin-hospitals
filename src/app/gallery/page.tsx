import { Metadata } from "next";
import GalleryClient from "@/components/gallery/GalleryClient";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { GalleryImage } from "@/types/gallery";

export const revalidate = 60;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: "Visual Gallery | NALVIN HOSPITAL – Facilities & Care",
  description:
    "Explore NALVIN HOSPITAL's visual gallery of hospital infrastructure, reception and waiting areas, treatment facilities, medical equipment, and patient care environments.",
  alternates: {
    canonical: `${siteUrl}/gallery`,
  },
  openGraph: {
    title: "Visual Gallery | NALVIN HOSPITAL",
    description:
      "Explore clinical facilities, equipment, and patient care environments at NALVIN HOSPITAL.",
    url: `${siteUrl}/gallery`,
    images: [
      {
        url: "/images/nalvin-hospital-logo.png",
        width: 1200,
        height: 630,
        alt: "NALVIN HOSPITAL Clinical Facilities Gallery",
      },
    ],
  },
};

export default async function GalleryPage() {
  let initialImages: GalleryImage[] = [];

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("gallery_images")
          .select("*")
          .eq("is_published", true)
          .order("created_at", { ascending: false });

        if (!error && data) {
          initialImages = data as GalleryImage[];
        }
      }
    } catch (err) {
      console.warn("[Gallery] Error pre-fetching images:", err);
    }
  }

  return <GalleryClient initialImages={initialImages} />;
}
