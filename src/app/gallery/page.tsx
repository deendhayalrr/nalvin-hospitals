import { Metadata } from "next";
import GalleryClient from "@/components/gallery/GalleryClient";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { SEOMetadataContent } from "@/types/cms";
import { GalleryImage } from "@/types/gallery";

export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const sections = await getAllPublishedSections();
  const seo = (sections.seo_metadata as SEOMetadataContent) || defaults.DEFAULT_SEO_METADATA;
  const title = "Our Hospital Gallery | NALVIN HOSPITAL – CARE • COMPASSION • CURE";
  const description =
    seo.defaultDescription ||
    "Explore NALVIN HOSPITAL's visual gallery of hospital infrastructure, reception areas, clinical spaces, and patient care environments.";

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/gallery`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/gallery`,
      images: [
        {
          url: "/images/nalvin-hospital-logo.png",
          width: 1200,
          height: 630,
          alt: "NALVIN HOSPITAL Gallery",
        },
      ],
    },
  };
}

export default async function GalleryPage() {
  let initialImages: GalleryImage[] = [];

  const [sections] = await Promise.all([getAllPublishedSections()]);
  const gallerySection = sections.homepage_gallery as
    | { description?: string }
    | undefined;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("gallery_images")
          .select("*")
          .eq("is_published", true)
          .order("is_featured", { ascending: false })
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: false });

        if (!error && data) {
          initialImages = data as GalleryImage[];
        }
      }
    } catch (err) {
      console.warn("[Gallery] Error pre-fetching images:", err);
    }
  }

  return (
    <GalleryClient
      initialImages={initialImages}
      introDescription={gallerySection?.description}
    />
  );
}
