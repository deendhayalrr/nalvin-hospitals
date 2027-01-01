import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Camera,
  ChevronRight,
  Stethoscope,
} from "lucide-react";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import {
  AboutScrollProgress,
  InteractiveClinicalApproach,
  ParallaxAccent,
  PerspectiveImageFrame,
} from "@/components/AboutMotion";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import {
  AboutCoreValuesContent,
  AboutFounderContent,
  AboutHeroContent,
  AboutStoryContent,
  SEOMetadataContent,
  VisionMissionContent,
} from "@/types/cms";
import { getPublishedPrimaryDoctor, getPublishedTreatments } from "@/lib/nalvin-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { GalleryImage } from "@/types/gallery";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const sections = await getAllPublishedSections();
  const seo = (sections.seo_metadata as SEOMetadataContent) || defaults.DEFAULT_SEO_METADATA;
  return {
    title: seo.aboutTitle || "About Hospital | NALVIN HOSPITAL – CARE • COMPASSION • CURE",
    description:
      seo.aboutDescription ||
      "Learn about NALVIN HOSPITAL, our orthopaedic clinical approach, medical leadership under Dr. M. Venkatesh (MS Ortho), and patient care standards.",
    alternates: { canonical: `${siteUrl}/about` },
    openGraph: {
      title: seo.aboutTitle || "About NALVIN HOSPITAL",
      description:
        seo.aboutDescription ||
        "Learn about NALVIN HOSPITAL, our orthopaedic clinical approach, and medical leadership under Dr. M. Venkatesh (MS Ortho).",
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

const RESERVED_PUBLIC_IMAGES = new Set([
  "/images/hero-clinic.jpg",
  "/images/hospital-building.jpg",
  "/images/infrastructure-reception.jpg",
  "/images/infrastructure-sterilization.jpg",
  "/images/doctor-consultation.jpg",
  "/images/about/about-hero-or.jpg",
  "/images/nalvin-hospital-logo.png",
]);

export default async function AboutPage() {
  const [sections, leadDoctor, treatments] = await Promise.all([
    getAllPublishedSections(),
    getPublishedPrimaryDoctor(),
    getPublishedTreatments(),
  ]);

  const aboutHero = (sections.about_hero as AboutHeroContent) || defaults.DEFAULT_ABOUT_HERO;
  const aboutFounder =
    (sections.about_founder as AboutFounderContent) || defaults.DEFAULT_ABOUT_FOUNDER;
  const aboutStory = (sections.about_story as AboutStoryContent) || defaults.DEFAULT_ABOUT_STORY;
  const visionMission =
    (sections.about_vision_mission as VisionMissionContent) || defaults.DEFAULT_VISION_MISSION;
  const aboutValues =
    (sections.about_values as AboutCoreValuesContent) || defaults.DEFAULT_ABOUT_VALUES;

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

  // Unique About Hero photograph (never duplicated on Homepage)
  const introImageSrc =
    aboutHero.image &&
      aboutHero.image.startsWith("https://")
      ? aboutHero.image
      : "/images/about/about-hero-or.jpg";

  // Unique Hospital Story photograph (verified hospital building/interior, not on Homepage)
  const storyImageSrc =
    aboutStory.image &&
      aboutStory.image.trim() !== "" &&
      aboutStory.image !== introImageSrc
      ? aboutStory.image
      : "/images/hospital-building.jpg";

  const introHeading =
    aboutHero.heading &&
      aboutHero.heading.trim() !== "" &&
      aboutHero.heading !== "CARE • COMPASSION • CURE" &&
      aboutHero.heading !== "A Dedicated Orthopaedic Centre"
      ? aboutHero.heading
      : "Understanding Nalvin Hospital";

  const storyHeading =
    aboutStory.sectionTitle &&
      aboutStory.sectionTitle.trim() !== "" &&
      !aboutStory.sectionTitle.toLowerCase().includes("rooted in care")
      ? aboutStory.sectionTitle
      : "Our Hospital Story";

  const storyParagraphs = (aboutStory.paragraphs || []).filter(
    (p): p is string => typeof p === "string" && p.trim().length > 0
  );

  // Fetch genuine published gallery images that are NOT already used elsewhere on About or Home
  let uniqueEnvironmentImages: GalleryImage[] = [];
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data } = await supabase
          .from("gallery_images")
          .select("*")
          .eq("is_published", true)
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: false })
          .limit(8);
        if (data) {
          uniqueEnvironmentImages = (data as GalleryImage[])
            .filter(
              (img) =>
                img.public_url &&
                !RESERVED_PUBLIC_IMAGES.has(img.public_url) &&
                img.public_url !== introImageSrc &&
                img.public_url !== storyImageSrc &&
                img.public_url !== doctorPhotoUrl
            )
            .slice(0, 4);
        }
      }
    } catch {
      // Fallback to editorial environment summary
    }
  }

  const clinicalApproachSteps = [
    {
      num: "01",
      title: "Clinical Assessment",
      desc: "Every consultation begins with a careful evaluation of symptoms, mobility limitations, and medical history so the underlying orthopaedic condition is clearly understood before any treatment decision is made.",
    },
    {
      num: "02",
      title: "Treatment Planning",
      desc: "Based on clinical findings, appropriate non-surgical or surgical options are reviewed openly with the patient, ensuring each care pathway aligns with individual clinical needs.",
    },
    {
      num: "03",
      title: "Surgical Care",
      desc: "When surgery is indicated, Nalvin Hospital provides focused orthopaedic procedures across trauma fixation, arthroscopic knee and shoulder care, and hip and knee replacement.",
    },
    {
      num: "04",
      title: "Recovery Guidance",
      desc: "Structured post-operative follow-up and clear rehabilitation guidance help patients understand what to expect at each stage after discharge.",
    },
  ];

  const patientExpectations = [
    {
      title: "Clear clinical communication",
      desc: "Medical findings, diagnostic observations, and care recommendations are explained in plain, understandable language.",
    },
    {
      title: "Respectful patient interaction",
      desc: "Patients and accompanying family members are welcomed in a calm environment where questions are heard attentively.",
    },
    {
      title: "Explanation of treatment options",
      desc: "Both conservative management and surgical procedures are discussed transparently without pressure.",
    },
    {
      title: "Attention to clinical safety",
      desc: "Disciplined hygiene, instrument sterilisation, and infection-control workflows guide every clinical and surgical space.",
    },
    {
      title: "Appropriate recovery guidance",
      desc: "Follow-up schedules and post-procedure instructions are shared clearly to support safe, steady recovery.",
    },
  ];

  const environmentSpaces = [
    {
      label: "01 • Reception",
      title: "Hospital Reception",
      desc: "Organized front-desk registration and calm waiting areas designed for patients and attending family members.",
    },
    {
      label: "02 • Consultation",
      title: "Consultation Environment",
      desc: "Private orthopaedic consultation rooms structured for unhurried clinical evaluation and care discussions.",
    },
    {
      label: "03 • Clinical Care",
      title: "Clinical Spaces",
      desc: "Clean, well-maintained clinical rooms supporting pre-operative assessment and post-operative follow-up.",
    },
    {
      label: "04 • Surgical Standards",
      title: "Surgical Environment",
      desc: "Dedicated sterile workflows and infection-control discipline supporting orthopaedic and arthroscopic procedures.",
    },
  ];

  const confirmedSpecialities =
    treatments.length > 0
      ? treatments.slice(0, 5).map((t) => ({ title: t.title, slug: t.slug }))
      : [
        { title: "Orthopaedic Trauma Surgery", slug: "orthopaedic-trauma-surgery" },
        { title: "Knee Arthroscopic Surgery", slug: "knee-arthroscopic-surgery" },
        { title: "Shoulder Arthroscopic Surgery", slug: "shoulder-arthroscopic-surgery" },
        { title: "Hip Replacement Surgery", slug: "hip-replacement-surgery" },
        { title: "Knee Replacement Surgery", slug: "knee-replacement-surgery" },
      ];

  return (
    <div className="bg-white text-[#102344]">
      <AboutScrollProgress />
      {/* SECTION 01 — ABOUT PAGE INTRODUCTION */}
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
              <span className="text-[#102344] font-semibold">About Hospital</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <AnimatedSection immediate delay={0.04}>
                <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  {aboutHero.eyebrow || "About NALVIN HOSPITAL"}
                </span>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-[2rem] sm:text-[2.75rem] lg:text-[3rem] font-bold tracking-tight text-[#102344] leading-[1.1] text-balance">
                  {introHeading}
                </h1>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.14}>
                <div className="space-y-3 text-base sm:text-[1.0625rem] text-[#475569] leading-[1.7] max-w-[56ch]">
                  <p>
                    {aboutHero.description ||
                      "NALVIN HOSPITAL is dedicated to focused orthopaedic healthcare, combining clinical evaluation, surgical precision, and attentive patient communication."}
                  </p>
                  <p>
                    Guided by the principle of{" "}
                    <span className="font-semibold text-[#102344]">CARE • COMPASSION • CURE</span>,
                    the hospital serves patients requiring orthopaedic trauma care, arthroscopic
                    joint procedures, and joint replacement surgery.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-6">
              <PerspectiveImageFrame immediate delay={0.1} maxTilt={3.2}>
                <div className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F9FA] shadow-sm">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={introImageSrc}
                      alt={
                        aboutHero.imageAlt ||
                        "Orthopaedic surgical team at NALVIN HOSPITAL"
                      }
                      fill
                      priority
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </div>
                </div>
              </PerspectiveImageFrame>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — OUR HOSPITAL STORY */}
      <section className="bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <ParallaxAccent offset={8}>
                <PerspectiveImageFrame delay={0.08} maxTilt={2.8}>
                  <div className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={storyImageSrc}
                        alt={aboutStory.imageAlt || "NALVIN HOSPITAL clinical interior"}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    </div>
                  </div>
                </PerspectiveImageFrame>
              </ParallaxAccent>
            </div>

            <AnimatedSection className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  Hospital Identity
                </span>
                <h2 className="text-[1.75rem] sm:text-[2.125rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
                  {storyHeading}
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-[1.0625rem] text-[#475569] leading-[1.7]">
                {storyParagraphs.length > 0 ? (
                  storyParagraphs.map((para, idx) => <p key={idx}>{para}</p>)
                ) : (
                  <>
                    <p>
                      NALVIN HOSPITAL was established with a clear purpose: to provide dependable,
                      focused orthopaedic healthcare in a setting where clinical integrity and
                      patient dignity come first.
                    </p>
                    <p>
                      Our clinical scope concentrates on orthopaedic trauma surgery, minimally
                      invasive knee and shoulder arthroscopy, and hip and knee joint replacement,
                      enabling consistent attention across every consultation and procedure.
                    </p>
                  </>
                )}
                <p>
                  Every patient interaction is shaped by open communication, structured safety
                  standards, and continuous support from initial evaluation through recovery.
                </p>
              </div>

              {/* Editorial Mission / Vision / Values Strip */}
              <div className="pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#087F83]">
                    {visionMission.missionHeading || "Our Mission"}
                  </p>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    {visionMission.missionText}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#087F83]">
                    {visionMission.visionHeading || "Our Vision"}
                  </p>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    {visionMission.visionText}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#087F83]">
                    Core Values
                  </p>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    {aboutValues.values?.length > 0
                      ? aboutValues.values.map((v) => v.title).join(" • ")
                      : "Integrity, clinical safety, and patient trust."}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* SECTION 03 — OUR CLINICAL APPROACH */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-12 sm:py-16 lg:py-20 space-y-8 sm:space-y-10">
          <AnimatedSection className="max-w-2xl space-y-2.5">
            <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
              How We Care
            </span>
            <h2 className="text-[1.75rem] sm:text-[2.125rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
              Our Clinical Approach
            </h2>
            <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.65]">
              A disciplined, four-stage orthopaedic care pathway designed around thorough evaluation
              and clear patient communication.
            </p>
          </AnimatedSection>

          {/* Interactive 3D Clinical Approach Sequence */}
          <InteractiveClinicalApproach steps={clinicalApproachSteps} />
        </div>
      </section>

      {/* SECTION 04 — MEDICAL LEADERSHIP (EDITORIAL SPLIT DISTINCT FROM HOMEPAGE) */}
      {leadDoctor && (
        <section id="meet-our-doctor" className="bg-[#F7F9FA] border-b border-[#E2E8F0] scroll-mt-24">
          <div className="container-editorial py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              {/* Left Column on Desktop: Leadership Role, Bio & Clinical Direction */}
              <AnimatedSection className="lg:col-span-7 order-2 lg:order-1 space-y-5">
                <div className="space-y-2">
                  <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                    {aboutFounder.sectionEyebrow || "Medical Leadership"}
                  </span>
                  <h2 className="text-[1.75rem] sm:text-[2.125rem] lg:text-[2.35rem] font-bold tracking-tight text-[#102344] leading-[1.12]">
                    {leadDoctor.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-white border border-[#087F83]/25 px-3 py-1 text-xs sm:text-sm font-bold text-[#087F83]">
                      <Award size={14} />
                      <span>{leadDoctor.qualification}</span>
                    </span>
                    <span className="text-sm font-semibold text-[#102344]">
                      Founder of Nalvin Hospital
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-base sm:text-[1.0625rem] text-[#475569] leading-[1.7]">
                  <p>
                    {leadDoctor.bio ||
                      "Dr. M. Venkatesh (MS Ortho) is the Founder of Nalvin Hospital and leads the hospital's orthopaedic clinical direction and surgical care."}
                  </p>
                  <p>
                    In leading the hospital&apos;s orthopaedic practice, he oversees patient
                    assessment, treatment planning, and surgical standards across trauma care,
                    arthroscopic knee and shoulder procedures, and hip and knee joint replacement.
                  </p>
                </div>

                {/* Confirmed Specialities Directory with Staggered Reveal */}
                <div className="pt-2 space-y-3">
                  <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                    Confirmed Clinical Specialities
                  </p>
                  <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {confirmedSpecialities.map((spec) => (
                      <StaggerItem key={spec.slug}>
                        <Link
                          href={`/treatments/${spec.slug}`}
                          className="group flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#102344] hover:border-[#087F83] hover:text-[#087F83] hover:-translate-y-0.5 transition-all duration-200"
                        >
                          <span>{spec.title}</span>
                          <ArrowUpRight
                            size={14}
                            className="text-[#64748B] shrink-0 transition-transform duration-200 group-hover:text-[#087F83] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                  <Link
                    href="/treatments"
                    className="btn-primary group justify-center min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Explore Orthopaedic Treatments</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-outline justify-center min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Contact for Consultation Info</span>
                  </Link>
                </div>
              </AnimatedSection>

              {/* Right Column on Desktop, Top on Mobile: Verified CMS Doctor Portrait with 3D Depth */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <PerspectiveImageFrame delay={0.08} maxTilt={2.6}>
                  <div className="group mx-auto max-w-[280px] sm:max-w-[340px] lg:max-w-none overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm">
                    <div
                      className={`relative w-full overflow-hidden ${doctorPhotoUrl
                        ? "aspect-[4/4] lg:aspect-[4/5]"
                        : "py-10 px-6 lg:py-0 lg:px-0 lg:aspect-[4/5]"
                        }`}
                    >
                      {doctorPhotoUrl ? (
                        <Image
                          src={doctorPhotoUrl}
                          alt={doctorPhotoAlt}
                          fill
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                          sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 38vw"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-white text-center lg:p-8">
                          <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#F7F9FA] border border-[#E2E8F0] text-[#087F83]">
                            <Stethoscope size={24} />
                          </div>
                          <p className="mt-4 text-base font-bold text-[#102344]">
                            {leadDoctor.name}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-[#087F83]">
                            {leadDoctor.qualification}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </PerspectiveImageFrame>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 05 — WHAT PATIENTS CAN EXPECT */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <AnimatedSection className="lg:col-span-4 space-y-3">
              <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                Patient Experience
              </span>
              <h2 className="text-[1.75rem] sm:text-[2.125rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
                What Patients Can Expect
              </h2>
              <p className="text-base text-[#475569] leading-[1.65]">
                Every visit is structured around transparency, clinical discipline, and attentive
                human care.
              </p>
            </AnimatedSection>

            <StaggerContainer className="lg:col-span-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {patientExpectations.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <div className="py-5 px-2 -mx-2 rounded-lg grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline hover:bg-[#F7F9FA] transition-colors">
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="text-[12px] font-bold tracking-[0.12em] text-[#087F83]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#102344] capitalize">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm sm:text-base text-[#475569] leading-[1.65]">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* SECTION 06 — HOSPITAL ENVIRONMENT */}
      <section className="bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial py-12 sm:py-16 lg:py-20 space-y-8">
          <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                Clinical Setting
              </span>
              <h2 className="text-[1.75rem] sm:text-[2.125rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
                Hospital Environment
              </h2>
              <p className="text-base text-[#475569] leading-[1.65]">
                Purpose-organized spaces designed for calm reception, private consultation, and
                disciplined clinical standards.
              </p>
            </div>
            <Link
              href="/gallery"
              className="btn-outline shrink-0 justify-center min-h-[44px] w-full sm:w-auto"
            >
              <Camera size={16} />
              <span>View Hospital Gallery</span>
            </Link>
          </AnimatedSection>

          {uniqueEnvironmentImages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div
                className={`overflow-hidden rounded-xl border border-[#E2E8F0] bg-white ${uniqueEnvironmentImages.length === 1 ? "md:col-span-12" : "md:col-span-7"
                  }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0]">
                  <Image
                    src={uniqueEnvironmentImages[0].public_url}
                    alt={
                      uniqueEnvironmentImages[0].alt_text || uniqueEnvironmentImages[0].title
                    }
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 58vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#087F83]">
                    {uniqueEnvironmentImages[0].category}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#102344]">
                    {uniqueEnvironmentImages[0].title}
                  </p>
                </div>
              </div>

              {uniqueEnvironmentImages.length > 1 && (
                <div className="md:col-span-5 grid grid-cols-1 gap-5">
                  {uniqueEnvironmentImages.slice(1, 3).map((img) => (
                    <div
                      key={img.id}
                      className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row md:flex-col lg:flex-row"
                    >
                      <div className="relative aspect-[16/10] sm:w-44 md:w-full lg:w-44 shrink-0 overflow-hidden">
                        <Image
                          src={img.public_url}
                          alt={img.alt_text || img.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 176px"
                        />
                      </div>
                      <div className="p-4 flex flex-col justify-center">
                        <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#087F83]">
                          {img.category}
                        </p>
                        <p className="mt-1 text-sm font-bold text-[#102344]">{img.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {environmentSpaces.map((space) => (
                <StaggerItem key={space.title}>
                  <div className="h-full border-t-2 border-[#087F83] bg-white border-x border-b border-x-[#E2E8F0] border-b-[#E2E8F0] p-5 space-y-2 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200">
                    <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#087F83]">
                      {space.label}
                    </p>
                    <h3 className="text-lg font-bold text-[#102344]">{space.title}</h3>
                    <p className="text-sm text-[#475569] leading-[1.65]">{space.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* SECTION 07 — ABOUT PAGE CLOSING SECTION */}
      <section className="bg-white">
        <div className="container-editorial py-12 sm:py-16">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#102344] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-block text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#42B89A]">
                Clinical Information
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold !text-white">
                Learn More About Our Clinical Services
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-[1.7]">
                Review our confirmed orthopaedic procedures in detail or contact Nalvin Hospital
                for general consultation and hospital guidance.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href="/treatments"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#087F83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06696C] transition-colors min-h-[44px] w-full sm:w-auto group"
              >
                <span>Explore Treatments</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors min-h-[44px] w-full sm:w-auto"
              >
                <span>Contact Nalvin Hospital</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
