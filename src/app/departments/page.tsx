import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronRight,
  Stethoscope,
} from "lucide-react";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import {
  AboutScrollProgress,
  ParallaxAccent,
  PerspectiveImageFrame,
} from "@/components/AboutMotion";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import { SEOMetadataContent } from "@/types/cms";
import {
  getPublishedDepartments,
  getPublishedTreatments,
  resolvePlacementImage,
} from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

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
    <div className="bg-white text-[#102344]">
      <AboutScrollProgress />

      {/* SECTION 01 — EDITORIAL DEPARTMENTS HERO */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-10 sm:py-14 lg:py-16">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#087F83] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#102344] font-semibold">Departments</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <AnimatedSection immediate delay={0.04}>
                <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  Clinical Divisions • NALVIN HOSPITAL
                </span>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-[2.125rem] sm:text-[2.85rem] lg:text-[3.35rem] font-bold tracking-tight text-[#102344] leading-[1.08] max-w-[16ch] text-balance">
                  Orthopaedic Departments
                </h1>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.14}>
                <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.7] max-w-[54ch]">
                  Dedicated orthopaedic divisions at NALVIN HOSPITAL providing structured
                  evaluation and surgical care across trauma, minimally invasive arthroscopy, and
                  hip and knee joint replacement.
                </p>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.2}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                  <Link
                    href="/treatments"
                    className="btn-primary group justify-center min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Explore Treatments</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-outline justify-center min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Contact Hospital</span>
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Layered Interactive Department Directory Card */}
            <div className="lg:col-span-5">
              <PerspectiveImageFrame immediate delay={0.12} maxTilt={2.8}>
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9FA] p-5 sm:p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                        Confirmed Divisions
                      </p>
                      <p className="mt-0.5 text-base font-bold text-[#102344]">
                        Department Directory
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#087F83]/10 text-[#087F83]">
                      <Building2 size={18} />
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {departments.map((dept, i) => (
                      <a
                        key={dept.id}
                        href={`#dept-${dept.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 hover:border-[#087F83] hover:-translate-y-0.5 hover:shadow-xs transition-all duration-200"
                      >
                        <div className="min-w-0">
                          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#087F83]">
                            0{i + 1} • {dept.tagline || "Orthopaedics"}
                          </span>
                          <p className="text-sm font-bold text-[#102344] group-hover:text-[#087F83] transition-colors truncate">
                            {dept.name}
                          </p>
                        </div>
                        <ArrowRight
                          size={15}
                          className="text-[#64748B] shrink-0 transition-transform duration-200 group-hover:text-[#087F83] group-hover:translate-x-0.5"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </PerspectiveImageFrame>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — THREE DISTINCT EDITORIAL DEPARTMENT PRESENTATIONS */}
      {departments.length === 0 ? (
        <section className="py-14 bg-[#F7F9FA] border-b border-[#E2E8F0]">
          <div className="container-editorial">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center">
              <Stethoscope size={32} className="mx-auto text-[#087F83]" />
              <h2 className="mt-4 text-xl font-bold text-[#102344]">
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

          const isEven = index % 2 === 0;
          const sectionBg = isEven ? "bg-[#F7F9FA]" : "bg-white";
          const cardBg = isEven ? "bg-white" : "bg-[#F7F9FA]";
          const deptImage = resolvePlacementImage("departments-page", dept.slug, dept.image_url);

          return (
            <section
              key={dept.id}
              id={`dept-${dept.slug}`}
              className={`scroll-mt-24 ${sectionBg} border-b border-[#E2E8F0]`}
            >
              <div className="container-editorial py-12 sm:py-16 lg:py-20 space-y-8 sm:space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  {/* Department Image with 3D Perspective & Parallax */}
                  <div className={`lg:col-span-6 ${!isEven ? "lg:order-2" : ""}`}>
                    <ParallaxAccent offset={8}>
                      <PerspectiveImageFrame delay={0.08} maxTilt={2.8}>
                        <div
                          className={`group rounded-2xl border border-[#E2E8F0] ${cardBg} p-2.5 sm:p-3 shadow-xs`}
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                            {deptImage ? (
                              <Image
                                src={deptImage}
                                alt={dept.image_alt || dept.name}
                                fill
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                sizes="(max-width: 1024px) 100vw, 48vw"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-[#087F83]">
                                <Stethoscope size={36} />
                              </div>
                            )}
                          </div>
                        </div>
                      </PerspectiveImageFrame>
                    </ParallaxAccent>
                  </div>

                  {/* Department Details */}
                  <AnimatedSection className={`lg:col-span-6 space-y-4 sm:space-y-5 ${!isEven ? "lg:order-1" : ""}`}>
                    <div className="inline-flex items-center gap-2.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                      <span className="rounded-md bg-white border border-[#E2E8F0] px-2.5 py-1 text-[#102344]">
                        0{index + 1}
                      </span>
                      {dept.tagline && <span>{dept.tagline}</span>}
                    </div>

                    <h2 className="text-[1.75rem] sm:text-[2.125rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
                      {dept.name}
                    </h2>

                    {dept.description && (
                      <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[56ch]">
                        {dept.description}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                      <Link
                        href="/contact"
                        className="btn-primary group justify-center min-h-[44px] w-full sm:w-auto"
                      >
                        <span>Send Department Enquiry</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
                      {relatedTreatments[0] && (
                        <Link
                          href={`/treatments/${relatedTreatments[0].slug}`}
                          className="btn-outline justify-center min-h-[44px] w-full sm:w-auto"
                        >
                          <span>View Procedures</span>
                        </Link>
                      )}
                    </div>
                  </AnimatedSection>
                </div>

                {/* Associated Treatments (distinct presentation per section) */}
                {relatedTreatments.length > 0 && (
                  <div className="pt-2 space-y-4">
                    <AnimatedSection>
                      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                        Associated Treatments in {dept.name}
                      </p>
                    </AnimatedSection>

                    <StaggerContainer
                      className={`grid grid-cols-1 gap-4 ${
                        relatedTreatments.length === 1
                          ? "md:grid-cols-1 max-w-2xl"
                          : "md:grid-cols-2"
                      }`}
                    >
                      {relatedTreatments.map((t) => (
                        <StaggerItem key={t.id}>
                          <Link
                            href={`/treatments/${t.slug}`}
                            className={`group rounded-xl border border-[#E2E8F0] ${cardBg} p-5 sm:p-6 flex flex-col justify-between h-full hover:bg-white hover:border-[#087F83] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-3">
                                <h3 className="text-lg font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                                  {t.title}
                                </h3>
                                <ArrowUpRight
                                  size={16}
                                  className="text-[#64748B] shrink-0 mt-1 transition-transform duration-200 group-hover:text-[#087F83] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                              </div>
                              {t.summary && (
                                <p className="text-sm text-[#475569] leading-[1.65]">
                                  {t.summary}
                                </p>
                              )}
                            </div>

                            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-bold text-[#087F83]">
                              <span>View Treatment</span>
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
                )}
              </div>
            </section>
          );
        })
      )}

      {/* SECTION 03 — PATIENT ENQUIRY SECTION */}
      <section className="bg-white">
        <div className="container-editorial py-12 sm:py-16">
          <AnimatedSection>
            <div className="rounded-2xl bg-[#102344] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#42B89A]">
                  Patient Enquiries
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold !text-white">
                  Need Guidance on a Specific Department?
                </h2>
                <p className="text-sm sm:text-base text-white/85 leading-[1.7]">
                  Contact NALVIN HOSPITAL for general department information and consultation
                  guidance from our clinical team.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#087F83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06696C] transition-colors min-h-[44px] w-full sm:w-auto group"
                >
                  <span>Contact Us</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/treatments"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors min-h-[44px] w-full sm:w-auto"
                >
                  <span>Explore Treatments</span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
