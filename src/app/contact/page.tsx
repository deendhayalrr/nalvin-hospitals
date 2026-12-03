import { Metadata } from "next";
import ContactClient from "@/components/contact/ContactClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: "Contact Us | NALVIN HOSPITAL – CARE • COMPASSION • CURE",
  description:
    "Contact NALVIN HOSPITAL. Submit an enquiry or reach out to our orthopaedic and hospital team.",
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: "Contact NALVIN HOSPITAL",
    description:
      "Get in touch with NALVIN HOSPITAL for orthopaedic trauma, arthroscopy, and joint replacement enquiries.",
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

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${siteUrl}/contact#webpage`,
  url: `${siteUrl}/contact`,
  name: "Contact Us | NALVIN HOSPITAL",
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
