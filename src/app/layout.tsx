import type { Metadata, Viewport } from "next";
import "./globals.css";
import WebsiteShell from "@/components/layout/WebsiteShell";
import { HOSPITAL_INFO } from "@/lib/hospital-info";
import { getAllPublishedSections } from "@/lib/cms";
import { CMSProvider } from "@/components/cms/CMSProvider";
import * as defaults from "@/lib/cms-defaults";
import { FooterSettingsContent, LegalIdentityContent, SEOMetadataContent } from "@/types/cms";

export const revalidate = 60;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

function resolveSafeBaseUrl(raw?: string): string {
  if (!raw || !raw.trim()) return siteUrl;
  try {
    const u = new URL(raw.trim());
    return u.protocol === "https:" || u.protocol === "http:" ? u.origin : siteUrl;
  } catch {
    return siteUrl;
  }
}

function resolveSafeImageUrl(raw?: string): string {
  if (!raw || !raw.trim()) return "/images/nalvin-hospital-logo.png";
  const trimmed = raw.trim();
  if (trimmed.startsWith("/")) return trimmed;
  try {
    const u = new URL(trimmed);
    return u.protocol === "https:" ? trimmed : "/images/nalvin-hospital-logo.png";
  } catch {
    return "/images/nalvin-hospital-logo.png";
  }
}

export const viewport: Viewport = {
  themeColor: "#101E3A",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const sections = await getAllPublishedSections();
  const seo = (sections.seo_metadata as SEOMetadataContent) || defaults.DEFAULT_SEO_METADATA;

  const baseUrl = resolveSafeBaseUrl(seo.canonicalBase);
  const titleDefault = seo.siteTitle || "NALVIN HOSPITAL | CARE • COMPASSION • CURE";
  const titleTemplate = seo.titleTemplate || "%s | NALVIN HOSPITAL";
  const description =
    seo.defaultDescription ||
    "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic and trauma care led by Dr. M. Venkatesh (MS Ortho).";
  const ogImage = resolveSafeImageUrl(seo.ogImageUrl);

  return {
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `${baseUrl}/`,
    },
    title: {
      default: titleDefault,
      template: titleTemplate,
    },
    description,
    keywords:
      Array.isArray(seo.keywords) && seo.keywords.length > 0
        ? seo.keywords
        : defaults.DEFAULT_SEO_METADATA.keywords,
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
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    other: {
      "color-scheme": "light",
      "supported-color-schemes": "light",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: baseUrl,
      siteName: "NALVIN HOSPITAL",
      title: titleDefault,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "NALVIN HOSPITAL – CARE • COMPASSION • CURE",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titleDefault,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
    verification: {
      google:
        seo.googleSiteVerification ||
        process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
        undefined,
    },
  };
}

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
  const footerSettings = initialSections.footer_settings as FooterSettingsContent | undefined;
  const legalIdentity = initialSections.legal_identity as LegalIdentityContent | undefined;
  const brandLogoUrl = resolveSafeImageUrl(footerSettings?.brand?.logoUrl);
  const dynamicJsonLd = {
    ...jsonLd,
    "@graph": jsonLd["@graph"].map((node) =>
      node["@id"] === `${siteUrl}/#organization`
        ? {
            ...node,
            name: legalIdentity?.publicBrandName || node.name,
            legalName:
              legalIdentity?.seoLegalName ||
              legalIdentity?.registeredCompanyName ||
              node.legalName,
            logo: brandLogoUrl.startsWith("/") ? `${siteUrl}${brandLogoUrl}` : brandLogoUrl,
          }
        : node
    ),
  };

  return (
    <html lang="en" className="light" style={{ colorScheme: "light" }}>
      <head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dynamicJsonLd) }}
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
