import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronRight,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import AnimatedSection, {
  ImageReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import {
  AboutFounderContent,
  AboutHeroContent,
  AboutPhilosophyContent,
  AboutStoryContent,
  SEOMetadataContent,
} from "@/types/cms";
import { getPublishedPrimaryDoctor, getPublishedTreatments } from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const sections = await getAllPublishedSections();
  const seo = (sections.seo_metadata as SEOMetadataContent) || defaults.DEFAULT_SEO_METADATA;
  return {
    title: seo.aboutTitle || "About Hospital | NALVIN HOSPITAL – CARE • COMPASSION • CURE",
    description:
      seo.aboutDescription ||
      "Learn about NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic trauma, arthroscopic, and joint replacement care led by Dr. M. Venkatesh (MS Ortho).",
    alternates: { canonical: `${siteUrl}/about` },
    openGraph: {
      title: seo.aboutTitle || "About NALVIN HOSPITAL",
      description:
        seo.aboutDescription ||
        "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic and trauma care led by Dr. M. Venkatesh (MS Ortho).",
      url: `${siteUrl}/about`,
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

export default async function AboutPage() {
  const [sections, leadDoctor, treatments] = await Promise.all([
    getAllPublishedSections(),
    getPublishedPrimaryDoctor(),
    getPublishedTreatments(),
  ]);

  const aboutHero = (sections.about_hero as AboutHeroContent) || defaults.DEFAULT_ABOUT_HERO;
  const aboutFounder = (sections.about_founder as AboutFounderContent) || defaults.DEFAULT_ABOUT_FOUNDER;
  const aboutStory = (sections.about_story as AboutStoryContent) || defaults.DEFAULT_ABOUT_STORY;
  const philosophy =
    (sections.about_philosophy as AboutPhilosophyContent) || defaults.DEFAULT_ABOUT_PHILOSOPHY;

  const founderPhotoUrl =
    aboutFounder.photoUrl &&
    aboutFounder.photoUrl.trim() !== "" &&
    aboutFounder.photoUrl !== "/images/nalvin-hospital-logo.png"
      ? aboutFounder.photoUrl.trim()
      : null;
  const doctorPhotoUrl = leadDoctor?.image_url || founderPhotoUrl;
  const doctorPhotoAlt =
    leadDoctor?.image_alt ||
    aboutFounder.photoAlt ||
    `${leadDoctor?.name || "Dr. M. Venkatesh"} – ${leadDoctor?.qualification || "MS Ortho"}`;

  const introSummary =
    aboutStory.paragraphs?.[0] ||
    aboutHero.description ||
    "Dedicated orthopaedic and trauma care guided by clinical clarity, ethical practice, and patient comfort.";

  return (
    <div className="bg-white text-[#101E3A]">
      {/* 1. ABOUT NALVIN HOSPITAL – HERO & SHORT INTRODUCTION */}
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
              <span className="text-[#101E3A] font-semibold">About Hospital</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <AnimatedSection immediate delay={0.04}>
                <span className="eyebrow">{aboutHero.eyebrow || "About NALVIN HOSPITAL"}</span>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101E3A] leading-[1.1] max-w-[16ch] text-balance">
                  {aboutHero.heading || "CARE • COMPASSION • CURE"}
                </h1>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.14}>
                <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[52ch]">
                  {aboutHero.description}
                </p>
              </AnimatedSection>

              {introSummary !== aboutHero.description && (
                <AnimatedSection immediate delay={0.18}>
                  <p className="border-l-2 border-[#147D85] pl-4 text-sm text-[#64748B] leading-relaxed max-w-[50ch]">
                    {introSummary}
                  </p>
                </AnimatedSection>
              )}

              {(aboutStory.paragraphs?.slice(1) || [])
                .filter((p) => typeof p === "string" && p.trim().length > 0)
                .map((para, idx) => (
                  <AnimatedSection key={idx} immediate delay={0.2}>
                    <p className="text-sm text-[#475569] leading-relaxed max-w-[52ch]">
                      {para}
                    </p>
                  </AnimatedSection>
                ))}

              <AnimatedSection immediate delay={0.22}>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href="#meet-our-doctor" className="btn-primary group">
                    <span>Meet Our Doctor</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </a>
                  <Link href="/contact" className="btn-outline">
                    <span>Contact Hospital</span>
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal immediate delay={0.1}>
                <div className="group rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3 shadow-xs">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                    <Image
                      src={aboutHero.image || "/images/hospital-building.jpg"}
                      alt={aboutHero.imageAlt || "NALVIN HOSPITAL Infrastructure"}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </div>
                </div>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MEET OUR DOCTOR – COMPLETE DOCTOR PROFILE (MAIN HIGHLIGHT) */}
      {leadDoctor && (
        <section
          id="meet-our-doctor"
          className="section scroll-mt-24 bg-[#F8FAFC] border-b border-[#E5E7EB]"
        >
          <div className="container-editorial">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Left: Large Professional Portrait with Subtle Teal Accent */}
                <div className="lg:col-span-5">
                  <ImageReveal>
                    <div className="relative">
                      <div
                        aria-hidden="true"
                        className="absolute -top-2.5 -left-2.5 h-24 w-24 rounded-tl-2xl border-t-4 border-l-4 border-[#147D85]/70 pointer-events-none"
                      />
                      <div className="group relative rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-3">
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white">
                          {doctorPhotoUrl ? (
                            <Image
                              src={doctorPhotoUrl}
                              alt={doctorPhotoAlt}
                              fill
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              sizes="(max-width: 1024px) 100vw, 38vw"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-[#F5FAFA] p-8 text-center">
                              <div className="relative h-20 w-52">
                                <Image
                                  src="/images/nalvin-hospital-logo.png"
                                  alt="NALVIN HOSPITAL"
                                  fill
                                  className="object-contain"
                                  sizes="208px"
                                />
                              </div>
                              <p className="mt-6 text-base font-bold text-[#101E3A]">
                                {leadDoctor.name}
                              </p>
                              <p className="mt-1 text-xs font-semibold text-[#147D85]">
                                {leadDoctor.qualification}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </ImageReveal>
                </div>

                {/* Right: Consultant Name, Qualification, Biography, Specialities & Contact CTA */}
                <div className="lg:col-span-7 space-y-6">
                  <AnimatedSection delay={0.04}>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      <span className="h-1.5 w-6 rounded-full bg-[#42B89A]" />
                      <span>Meet Our Doctor</span>
                    </div>
                  </AnimatedSection>

                  <AnimatedSection delay={0.08} className="space-y-3">
                    <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#101E3A] leading-[1.12]">
                      {leadDoctor.name}
                    </h2>
                    <div className="inline-flex items-center gap-2 rounded-md bg-[#F5FAFA] border border-[#147D85]/25 px-3.5 py-1.5 text-sm font-bold text-[#147D85]">
                      <Award size={15} />
                      <span>{leadDoctor.qualification}</span>
                    </div>
                  </AnimatedSection>

                  {leadDoctor.bio && (
                    <AnimatedSection delay={0.14}>
                      <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.85] max-w-[58ch]">
                        {leadDoctor.bio}
                      </p>
                    </AnimatedSection>
                  )}

                  {leadDoctor.specialities.length > 0 && (
                    <AnimatedSection delay={0.18} className="space-y-2.5 pt-1">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                        Confirmed Specialities
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {leadDoctor.specialities.map((spec) => (
                          <span
                            key={spec}
                            className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#101E3A]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </AnimatedSection>
                  )}

                  <AnimatedSection delay={0.22}>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link href="/contact" className="btn-primary group">
                        <span>Book Consultation / Enquire</span>
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
                      <Link
                        href="/treatments"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#147D85] hover:text-[#101E3A] transition-colors"
                      >
                        <span>Explore Orthopaedic Treatments</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </AnimatedSection>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. OUR MEDICAL FOCUS – COMPACT SPECIALITY SHOWCASE */}
      <section className="section bg-white border-b border-[#E5E7EB]">
        <div className="container-editorial">
          <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="eyebrow">
                {philosophy.specialtiesEyebrow || "Our Medical Focus"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101E3A]">
                {philosophy.specialtiesHeading || "Orthopaedic Specialities"}
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                {philosophy.specialtiesDescription ||
                  "Focused surgical and clinical care across five confirmed orthopaedic procedures."}
              </p>
            </div>
            <Link
              href="/treatments"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#147D85] hover:text-[#101E3A] transition-colors shrink-0"
            >
              <span>All Treatments</span>
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {treatments.slice(0, 5).map((t) => (
              <StaggerItem key={t.id}>
                <Link
                  href={`/treatments/${t.slug}`}
                  className="group flex flex-col justify-between h-full rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 hover:bg-white hover:border-[#147D85] hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-[#E5E7EB] text-[#147D85] group-hover:bg-[#147D85] group-hover:text-white group-hover:border-[#147D85] transition-colors">
                      <Stethoscope size={16} />
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#64748B] group-hover:text-[#147D85] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                  <h3 className="text-[15px] font-bold text-[#101E3A] leading-snug group-hover:text-[#147D85] transition-colors">
                    {t.title}
                  </h3>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. CLINICAL FOCUS – EDITORIAL NUMBERED PRESENTATION */}
      <section className="section bg-[#F5FAFA] border-b border-[#E5E7EB]">
        <div className="container-editorial">
          <AnimatedSection className="max-w-2xl mb-10 space-y-2">
            <span className="eyebrow">Clinical Focus</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101E3A]">
              {philosophy.heading || "Patient-Centred Orthopaedic Care"}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">{philosophy.description}</p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB] border-y border-[#E5E7EB] bg-white rounded-2xl overflow-hidden">
            {philosophy.points.slice(0, 3).map((pt, idx) => {
              const Icon =
                pt.icon === "HeartHandshake"
                  ? HeartHandshake
                  : pt.icon === "ShieldCheck"
                    ? ShieldCheck
                    : Stethoscope;
              return (
                <StaggerItem key={pt.id}>
                  <div className="p-6 sm:p-8 space-y-3 h-full">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-[0.16em] text-[#147D85]">
                        0{idx + 1}
                      </span>
                      <Icon size={16} className="text-[#42B89A]" />
                    </div>
                    <h3 className="text-base font-bold text-[#101E3A]">{pt.title}</h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{pt.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. CONTACT / ENQUIRY CTA */}
      <section className="section bg-white">
        <div className="container-editorial">
          <AnimatedSection>
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <span className="eyebrow">Contact NALVIN HOSPITAL</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">
                  Have a Question for Our Orthopaedic Team?
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Reach out through our online enquiry form for hospital and appointment information.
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
