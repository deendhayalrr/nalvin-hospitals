import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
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
  getPublishedPrimaryDoctor,
  getPublishedTreatments,
  resolvePlacementImage,
} from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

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
  const [treatments, departments, leadDoctor] = await Promise.all([
    getPublishedTreatments(),
    getPublishedDepartments(),
    getPublishedPrimaryDoctor(),
  ]);

  const deptNameById = new Map(departments.map((d) => [d.id, d.name]));

  const getDepartmentLabel = (departmentId: string | null | undefined, slug: string) => {
    if (departmentId && deptNameById.has(departmentId)) {
      return deptNameById.get(departmentId)!;
    }
    const lower = slug.toLowerCase();
    if (lower.includes("trauma")) return "Orthopaedic Trauma Surgery";
    if (lower.includes("arthroscop")) return "Arthroscopic Surgery";
    if (lower.includes("replacement")) return "Joint Replacement Surgery";
    return "Orthopaedic Speciality";
  };

  const featuredPrimary = treatments[0];
  const mediumPair = treatments.slice(1, 3);
  const supportingPair = treatments.slice(3, 5);
  const extraTreatments = treatments.slice(5);

  const categoryMap = [
    {
      label: "Trauma and fracture care",
      slug: "orthopaedic-trauma-surgery",
      department: "Orthopaedic Trauma Surgery",
    },
    {
      label: "Knee arthroscopy",
      slug: "knee-arthroscopic-surgery",
      department: "Arthroscopic Surgery",
    },
    {
      label: "Shoulder arthroscopy",
      slug: "shoulder-arthroscopic-surgery",
      department: "Arthroscopic Surgery",
    },
    {
      label: "Hip replacement",
      slug: "hip-replacement-surgery",
      department: "Joint Replacement Surgery",
    },
    {
      label: "Knee replacement",
      slug: "knee-replacement-surgery",
      department: "Joint Replacement Surgery",
    },
  ];

  const careJourneySteps = [
    {
      num: "01",
      title: "Initial clinical assessment",
      desc: "Reviewing symptoms, joint mobility, and medical history in a calm consultation setting.",
    },
    {
      num: "02",
      title: "Evaluation and diagnosis",
      desc: "Careful orthopaedic examination and diagnostic review to clarify the condition.",
    },
    {
      num: "03",
      title: "Discussion of treatment options",
      desc: "Clear explanation of conservative care and surgical options tailored to clinical findings.",
    },
    {
      num: "04",
      title: "Surgical care where clinically indicated",
      desc: "Focused trauma, arthroscopic, or joint replacement surgery with structured safety standards.",
    },
    {
      num: "05",
      title: "Follow-up and recovery guidance",
      desc: "Scheduled post-operative follow-up and clear guidance to support safe daily movement.",
    },
  ];

  return (
    <div className="bg-white text-[#102344]">
      <AboutScrollProgress />

      {/* SECTION A — COMPACT EDITORIAL INTRODUCTION */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-8 sm:py-10 lg:py-12">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#087F83] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#102344] font-semibold">Treatments</span>
            </nav>
          </AnimatedSection>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <AnimatedSection immediate delay={0.04}>
                <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  Confirmed Orthopaedic Procedures
                </span>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-[2.125rem] sm:text-[2.75rem] lg:text-[3.25rem] font-bold tracking-tight text-[#102344] leading-[1.08] text-balance">
                  Treatments &amp; Surgical Specialities
                </h1>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.14}>
                <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.7] max-w-[60ch]">
                  Explore Nalvin Hospital&apos;s published orthopaedic procedures across trauma
                  stabilisation, minimally invasive arthroscopy, and joint replacement surgery.
                </p>
              </AnimatedSection>
            </div>

            <AnimatedSection immediate delay={0.18} className="shrink-0">
              <Link
                href="/departments"
                className="btn-outline group justify-center min-h-[44px] w-full sm:w-auto"
              >
                <span>View Departments</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* SECTION B — FEATURED TREATMENTS (1 LARGE + 2 MEDIUM + 2 SUPPORTING) */}
      <section className="bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial py-10 sm:py-14 lg:py-16 space-y-6">
          {treatments.length === 0 ? (
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center">
              <Stethoscope size={32} className="mx-auto text-[#087F83]" />
              <h2 className="mt-4 text-xl font-bold text-[#102344]">
                No Published Treatments Yet
              </h2>
              <p className="mt-2 text-sm text-[#475569] max-w-md mx-auto">
                Published orthopaedic treatments will appear here once added in the hospital CMS.
              </p>
            </div>
          ) : (
            <>
              {/* 1. Primary Featured Large Treatment */}
              {featuredPrimary && (
                <Link
                  href={`/treatments/${featuredPrimary.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#087F83] hover:shadow-md transition-all duration-200 grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] bg-[#F7F9FA] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
                    <Image
                      src={resolvePlacementImage(
                        "treatments-listing",
                        featuredPrimary.slug,
                        featuredPrimary.image_url
                      )}
                      alt={featuredPrimary.image_alt || featuredPrimary.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </div>
                  <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-center gap-4">
                    <div className="space-y-2.5">
                      <span className="inline-block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                        {getDepartmentLabel(
                          featuredPrimary.department_id,
                          featuredPrimary.slug
                        )}
                      </span>
                      <h2 className="text-[1.55rem] sm:text-[1.95rem] font-bold text-[#102344] leading-[1.15] group-hover:text-[#087F83] transition-colors">
                        {featuredPrimary.title}
                      </h2>
                      {(featuredPrimary.summary || featuredPrimary.description) && (
                        <p className="text-sm sm:text-base text-[#475569] leading-[1.7]">
                          {featuredPrimary.summary || featuredPrimary.description}
                        </p>
                      )}
                    </div>

                    {featuredPrimary.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {featuredPrimary.highlights.map((h) => (
                          <span
                            key={h}
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F7F9FA] px-2.5 py-1 text-xs font-semibold text-[#102344]"
                          >
                            <CheckCircle2 size={13} className="text-[#42B89A] shrink-0" />
                            <span>{h}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#087F83]">
                      <span>View Treatment</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>
                </Link>
              )}

              {/* 2. Two Medium Treatment Panels */}
              {mediumPair.length > 0 && (
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {mediumPair.map((t) => (
                    <StaggerItem key={t.id}>
                      <Link
                        href={`/treatments/${t.slug}`}
                        className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#087F83] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col h-full"
                      >
                        <div className="relative aspect-[16/9] w-full bg-[#F7F9FA] overflow-hidden border-b border-[#E2E8F0]">
                          <Image
                            src={resolvePlacementImage("treatments-listing", t.slug, t.image_url)}
                            alt={t.image_alt || t.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            sizes="(max-width: 768px) 100vw, 48vw"
                          />
                        </div>
                        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-2">
                            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                              {getDepartmentLabel(t.department_id, t.slug)}
                            </span>
                            <h3 className="text-[1.25rem] sm:text-[1.4rem] font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                              {t.title}
                            </h3>
                            {t.summary && (
                              <p className="text-sm text-[#475569] leading-[1.65]">{t.summary}</p>
                            )}
                          </div>
                          <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-bold text-[#087F83]">
                            <span>View Treatment</span>
                            <ArrowRight
                              size={14}
                              className="transition-transform duration-200 group-hover:translate-x-0.5"
                            />
                          </div>
                        </div>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}

              {/* 3. Two Supporting Treatment Panels */}
              {supportingPair.length > 0 && (
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {supportingPair.map((t) => (
                    <StaggerItem key={t.id}>
                      <Link
                        href={`/treatments/${t.slug}`}
                        className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#087F83] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 grid grid-cols-1 sm:grid-cols-12 h-full"
                      >
                        <div className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:h-full bg-[#F7F9FA] overflow-hidden border-b sm:border-b-0 sm:border-r border-[#E2E8F0]">
                          <Image
                            src={resolvePlacementImage("treatments-listing", t.slug, t.image_url)}
                            alt={t.image_alt || t.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            sizes="(max-width: 640px) 100vw, 22vw"
                          />
                        </div>
                        <div className="sm:col-span-7 p-5 flex flex-col justify-center gap-3">
                          <div className="space-y-1.5">
                            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                              {getDepartmentLabel(t.department_id, t.slug)}
                            </span>
                            <h3 className="text-[1.2rem] font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                              {t.title}
                            </h3>
                            {t.summary && (
                              <p className="text-sm text-[#475569] leading-[1.6]">{t.summary}</p>
                            )}
                          </div>
                          <div className="pt-2.5 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-xs font-bold text-[#087F83]">
                            <span>View Treatment</span>
                            <ArrowRight
                              size={14}
                              className="transition-transform duration-200 group-hover:translate-x-0.5"
                            />
                          </div>
                        </div>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}

              {/* Any Additional Published Treatments from CMS */}
              {extraTreatments.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {extraTreatments.map((t) => (
                    <Link
                      key={t.id}
                      href={`/treatments/${t.slug}`}
                      className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-white hover:border-[#087F83] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                    >
                      <div className="relative aspect-[16/10] w-full bg-[#F7F9FA] overflow-hidden border-b border-[#E2E8F0]">
                        <Image
                          src={resolvePlacementImage("treatments-listing", t.slug, t.image_url)}
                          alt={t.image_alt || t.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <h3 className="text-lg font-bold text-[#102344] group-hover:text-[#087F83]">
                          {t.title}
                        </h3>
                        {t.summary && <p className="text-sm text-[#475569]">{t.summary}</p>}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* SECTION C — TREATMENT CATEGORIES */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-10 sm:py-14 lg:py-16 space-y-6">
          <AnimatedSection className="max-w-2xl space-y-2">
            <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
              Clinical Directory
            </span>
            <h2 className="text-[1.6875rem] sm:text-[2rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
              Treatment Categories
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Direct navigation across our five confirmed orthopaedic care categories and their
              clinical departments.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {categoryMap.map((cat, idx) => (
              <StaggerItem key={cat.slug}>
                <Link
                  href={`/treatments/${cat.slug}`}
                  className="group flex flex-col justify-between h-full rounded-xl border border-[#E2E8F0] bg-[#F7F9FA] p-4 sm:p-5 hover:bg-white hover:border-[#087F83] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[#087F83]">
                        0{idx + 1}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="text-[#64748B] group-hover:text-[#087F83] transition-colors"
                      />
                    </div>
                    <h3 className="text-base font-bold text-[#102344] capitalize group-hover:text-[#087F83] transition-colors">
                      {cat.label}
                    </h3>
                  </div>
                  <p className="mt-3 pt-2.5 border-t border-[#E2E8F0] text-[11px] font-semibold text-[#64748B]">
                    {cat.department}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION D — UNDERSTANDING OUR TREATMENTS (TIMELINE) */}
      <section className="bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial py-10 sm:py-14 lg:py-16 space-y-8">
          <AnimatedSection className="max-w-2xl space-y-2">
            <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
              Patient Pathway
            </span>
            <h2 className="text-[1.6875rem] sm:text-[2rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
              Understanding Our Treatments
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Every orthopaedic procedure at Nalvin Hospital follows a clear, step-by-step
              clinical pathway.
            </p>
          </AnimatedSection>

          <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-4 pl-5 lg:pl-0 border-l-2 lg:border-l-0 border-[#087F83]/30">
            {careJourneySteps.map((step) => (
              <div
                key={step.num}
                className="relative rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-2"
              >
                <span
                  aria-hidden="true"
                  className="lg:hidden absolute -left-[27px] top-6 h-3 w-3 rounded-full bg-[#087F83] ring-4 ring-[#F7F9FA]"
                />
                <span className="inline-block text-[11px] font-bold tracking-[0.14em] text-[#087F83]">
                  STEP {step.num}
                </span>
                <h3 className="text-base font-bold text-[#102344] leading-snug capitalize">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-[1.65]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E — DOCTOR & CLINICAL LEADERSHIP */}
      {leadDoctor && (
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="container-editorial py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-4">
                <ParallaxAccent offset={6}>
                  <PerspectiveImageFrame delay={0.08} maxTilt={2.5}>
                    <div className="mx-auto max-w-[260px] sm:max-w-[300px] lg:max-w-none overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F9FA] shadow-xs">
                      <div
                        className={`relative w-full overflow-hidden ${
                          leadDoctor.image_url
                            ? "aspect-[4/4] lg:aspect-[4/5]"
                            : "py-10 px-6 lg:py-0 lg:px-0 lg:aspect-[4/5]"
                        }`}
                      >
                        {leadDoctor.image_url ? (
                          <Image
                            src={leadDoctor.image_url}
                            alt={leadDoctor.image_alt || leadDoctor.name}
                            fill
                            className="object-cover object-top"
                            sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 32vw"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F7F9FA] text-center lg:p-6">
                            <Stethoscope size={24} className="text-[#087F83]" />
                            <p className="mt-3 text-base font-bold text-[#102344]">
                              {leadDoctor.name}
                            </p>
                            <p className="text-xs font-semibold text-[#087F83]">
                              {leadDoctor.qualification}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </PerspectiveImageFrame>
                </ParallaxAccent>
              </div>

              <AnimatedSection className="lg:col-span-8 space-y-4">
                <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  Clinical Leadership
                </span>
                <div className="space-y-2">
                  <h2 className="text-[1.6875rem] sm:text-[2rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344]">
                    {leadDoctor.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F7F9FA] border border-[#087F83]/25 px-3 py-1 text-xs sm:text-sm font-bold text-[#087F83]">
                      <Award size={14} />
                      <span>{leadDoctor.qualification}</span>
                    </span>
                    <span className="text-sm font-semibold text-[#102344]">
                      Founder &amp; Orthopaedic Specialist
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#475569] leading-[1.7] max-w-[60ch]">
                  All orthopaedic procedures at Nalvin Hospital are led by {leadDoctor.name} (
                  {leadDoctor.qualification}), covering trauma fixation, knee and shoulder
                  arthroscopy, and hip and knee replacement surgery.
                </p>

                {leadDoctor.specialities.length > 0 && (
                  <div className="grid grid-cols-1 min-[390px]:grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                    {leadDoctor.specialities.map((spec) => (
                      <div
                        key={spec}
                        className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7F9FA] px-3 py-2 text-xs font-semibold text-[#102344]"
                      >
                        <CheckCircle2 size={14} className="text-[#42B89A] shrink-0" />
                        <span className="leading-snug">{spec}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-1">
                  <Link
                    href="/about#meet-our-doctor"
                    className="btn-primary group justify-center min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Meet Our Doctor</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      )}

      {/* SECTION F — PATIENT ENQUIRY CTA */}
      <section className="bg-white">
        <div className="container-editorial py-10 sm:py-14">
          <AnimatedSection>
            <div className="rounded-2xl bg-[#102344] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#42B89A]">
                  Patient Enquiries
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold !text-white">
                  Have Questions About Our Treatments?
                </h2>
                <p className="text-sm sm:text-base text-white/85 leading-[1.7]">
                  Contact Nalvin Hospital for general consultation information or explore our
                  clinical departments.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#087F83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06696C] transition-colors min-h-[44px] w-full sm:w-auto group"
                >
                  <span>Contact Hospital</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/departments"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors min-h-[44px] w-full sm:w-auto"
                >
                  <span>View Departments</span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
