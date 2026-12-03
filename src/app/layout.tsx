import type { Metadata, Viewport } from "next";
import "./globals.css";
import WebsiteShell from "@/components/layout/WebsiteShell";
import { HOSPITAL_INFO } from "@/lib/hospital-info";
import { getAllPublishedSections } from "@/lib/cms";
import { CMSProvider } from "@/components/cms/CMSProvider";

export const revalidate = 60;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const viewport: Viewport = {
  themeColor: "#101E3A",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: `${siteUrl}/`,
  },
  title: {
    default: "NALVIN HOSPITAL | CARE • COMPASSION • CURE",
    template: "%s | NALVIN HOSPITAL",
  },
  description:
    "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic and trauma care led by Dr. M. Venkatesh (MS Ortho). Explore our orthopaedic specialities, doctors, facilities, and contact details.",
  keywords: [
    "NALVIN HOSPITAL",
    "Nalvin Hospital",
    "Care Compassion Cure",
    "Dr. M. Venkatesh",
    "MS Ortho",
    "Orthopaedic Trauma Surgery",
    "Knee Arthroscopic Surgery",
    "Shoulder Arthroscopic Surgery",
    "Hip Replacement Surgery",
    "Knee Replacement Surgery",
    "Orthopaedic Hospital",
  ],
  authors: [{ name: "NALVIN HOSPITAL" }],
  creator: "NALVIN HOSPITAL",
  publisher: "NALVIN HOSPITAL",
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "color-scheme": "light",
    "supported-color-schemes": "light",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "NALVIN HOSPITAL",
    title: "NALVIN HOSPITAL | CARE • COMPASSION • CURE",
    description:
      "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic and trauma care led by Dr. M. Venkatesh (MS Ortho).",
    images: [
      {
        url: "/images/nalvin-hospital-logo.png",
        width: 1200,
        height: 630,
        alt: "NALVIN HOSPITAL – CARE • COMPASSION • CURE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NALVIN HOSPITAL | CARE • COMPASSION • CURE",
    description:
      "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic and trauma care led by Dr. M. Venkatesh (MS Ortho).",
    images: ["/images/nalvin-hospital-logo.png"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "NALVIN HOSPITAL",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": ["Hospital", "MedicalBusiness", "Organization"],
      "@id": `${siteUrl}/#organization`,
      name: HOSPITAL_INFO.name,
      legalName: HOSPITAL_INFO.legalName,
      url: siteUrl,
      logo: `${siteUrl}/images/nalvin-hospital-logo.png`,
      slogan: HOSPITAL_INFO.tagline,
      description: HOSPITAL_INFO.description,
      medicalSpecialty: ["Orthopedic"],
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialSections = await getAllPublishedSections();

  return (
    <html lang="en" className="light" style={{ colorScheme: "light" }}>
      <head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-screen flex flex-col bg-white text-[#101E3A] font-sans antialiased selection:bg-[#DCECE8] selection:text-[#101E3A]"
        style={{ backgroundColor: "#ffffff", color: "#101E3A" }}
      >
        <CMSProvider initialSections={initialSections}>
          <WebsiteShell>{children}</WebsiteShell>
        </CMSProvider>
      </body>
    </html>
  );
}
