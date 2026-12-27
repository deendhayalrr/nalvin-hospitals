import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight, Stethoscope } from "lucide-react";
import AnimatedSection, {
  ImageReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import { SEOMetadataContent } from "@/types/cms";
import { getPublishedTreatments } from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const sections = await getAllPublishedSections();
  const seo = (sections.seo_metadata as SEOMetadataContent) || defaults.DEFAULT_SEO_METADATA;
  const title = "Treatments | NALVIN HOSPITAL – CARE • COMPASSION • CURE";
  const description =
    seo.servicesDescription ||
    seo.defaultDescription ||
    "Orthopaedic treatments at NALVIN HOSPITAL: Orthopaedic Trauma Surgery, Knee Arthroscopic Surgery, Shoulder Arthroscopic Surgery, Hip Replacement Surgery, and Knee Replacement Surgery.";
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/treatments` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/treatments`,
      images: [
        {
          url: "/images/nalvin-hospital-logo.png",
          width: 1200,
          height: 630,
          alt: "NALVIN HOSPITAL",
        },
      ],
    },
  };
}

export default async function TreatmentsPage() {
  const treatments = await getPublishedTreatments();

  return (
    <div className="bg-white text-[#101E3A]">
      {/* HERO */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="container-editorial py-12 lg:py-16">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#147D85] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#101E3A] font-semibold">Treatments</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <AnimatedSection immediate delay={0.04}>
                <span className="eyebrow">Orthopaedic Care</span>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101E3A] leading-[1.1] max-w-[16ch] text-balance">
                  Treatments &amp; Specialities
                </h1>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.14}>
                <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[54ch]">
                  Explore our published orthopaedic procedures and clinical care led by Dr. M.
                  Venkatesh (MS Ortho).
                </p>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.2}>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link href="/departments" className="btn-primary group">
                    <span>View Departments</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link href="/contact" className="btn-outline">
                    <span>Contact Hospital</span>
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-5">
              <ImageReveal immediate delay={0.1}>
                <div className="group rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3 shadow-xs">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                    <Image
                      src="/images/doctor-consultation.jpg"
                      alt="NALVIN HOSPITAL Orthopaedic Treatments"
                      fill
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                  </div>
                </div>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENTS GRID */}
      <section className="section bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="container-editorial">
          <AnimatedSection className="max-w-2xl mb-10 space-y-2">
            <span className="eyebrow">Confirmed Procedures</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101E3A]">
              Published Orthopaedic Treatments
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Select any treatment to review its clinical overview, care highlights, and enquiry
              details.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.map((t) => (
              <StaggerItem key={t.id}>
                <Link
                  href={`/treatments/${t.slug}`}
                  className="editorial-card group overflow-hidden flex flex-col justify-between h-full bg-white hover:shadow-md transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-[#F5FAFA] overflow-hidden border-b border-[#E5E7EB]">
                      {t.image_url ? (
                        <Image
                          src={t.image_url}
                          alt={t.image_alt || t.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-[#147D85]">
                          <Stethoscope size={32} />
                        </div>
                      )}
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-xl font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                        {t.title}
                      </h3>
                      {t.summary && (
                        <p className="text-sm text-[#475569] leading-relaxed">{t.summary}</p>
                      )}
                      {t.highlights.length > 0 && (
                        <div className="space-y-1.5 pt-2">
                          {t.highlights.map((h) => (
                            <div
                              key={h}
                              className="flex items-center gap-2 text-xs font-semibold text-[#101E3A]"
                            >
                              <CheckCircle2 size={13} className="text-[#42B89A] shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="px-6 py-4 border-t border-[#E5E7EB] bg-[#F8FAFC] flex items-center justify-between text-xs font-bold text-[#147D85] group-hover:bg-[#F5FAFA] transition-colors">
                    <span>View Details</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="section bg-white">
        <div className="container-editorial">
          <AnimatedSection>
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-2.5">
                <span className="eyebrow">Patient Enquiries</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">
                  Have Questions About an Orthopaedic Procedure?
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Send an enquiry to NALVIN HOSPITAL for consultation and treatment information.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0 group">
                <span>Contact Us</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
