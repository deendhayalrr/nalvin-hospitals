import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronRight, Stethoscope } from "lucide-react";
import AnimatedSection, {
  ImageReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import { SEOMetadataContent } from "@/types/cms";
import { getPublishedDepartments, getPublishedTreatments } from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const sections = await getAllPublishedSections();
  const seo = (sections.seo_metadata as SEOMetadataContent) || defaults.DEFAULT_SEO_METADATA;
  const title = "Departments | NALVIN HOSPITAL – CARE • COMPASSION • CURE";
  const description =
    seo.servicesDescription ||
    seo.defaultDescription ||
    "Explore orthopaedic departments at NALVIN HOSPITAL: Orthopaedic Trauma Surgery, Arthroscopic Surgery, and Joint Replacement Surgery.";
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/departments` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/departments`,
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

export default async function DepartmentsPage() {
  const [departments, treatments] = await Promise.all([
    getPublishedDepartments(),
    getPublishedTreatments(),
  ]);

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
              <span className="text-[#101E3A] font-semibold">Departments</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <AnimatedSection immediate delay={0.04}>
                <span className="eyebrow">Clinical Departments</span>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101E3A] leading-[1.1] max-w-[16ch] text-balance">
                  Orthopaedic Departments
                </h1>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.14}>
                <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[54ch]">
                  Dedicated orthopaedic divisions at NALVIN HOSPITAL providing structured evaluation
                  and surgical care across trauma, arthroscopy, and joint replacement.
                </p>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.2}>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link href="/treatments" className="btn-primary group">
                    <span>Explore Treatments</span>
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
                      src="/images/hero-clinic.jpg"
                      alt="NALVIN HOSPITAL Orthopaedic Departments"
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

      {/* ALL PUBLISHED DEPARTMENTS – DIRECT EDITORIAL SECTIONS */}
      {departments.length === 0 ? (
        <section className="section bg-[#F8FAFC] border-b border-[#E5E7EB]">
          <div className="container-editorial">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-12 text-center">
              <Stethoscope size={32} className="mx-auto text-[#147D85]" />
              <h2 className="mt-4 text-xl font-bold text-[#101E3A]">
                No Published Departments Yet
              </h2>
              <p className="mt-2 text-sm text-[#475569] max-w-md mx-auto">
                Published orthopaedic departments will appear here once added in the hospital CMS.
              </p>
              <Link href="/contact" className="btn-primary mt-6 inline-flex">
                <span>Contact Hospital</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      ) : (
        departments.map((dept, index) => {
          const deptSlug = dept.slug.toLowerCase();
          const relatedTreatments = treatments.filter((t) => {
            if (t.department_id) {
              return t.department_id === dept.id;
            }
            const tSlug = t.slug.toLowerCase();
            if (deptSlug.includes("trauma")) return tSlug.includes("trauma");
            if (deptSlug.includes("arthroscop")) return tSlug.includes("arthroscop");
            if (deptSlug.includes("replacement")) return tSlug.includes("replacement");
            return false;
          });
          const isReversed = index % 2 === 1;
          const sectionBg = index % 2 === 0 ? "bg-[#F8FAFC]" : "bg-white";
          const cardBg = index % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]";

          return (
            <section
              key={dept.id}
              className={`section ${sectionBg} border-b border-[#E5E7EB]`}
            >
              <div className="container-editorial space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Department Image */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-2" : ""}`}>
                    <ImageReveal>
                      <div className={`group rounded-2xl border border-[#E5E7EB] ${cardBg} p-3 shadow-xs`}>
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F5FAFA]">
                          {dept.image_url ? (
                            <Image
                              src={dept.image_url}
                              alt={dept.image_alt || dept.name}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              sizes="(max-width: 1024px) 100vw, 42vw"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-[#147D85]">
                              <Stethoscope size={36} />
                            </div>
                          )}
                        </div>
                      </div>
                    </ImageReveal>
                  </div>

                  {/* Department Details */}
                  <AnimatedSection className={`lg:col-span-7 space-y-5 ${isReversed ? "lg:order-1" : ""}`}>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      <span className="rounded-md bg-[#F5FAFA] border border-[#E5E7EB] px-2.5 py-1">
                        0{index + 1}
                      </span>
                      {dept.tagline && <span>{dept.tagline}</span>}
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#101E3A] leading-[1.15]">
                      {dept.name}
                    </h2>

                    {dept.description && (
                      <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.8] max-w-[60ch]">
                        {dept.description}
                      </p>
                    )}

                    <div className="pt-1">
                      <Link href="/contact" className="btn-primary group">
                        <span>Send Department Enquiry</span>
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </AnimatedSection>
                </div>

                {/* Related Published Treatments (when actual database relationships exist) */}
                {relatedTreatments.length > 0 && (
                  <div className="pt-4 space-y-4">
                    <AnimatedSection>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
                        Related Treatments in {dept.name}
                      </p>
                    </AnimatedSection>

                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {relatedTreatments.map((t) => (
                        <StaggerItem key={t.id}>
                          <Link
                            href={`/treatments/${t.slug}`}
                            className={`editorial-card group p-6 flex flex-col justify-between h-full ${cardBg} hover:bg-white hover:shadow-md transition-all duration-200`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-3.5">
                                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85] group-hover:bg-[#147D85] group-hover:text-white group-hover:border-[#147D85] transition-colors">
                                  <Stethoscope size={16} />
                                </span>
                                <ArrowUpRight
                                  size={15}
                                  className="text-[#64748B] group-hover:text-[#147D85] transition-colors"
                                />
                              </div>
                              <h3 className="text-lg font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                                {t.title}
                              </h3>
                              {t.summary && (
                                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                                  {t.summary}
                                </p>
                              )}
                            </div>
                            <span className="mt-4 pt-3 border-t border-[#E5E7EB] inline-flex items-center justify-between text-xs font-bold text-[#147D85]">
                              <span>View Treatment</span>
                              <ArrowRight
                                size={13}
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
                              />
                            </span>
                          </Link>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </div>
                )}
              </div>
            </section>
          );
        })
      )}

      {/* CONTACT CTA */}
      <section className="section bg-white">
        <div className="container-editorial">
          <AnimatedSection>
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-2.5">
                <span className="eyebrow">Patient Enquiries</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">
                  Need Guidance on a Specific Department?
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Contact NALVIN HOSPITAL for consultation timings and orthopaedic department enquiries.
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
