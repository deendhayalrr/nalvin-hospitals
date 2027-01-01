import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Camera,
  CheckCircle2,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Target,
} from "lucide-react";
import AnimatedSection, {
  ImageReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import HomepageFAQ from "@/components/HomepageFAQ";
import {
  getPublishedDepartments,
  getPublishedFacilities,
  getPublishedPrimaryDoctor,
  getPublishedTreatments,
  resolvePlacementImage,
} from "@/lib/nalvin-data";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import {
  AboutCoreValuesContent,
  AboutFounderContent,
  HomepageAboutContent,
  HomepageCTAContent,
  HomepageFacilitiesContent,
  HomepageHeroContent,
  HomepageJourneyContent,
  HomepageLayoutContent,
  HomepageSpecialtiesContent,
  HomepageWhyNalvinContent,
  VisionMissionContent,
} from "@/types/cms";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { GalleryImage } from "@/types/gallery";

export const revalidate = 60;

function resolveWhyIcon(icon?: string) {
  switch (icon) {
    case "HeartHandshake":
      return HeartHandshake;
    case "ShieldCheck":
      return ShieldCheck;
    case "Building2":
      return Building2;
    default:
      return Stethoscope;
  }
}

export default async function HomePage() {
  const [cmsSections, featuredDoctor, departments, treatments, facilities] = await Promise.all([
    getAllPublishedSections(),
    getPublishedPrimaryDoctor(),
    getPublishedDepartments(),
    getPublishedTreatments(),
    getPublishedFacilities(),
  ]);

  const hero = (cmsSections.homepage_hero as HomepageHeroContent) || defaults.DEFAULT_HOMEPAGE_HERO;
  const aboutFounder =
    (cmsSections.about_founder as AboutFounderContent) || defaults.DEFAULT_ABOUT_FOUNDER;
  const founderPhotoUrl =
    aboutFounder.photoUrl &&
    aboutFounder.photoUrl.trim() !== "" &&
    aboutFounder.photoUrl !== "/images/nalvin-hospital-logo.png"
      ? aboutFounder.photoUrl.trim()
      : null;
  const doctorPhotoUrl = featuredDoctor?.image_url || founderPhotoUrl;
  const doctorPhotoAlt =
    featuredDoctor?.image_alt ||
    aboutFounder.photoAlt ||
    featuredDoctor?.name ||
    "Dr. M. Venkatesh";

  const about = (cmsSections.homepage_about as HomepageAboutContent) || defaults.DEFAULT_HOMEPAGE_ABOUT;
  const visionMission =
    (cmsSections.about_vision_mission as VisionMissionContent) || defaults.DEFAULT_VISION_MISSION;
  const aboutValues =
    (cmsSections.about_values as AboutCoreValuesContent) || defaults.DEFAULT_ABOUT_VALUES;
  const specialties =
    (cmsSections.homepage_specialties as HomepageSpecialtiesContent) ||
    defaults.DEFAULT_HOMEPAGE_SPECIALTIES;
  const whyNalvin =
    (cmsSections.homepage_why_nalvin as HomepageWhyNalvinContent) ||
    defaults.DEFAULT_HOMEPAGE_WHY_NALVIN;
  const cmsFacilities =
    (cmsSections.homepage_facilities as HomepageFacilitiesContent) ||
    defaults.DEFAULT_HOMEPAGE_FACILITIES;
  const journey =
    (cmsSections.homepage_journey as HomepageJourneyContent) || defaults.DEFAULT_HOMEPAGE_JOURNEY;
  const cta = (cmsSections.homepage_cta as HomepageCTAContent) || defaults.DEFAULT_HOMEPAGE_CTA;
  const layout =
    (cmsSections.homepage_layout as HomepageLayoutContent) || defaults.DEFAULT_HOMEPAGE_LAYOUT;

  let galleryPreview: GalleryImage[] = [];
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data } = await supabase
          .from("gallery_images")
          .select("*")
          .eq("is_published", true)
          .order("is_featured", { ascending: false })
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: false })
          .limit(3);
        if (data) galleryPreview = data as GalleryImage[];
      }
    } catch {
      // Fallback to empty preview
    }
  }

  const heroHeading =
    hero.heading &&
    hero.heading.trim() !== "" &&
    hero.heading !== defaults.DEFAULT_HOMEPAGE_HERO.heading
      ? hero.heading
      : "Advanced Orthopaedic Care. Focused on Better Mobility.";

  const heroImageUrl =
    hero.clinicImage && hero.clinicImage.startsWith("https://")
      ? hero.clinicImage
      : "/images/hero-clinic.jpg";

  // Reserve images already assigned to the editorial sections before building
  // the gallery preview, so one CMS upload never appears twice on the homepage.
  const homepageImageUrls = new Set(
    [
      heroImageUrl,
      about.image,
      doctorPhotoUrl,
      ...treatments.map((item) => item.image_url),
      ...facilities.map((item) => item.image_url),
    ].filter((value): value is string => Boolean(value?.trim())).map((value) => value.trim())
  );
  const uniqueGalleryPreview = galleryPreview.filter((image) => {
    const url = image.public_url.trim();
    if (!url || homepageImageUrls.has(url)) return false;
    homepageImageUrls.add(url);
    return true;
  });

  const aboutHasUniqueCmsPhoto =
    Boolean(about.image && about.image.startsWith("https://")) &&
    about.image !== heroImageUrl;

  const whyPillars = [
    {
      id: "why-1",
      title: "Specialist Orthopaedic Care",
      desc: "Focused clinical care across trauma, arthroscopy and joint replacement.",
      icon: "Stethoscope",
    },
    {
      id: "why-2",
      title: "Evidence-Based Practice",
      desc: "Clinical decisions guided by established orthopaedic standards.",
      icon: "ShieldCheck",
    },
    {
      id: "why-3",
      title: "Clear Communication",
      desc: "Patients and families are kept informed about their care.",
      icon: "HeartHandshake",
    },
    {
      id: "why-4",
      title: "Safety & Hygiene",
      desc: "Emphasis on hygiene, sterilisation and hospital infection-control practices.",
      icon: "Building2",
    },
  ].map((fallback, idx) => {
    const cmsPt = whyNalvin.advantages?.[idx];
    return {
      id: cmsPt?.id || fallback.id,
      title: cmsPt?.title || fallback.title,
      desc: cmsPt?.desc || fallback.desc,
      icon: cmsPt?.icon || fallback.icon,
    };
  });

  const journeySteps = [
    {
      stepNumber: "01",
      title: "Get in Touch",
      desc: "Contact the hospital through the enquiry page.",
    },
    {
      stepNumber: "02",
      title: "Clinical Consultation",
      desc: "Discuss your orthopaedic concerns with the clinical team.",
    },
    {
      stepNumber: "03",
      title: "Treatment Guidance",
      desc: "Receive information about appropriate care and available treatment options.",
    },
    {
      stepNumber: "04",
      title: "Follow-up Care",
      desc: "Continue care according to the clinical team's guidance.",
    },
  ].map((fallback, idx) => {
    const cmsStep = journey.steps?.[idx];
    return {
      stepNumber: cmsStep?.stepNumber || fallback.stepNumber,
      title: cmsStep?.title || fallback.title,
      desc: cmsStep?.desc || fallback.desc,
    };
  });

  const sectionRenderers: Record<string, () => React.ReactNode> = {
    hero: () => (
      <div key="hero">
        {/* SECTION 02 – RICH EDITORIAL HOMEPAGE HERO */}
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="container-editorial py-9 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                <AnimatedSection immediate delay={0}>
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#087F83]">
                    {hero.eyebrow && hero.eyebrow !== "CARE • COMPASSION • CURE"
                      ? hero.eyebrow
                      : "NALVIN HOSPITAL | SPECIALISED ORTHOPAEDIC CARE"}
                  </span>
                </AnimatedSection>

                <AnimatedSection immediate delay={0.06}>
                  <h1 className="text-3xl sm:text-[2.75rem] lg:text-[3.15rem] font-bold tracking-tight text-[#102344] leading-[1.09] text-balance">
                    {heroHeading}
                  </h1>
                </AnimatedSection>

                <AnimatedSection immediate delay={0.12}>
                  <p className="text-sm sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[54ch]">
                    {hero.description ||
                      "NALVIN HOSPITAL provides focused orthopaedic care across trauma surgery, knee and shoulder arthroscopy, and hip and knee replacement, led by Dr. M. Venkatesh (MS Ortho)."}
                  </p>
                </AnimatedSection>

                <AnimatedSection immediate delay={0.18}>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                    <Link
                      href={hero.primaryBtnHref || "/treatments"}
                      className="btn-primary group justify-center min-h-[44px] w-full sm:w-auto"
                    >
                      <span>{hero.primaryBtnText || "Explore Our Treatments"}</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                    <a
                      href="#meet-our-doctor"
                      className="btn-outline justify-center min-h-[44px] w-full sm:w-auto"
                    >
                      <span>Meet Our Doctor</span>
                    </a>
                  </div>
                </AnimatedSection>
              </div>

              <div className="lg:col-span-6">
                <ImageReveal immediate delay={0.1}>
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F9FA] shadow-sm">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={heroImageUrl}
                        alt={
                          hero.clinicImageAlt ||
                          "NALVIN HOSPITAL Orthopaedic Clinical Environment"
                        }
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                      />
                    </div>
                  </div>
                </ImageReveal>
              </div>
            </div>

            {/* Typographic Clinical Speciality Strip Below Hero */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x md:divide-[#E2E8F0]">
              <div className="md:pr-6 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                    01 • Trauma Division
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#102344]">
                    Orthopaedic Trauma Surgery
                  </p>
                </div>
                <Link
                  href="/treatments/orthopaedic-trauma-surgery"
                  aria-label="Orthopaedic Trauma Surgery"
                  className="text-[#087F83] hover:text-[#102344]"
                >
                  <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="md:px-6 pt-3 md:pt-0 border-t md:border-t-0 border-[#E2E8F0] flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                    02 • Keyhole Procedures
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#102344]">
                    Knee &amp; Shoulder Arthroscopy
                  </p>
                </div>
                <Link
                  href="/treatments/knee-arthroscopic-surgery"
                  aria-label="Knee and Shoulder Arthroscopy"
                  className="text-[#087F83] hover:text-[#102344]"
                >
                  <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="md:pl-6 pt-3 md:pt-0 border-t md:border-t-0 border-[#E2E8F0] flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                    03 • Joint Care
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#102344]">
                    Hip &amp; Knee Replacement
                  </p>
                </div>
                <Link
                  href="/treatments/hip-replacement-surgery"
                  aria-label="Hip and Knee Replacement"
                  className="text-[#087F83] hover:text-[#102344]"
                >
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    ),

    about: () => (
      <section key="about" className="py-10 sm:py-12 lg:py-16 bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Unique CMS Photo if uploaded, else Editorial Care Identity Panel */}
            <div className="lg:col-span-5">
              {aboutHasUniqueCmsPhoto ? (
                <ImageReveal>
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
                    <div className="relative aspect-[16/11] w-full overflow-hidden">
                      <Image
                        src={about.image}
                        alt={about.imageAlt || "NALVIN HOSPITAL Clinical Care"}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    </div>
                  </div>
                </ImageReveal>
              ) : (
                <AnimatedSection>
                  <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 space-y-5 shadow-2xs">
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          CARE • COMPASSION • CURE
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#102344]">
                          Clinical Focus Areas
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#087F83]/10 text-[#087F83]">
                        <Stethoscope size={18} />
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-sm font-semibold text-[#102344]">
                      {[
                        "Orthopaedic Trauma & Fracture Surgery",
                        "Knee Arthroscopic Surgery",
                        "Shoulder Arthroscopic Surgery",
                        "Hip & Knee Replacement Surgery",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 rounded-lg bg-[#F7F9FA] border border-[#E2E8F0] px-3.5 py-2.5"
                        >
                          <CheckCircle2 size={15} className="text-[#42B89A] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              )}
            </div>

            {/* Right: Detailed Hospital Introduction */}
            <AnimatedSection className="lg:col-span-7 space-y-4">
              <span className="eyebrow">{about.eyebrow || "ABOUT NALVIN HOSPITAL"}</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344] leading-[1.15]">
                {about.heading && about.heading !== defaults.DEFAULT_HOMEPAGE_ABOUT.heading
                  ? about.heading
                  : "Dedicated to Orthopaedic Care with Compassion"}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-[1.75]">
                <p>
                  NALVIN HOSPITAL is committed to providing focused orthopaedic care with an
                  emphasis on clinical attention, transparent communication and patient-centred
                  treatment.
                </p>
                <p>
                  The hospital&apos;s clinical focus includes orthopaedic trauma surgery,
                  arthroscopic procedures for knee and shoulder joints, and hip and knee replacement
                  surgery.
                </p>
                <p>
                  Led by Dr. M. Venkatesh (MS Ortho), the hospital&apos;s approach is guided by{" "}
                  <span className="font-semibold text-[#102344]">CARE • COMPASSION • CURE</span>.
                </p>
              </div>
              <div className="pt-1">
                <Link
                  href={about.buttonHref || "/about"}
                  className="btn-outline group inline-flex items-center justify-center min-h-[44px] w-full sm:w-auto"
                >
                  <span>
                    {about.buttonText && about.buttonText !== "About Our Hospital"
                      ? about.buttonText
                      : "Learn More About Nalvin Hospital"}
                  </span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </AnimatedSection>
          </div>

          {/* Below: Mission, Vision & Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 flex items-start gap-3.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#087F83]/10 text-[#087F83] shrink-0">
                <Target size={18} />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#102344]">
                  {visionMission.missionHeading || "Mission"}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {visionMission.missionText || "Quality orthopaedic care with compassion."}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 flex items-start gap-3.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#087F83]/10 text-[#087F83] shrink-0">
                <Compass size={18} />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#102344]">
                  {visionMission.visionHeading || "Vision"}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {visionMission.visionText || "Supporting mobility and an active life."}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 flex items-start gap-3.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#087F83]/10 text-[#087F83] shrink-0">
                <CheckCircle2 size={18} />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#102344]">Values</h3>
                <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {aboutValues.values?.length > 0
                    ? aboutValues.values.map((v) => v.title).join(", ")
                    : "Integrity, safety and patient trust."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),

    specialties: () => (
      <section key="specialties" className="py-10 sm:py-12 lg:py-16 bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <span className="eyebrow">{specialties.eyebrow}</span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102344]">
                {specialties.heading}
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[#475569]">{specialties.description}</p>
            </div>
            <Link href="/departments" className="btn-outline shrink-0">
              <span>All Departments</span>
              <ArrowRight size={15} />
            </Link>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {departments.map((dept, index) => {
              const matchedCmsItem =
                specialties.items?.find((item) => item.id === dept.slug) ||
                specialties.items?.[index];
              const cmsCustomImage =
                matchedCmsItem?.image &&
                matchedCmsItem.image.startsWith("https://") &&
                !matchedCmsItem.image.includes("nalvin-hospital-logo") &&
                !matchedCmsItem.image.includes("4SQ0wXBtQAAAABJRU5ErkJggg")
                  ? matchedCmsItem.image
                  : null;
              const deptImage = resolvePlacementImage(
                "homepage-department",
                dept.slug,
                dept.image_url && dept.image_url.startsWith("https://")
                  ? dept.image_url
                  : cmsCustomImage || dept.image_url
              );

              return (
                <StaggerItem key={dept.id}>
                  <Link
                    href="/departments"
                    className="editorial-card group overflow-hidden flex flex-col h-full bg-[#F7F9FA] hover:bg-white"
                  >
                    <div className="relative aspect-[16/10] w-full bg-white overflow-hidden border-b border-[#E2E8F0]">
                      <Image
                        src={deptImage}
                        alt={dept.image_alt || dept.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          0{index + 1} • {dept.tagline || "Orthopaedics"}
                        </span>
                        <h3 className="mt-1.5 text-lg font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                          {dept.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                          {dept.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    ),

    treatments: () => {
      const displayTreatments = treatments.slice(0, 5);
      const primaryFeatured = displayTreatments[0];
      const secondaryFeatured = displayTreatments[1];
      const remainingThree = displayTreatments.slice(2, 5);

      return (
        <section key="treatments" className="py-10 sm:py-12 lg:py-16 bg-white border-b border-[#E2E8F0]">
          <div className="container-editorial space-y-6 sm:space-y-8">
            <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="eyebrow">
                  {layout.treatmentsEyebrow || "Our Orthopaedic Treatments"}
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344] mt-1">
                  {layout.treatmentsHeading &&
                  layout.treatmentsHeading !== "Orthopaedic Treatments"
                    ? layout.treatmentsHeading
                    : "Orthopaedic Treatments & Surgical Specialities"}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#475569]">
                  {layout.treatmentsDescription ||
                    "Explore the orthopaedic procedures and clinical specialities offered at Nalvin Hospital."}
                </p>
              </div>
              <Link
                href="/treatments"
                className="btn-outline shrink-0 justify-center min-h-[44px] w-full sm:w-auto"
              >
                <span>All Treatments</span>
                <ArrowRight size={15} />
              </Link>
            </AnimatedSection>

            {/* Row 1: Two Featured Treatment Showcases */}
            {(primaryFeatured || secondaryFeatured) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {primaryFeatured && (
                  <Link
                    href={`/treatments/${primaryFeatured.slug}`}
                    className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F9FA] hover:bg-white hover:border-[#087F83] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/9] w-full bg-white overflow-hidden border-b border-[#E2E8F0]">
                      <Image
                        src={resolvePlacementImage(
                          "homepage-treatment",
                          primaryFeatured.slug,
                          primaryFeatured.image_url
                        )}
                        alt={primaryFeatured.image_alt || primaryFeatured.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 48vw"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          01 • Featured Procedure
                        </span>
                        <h3 className="text-lg font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                          {primaryFeatured.title}
                        </h3>
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {primaryFeatured.summary || primaryFeatured.description}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-xs font-bold text-[#087F83]">
                        <span>Explore Treatment</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>
                  </Link>
                )}

                {secondaryFeatured && (
                  <Link
                    href={`/treatments/${secondaryFeatured.slug}`}
                    className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F9FA] hover:bg-white hover:border-[#087F83] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/9] w-full bg-white overflow-hidden border-b border-[#E2E8F0]">
                      <Image
                        src={resolvePlacementImage(
                          "homepage-treatment",
                          secondaryFeatured.slug,
                          secondaryFeatured.image_url
                        )}
                        alt={secondaryFeatured.image_alt || secondaryFeatured.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 48vw"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          02 • Arthroscopic Care
                        </span>
                        <h3 className="text-lg font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                          {secondaryFeatured.title}
                        </h3>
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {secondaryFeatured.summary}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-xs font-bold text-[#087F83]">
                        <span>Explore Treatment</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>
                  </Link>
                )}
              </div>
            )}

            {/* Row 2: Three Complementary Treatment Showcases */}
            {remainingThree.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {remainingThree.map((item, idx) => (
                  <Link
                    key={item.id}
                    href={`/treatments/${item.slug}`}
                    className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F9FA] hover:bg-white hover:border-[#087F83] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] w-full bg-white overflow-hidden border-b border-[#E2E8F0]">
                      <Image
                        src={resolvePlacementImage(
                          "homepage-treatment",
                          item.slug,
                          item.image_url
                        )}
                        alt={item.image_alt || item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          0{idx + 3} • Surgical Speciality
                        </span>
                        <h3 className="text-lg font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#475569] leading-relaxed">{item.summary}</p>
                      </div>
                      <div className="pt-2 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-xs font-bold text-[#087F83]">
                        <span>Explore Treatment</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      );
    },

    why_nalvin: () => (
      <section key="why_nalvin" className="py-10 sm:py-12 lg:py-16 bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <AnimatedSection className="lg:col-span-4 space-y-3">
            <span className="eyebrow">{whyNalvin.eyebrow || "Why Choose Us"}</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102344] leading-[1.15]">
              {whyNalvin.heading && whyNalvin.heading !== defaults.DEFAULT_HOMEPAGE_WHY_NALVIN.heading
                ? whyNalvin.heading
                : "A Patient-Centred Approach to Orthopaedic Care"}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {whyNalvin.description ||
                "Guided by CARE • COMPASSION • CURE, every patient receives clear clinical explanations and attentive care."}
            </p>
          </AnimatedSection>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyPillars.map((pillar, idx) => {
              const Icon = resolveWhyIcon(pillar.icon);
              return (
                <div
                  key={pillar.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#087F83]/10 text-[#087F83]">
                      <Icon size={17} />
                    </span>
                    <span className="text-xs font-bold tracking-[0.14em] text-[#64748B]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#102344]">{pillar.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    ),

    doctor_spotlight: () =>
      featuredDoctor ? (
        <section
          key="doctor_spotlight"
          id="meet-our-doctor"
          aria-labelledby="home-doctor-heading"
          className="py-10 sm:py-12 lg:py-16 scroll-mt-24 bg-white border-b border-[#E2E8F0]"
        >
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Verified CMS Doctor Portrait */}
              <div className="lg:col-span-4">
                <ImageReveal>
                  <div className="mx-auto max-w-[280px] sm:max-w-[320px] lg:max-w-none overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F9FA] shadow-sm">
                    <div
                      className={`relative w-full overflow-hidden ${
                        doctorPhotoUrl
                          ? "aspect-[4/4] lg:aspect-[4/5]"
                          : "py-10 px-6 lg:py-0 lg:px-0 lg:aspect-[4/5]"
                      }`}
                    >
                      {doctorPhotoUrl ? (
                        <Image
                          src={doctorPhotoUrl}
                          alt={doctorPhotoAlt}
                          fill
                          className="object-cover object-top"
                          sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 32vw"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F7F9FA] text-center lg:p-8">
                          <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#087F83]">
                            <Stethoscope size={24} />
                          </div>
                          <p className="mt-4 text-base font-bold text-[#102344]">
                            {featuredDoctor.name}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-[#087F83]">
                            {featuredDoctor.qualification}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </ImageReveal>
              </div>

              {/* Right: Major Doctor Profile Information */}
              <AnimatedSection className="lg:col-span-8 space-y-4 sm:space-y-5">
                <span className="eyebrow">Meet Our Doctor</span>

                <div className="space-y-2">
                  <h2
                    id="home-doctor-heading"
                    className="text-2xl sm:text-4xl font-bold tracking-tight text-[#102344] leading-[1.12]"
                  >
                    {featuredDoctor.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {featuredDoctor.qualification && (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F7F9FA] border border-[#087F83]/25 px-3 py-1 text-xs sm:text-sm font-bold text-[#087F83]">
                        <Award size={14} />
                        <span>{featuredDoctor.qualification}</span>
                      </span>
                    )}
                    <span className="text-sm font-semibold text-[#102344]">
                      Founder of Nalvin Hospital
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#475569] leading-[1.75] max-w-[62ch]">
                  {featuredDoctor.bio ||
                    "Dr. M. Venkatesh leads the orthopaedic care focus at NALVIN HOSPITAL, with clinical specialities spanning orthopaedic trauma surgery, knee arthroscopy, shoulder arthroscopy, hip replacement and knee replacement."}
                </p>

                {featuredDoctor.specialities.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                      Confirmed Orthopaedic Specialities
                    </p>
                    <div className="grid grid-cols-1 min-[390px]:grid-cols-2 sm:grid-cols-3 gap-2">
                      {featuredDoctor.specialities.map((spec) => (
                        <div
                          key={spec}
                          className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7F9FA] px-3 py-2 text-xs font-semibold text-[#102344]"
                        >
                          <CheckCircle2 size={14} className="text-[#42B89A] shrink-0" />
                          <span className="leading-snug">{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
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
                  <Link
                    href="/contact"
                    className="btn-outline justify-center min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Contact / Enquiry</span>
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      ) : null,

    facilities: () => {
      // Only published facility records with their own CMS image belong here.
      // Placeholder photos can imply that an unverified space or service exists.
      const usedFacilityImages = new Set<string>();
      const displayFacilities = facilities
        .filter((facility) => Boolean(facility.image_url?.trim()))
        .map((facility) => ({
          id: facility.id,
          title: facility.title,
          category: facility.category || "Hospital Infrastructure",
          desc: facility.description || "",
          image: facility.image_url!.trim(),
          imageAlt: facility.image_alt || facility.title,
        }))
        .filter((facility) => {
          if (usedFacilityImages.has(facility.image)) return false;
          usedFacilityImages.add(facility.image);
          return true;
        })
        .slice(0, 3);

      const featuredFacility = displayFacilities[0];
      const supportingFacilities = displayFacilities.slice(1, 3);

      return (
        <section key="facilities" className="py-10 sm:py-12 lg:py-16 bg-[#F7F9FA] border-b border-[#E2E8F0]">
          <div className="container-editorial space-y-7">
            <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="eyebrow">{cmsFacilities.eyebrow || "Our Clinical Facilities"}</span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102344] mt-1">
                  {cmsFacilities.heading &&
                  cmsFacilities.heading !== defaults.DEFAULT_HOMEPAGE_FACILITIES.heading
                    ? cmsFacilities.heading
                    : "Hospital Facilities & Clinical Environment"}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#475569]">
                  {cmsFacilities.description}
                </p>
              </div>
              <Link
                href="/facilities"
                className="btn-outline shrink-0 justify-center min-h-[44px] w-full sm:w-auto"
              >
                <span>Explore Facilities</span>
                <ArrowRight size={15} />
              </Link>
            </AnimatedSection>

            {featuredFacility ? <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {featuredFacility && (
                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white flex flex-col">
                  <div className="relative aspect-[16/10] w-full bg-[#F7F9FA] border-b border-[#E2E8F0] overflow-hidden">
                    <Image
                      src={featuredFacility.image}
                      alt={featuredFacility.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                      {featuredFacility.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#102344]">{featuredFacility.title}</h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {featuredFacility.desc}
                    </p>
                  </div>
                </div>
              )}

              {supportingFacilities.length > 0 && (
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                  {supportingFacilities.map((fac) => (
                    <div
                      key={fac.id}
                      className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-col lg:flex-row"
                    >
                      <div className="relative aspect-[16/10] lg:w-44 shrink-0 bg-[#F7F9FA] overflow-hidden">
                        <Image
                          src={fac.image}
                          alt={fac.imageAlt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 176px"
                        />
                      </div>
                      <div className="p-4 sm:p-5 flex flex-col justify-center space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          {fac.category}
                        </span>
                        <h3 className="text-base font-bold text-[#102344]">{fac.title}</h3>
                        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                          {fac.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div> : (
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
                <p className="text-base font-bold text-[#102344]">Facility photographs are being prepared.</p>
                <p className="mt-1 text-sm text-[#475569] leading-relaxed">Published facility photographs will appear here once they are added through the hospital CMS.</p>
              </div>
            )}
          </div>
        </section>
      );
    },

    gallery: () => (
      <section key="gallery" className="py-10 sm:py-12 lg:py-16 bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial space-y-7">
          <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="eyebrow">{layout.galleryEyebrow || "Hospital Gallery"}</span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102344] mt-1">
                {layout.galleryHeading && layout.galleryHeading !== "Hospital Gallery"
                  ? layout.galleryHeading
                  : "A Look Inside Nalvin Hospital"}
              </h2>
            </div>
            <Link
              href="/gallery"
              className="btn-outline shrink-0 justify-center min-h-[44px] w-full sm:w-auto"
            >
              <Camera size={16} />
              <span>View Full Gallery</span>
            </Link>
          </AnimatedSection>

          {uniqueGalleryPreview.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Link
                href="/gallery"
                className={`group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white block ${
                  uniqueGalleryPreview.length === 1 ? "lg:col-span-12" : "lg:col-span-7"
                }`}
              >
                <div className="relative aspect-[16/10] w-full bg-[#F7F9FA] overflow-hidden border-b border-[#E2E8F0]">
                  <Image
                    src={uniqueGalleryPreview[0].public_url}
                    alt={uniqueGalleryPreview[0].alt_text || uniqueGalleryPreview[0].title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                      {uniqueGalleryPreview[0].category}
                    </span>
                    <p className="mt-0.5 text-sm font-bold text-[#102344]">
                      {uniqueGalleryPreview[0].title}
                    </p>
                  </div>
                  <ArrowUpRight size={15} className="text-[#64748B] shrink-0" />
                </div>
              </Link>

              {uniqueGalleryPreview.length > 1 && (
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                  {uniqueGalleryPreview.slice(1, 3).map((img) => (
                    <Link
                      key={img.id}
                      href="/gallery"
                      className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-white flex flex-col lg:flex-row"
                    >
                      <div className="relative aspect-[16/10] lg:w-44 shrink-0 bg-[#F7F9FA] overflow-hidden">
                        <Image
                          src={img.public_url}
                          alt={img.alt_text || img.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          sizes="(max-width: 1024px) 100vw, 176px"
                        />
                      </div>
                      <div className="p-4 flex flex-col justify-center">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          {img.category}
                        </span>
                        <p className="mt-1 text-sm font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                          {img.title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#102344]">Hospital Photography Archive</p>
                <p className="text-sm text-[#475569]">
                  Published photographs uploaded through the Admin Gallery appear here automatically.
                </p>
              </div>
              <Link href="/gallery" className="btn-primary shrink-0 w-full sm:w-auto justify-center">
                <span>View Full Gallery</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>
    ),

    cta: () => (
      <section key="cta" className="py-10 sm:py-12 lg:py-14 bg-white">
        <div className="container-editorial">
          <div className="rounded-2xl bg-[#102344] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#42B89A]">
                {cta.eyebrow || "Get in Touch"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold !text-white">
                {cta.heading && cta.heading !== defaults.DEFAULT_HOMEPAGE_CTA.heading
                  ? cta.heading
                  : "Take the First Step Towards Better Mobility"}
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {cta.description && cta.description !== defaults.DEFAULT_HOMEPAGE_CTA.description
                  ? cta.description
                  : "Connect with Nalvin Hospital for general enquiries and information about its orthopaedic services."}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href={cta.primaryBtnHref || "/contact"}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#087F83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06696C] transition-colors min-h-[44px] w-full sm:w-auto group"
              >
                <span>
                  {cta.primaryBtnText && cta.primaryBtnText !== "Send an Enquiry"
                    ? cta.primaryBtnText
                    : "Contact Nalvin Hospital"}
                </span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href={cta.secondaryBtnHref || "/treatments"}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors min-h-[44px] w-full sm:w-auto"
              >
                <span>{cta.secondaryBtnText || "Explore Treatments"}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    ),
  };

  const orderedSections =
    layout?.sections && layout.sections.length > 0
      ? layout.sections
      : defaults.DEFAULT_HOMEPAGE_LAYOUT.sections;

  const visibleKeys = orderedSections
    .filter((sec) => sec.visible !== false)
    .map((sec) => sec.key);

  return (
    <div className="bg-white text-[#102344]">
      {visibleKeys.map((key) => (
        <div key={key}>
          {sectionRenderers[key]?.() ?? null}

          {/* SECTION 08 – YOUR ORTHOPAEDIC CARE JOURNEY (placed right after facilities) */}
          {key === "facilities" && (
            <section className="py-10 sm:py-12 lg:py-16 bg-white border-b border-[#E2E8F0]">
              <div className="container-editorial space-y-8">
                <AnimatedSection className="max-w-2xl">
                  <span className="eyebrow">{journey.eyebrow || "Our Care Journey"}</span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102344] mt-1">
                    {journey.heading && journey.heading !== defaults.DEFAULT_HOMEPAGE_JOURNEY.heading
                      ? journey.heading
                      : "Your Orthopaedic Care Journey"}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-[#475569]">
                    {journey.description}
                  </p>
                </AnimatedSection>

                {/* Desktop Horizontal Process / Mobile Vertical Timeline */}
                <div className="relative grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-6 pl-5 md:pl-0 border-l-2 md:border-l-0 border-[#087F83]/30">
                  {journeySteps.map((step) => (
                    <div
                      key={step.stepNumber}
                      className="relative rounded-xl border border-[#E2E8F0] bg-[#F7F9FA] p-5 space-y-2"
                    >
                      <span
                        aria-hidden="true"
                        className="md:hidden absolute -left-[27px] top-6 h-3 w-3 rounded-full bg-[#087F83] ring-4 ring-white"
                      />
                      <span className="inline-block text-xs font-bold tracking-[0.14em] text-[#087F83]">
                        STEP {step.stepNumber}
                      </span>
                      <h3 className="text-base font-bold text-[#102344]">{step.title}</h3>
                      <p className="text-sm text-[#475569] leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* SECTION 10 – FREQUENTLY ASKED QUESTIONS (placed right after gallery) */}
          {key === "gallery" && (
            <section className="py-10 sm:py-12 lg:py-16 bg-white border-b border-[#E2E8F0]">
              <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <AnimatedSection className="lg:col-span-4 space-y-2.5">
                  <span className="eyebrow">Frequently Asked Questions</span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102344]">
                    Common Questions About Our Care
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    General information about orthopaedic specialities, doctor details, and how to
                    reach Nalvin Hospital.
                  </p>
                </AnimatedSection>
                <div className="lg:col-span-8">
                  <HomepageFAQ />
                </div>
              </div>
            </section>
          )}
        </div>
      ))}
    </div>
  );
}
