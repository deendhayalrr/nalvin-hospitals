import { Metadata } from "next";
import ContactClient from "@/components/contact/ContactClient";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import { SEOMetadataContent } from "@/types/cms";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const sections = await getAllPublishedSections();
  const seo = (sections.seo_metadata as SEOMetadataContent) || defaults.DEFAULT_SEO_METADATA;
  const title = seo.contactTitle || "Contact Nalvin Hospital | NALVIN HOSPITAL";
  const description =
    seo.contactDescription ||
    "Contact NALVIN HOSPITAL. View our official hospital address, telephone numbers, email, and Google Maps directions.";

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/contact`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/contact`,
      images: [
        {
          url: "/images/nalvin-hospital-logo.png",
          width: 1200,
          height: 630,
          alt: "NALVIN HOSPITAL – CARE • COMPASSION • CURE",
        },
      ],
    },
  };
}

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${siteUrl}/contact#webpage`,
  url: `${siteUrl}/contact`,
  name: "Contact Nalvin Hospital | NALVIN HOSPITAL",
  description:
    "Contact NALVIN HOSPITAL for orthopaedic trauma, arthroscopy, and joint replacement enquiries.",
  mainEntity: {
    "@id": `${siteUrl}/#organization`,
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
