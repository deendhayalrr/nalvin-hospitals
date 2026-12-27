import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Camera,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import AnimatedSection, {
  FloatingAccent,
  ImageReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import {
  getPublishedDepartments,
  getPublishedFacilities,
  getPublishedPrimaryDoctor,
  getPublishedTreatments,
} from "@/lib/nalvin-data";
import { getAllPublishedSections } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import {
  AboutFounderContent,
  HomepageAboutContent,
  HomepageCTAContent,
  HomepageFacilitiesContent,
  HomepageHeroContent,
  HomepageLayoutContent,
  HomepageSpecialtiesContent,
  HomepageWhyNalvinContent,
} from "@/types/cms";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { GalleryImage } from "@/types/gallery";

export const dynamic = "force-dynamic";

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
  const specialties =
    (cmsSections.homepage_specialties as HomepageSpecialtiesContent) ||
    defaults.DEFAULT_HOMEPAGE_SPECIALTIES;
  const whyNalvin =
    (cmsSections.homepage_why_nalvin as HomepageWhyNalvinContent) ||
    defaults.DEFAULT_HOMEPAGE_WHY_NALVIN;
  const cmsFacilities =
    (cmsSections.homepage_facilities as HomepageFacilitiesContent) ||
    defaults.DEFAULT_HOMEPAGE_FACILITIES;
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

  const sectionRenderers: Record<string, () => React.ReactNode> = {
    hero: () => (
      <section key="hero" className="relative overflow-hidden bg-white border-b border-[#E5E7EB]">
        {/* Subtle decorative background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#F5FAFA] blur-3xl opacity-80"
        />
        <div className="container-editorial relative py-14 sm:py-18 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Typography Column */}
            <div className="lg:col-span-7 space-y-7">
              <AnimatedSection immediate delay={0}>
                <div className="inline-flex items-center gap-2.5 border border-[#E5E7EB] bg-[#F5FAFA] px-3.5 py-1.5 rounded-full">
                  <span className="h-2 w-2 rounded-full bg-[#42B89A]" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#147D85]">
                    {hero.eyebrow || "CARE • COMPASSION • CURE"}
                  </span>
                </div>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-3xl sm:text-5xl lg:text-[3.45rem] font-bold tracking-tight text-[#101E3A] leading-[1.1] max-w-[18ch] text-balance">
                  {hero.heading}
                </h1>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.16}>
                <p className="text-base sm:text-[1.0625rem] font-normal text-[#475569] leading-[1.75] max-w-[58ch]">
                  {hero.description}
                </p>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.22}>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link href={hero.primaryBtnHref || "/treatments"} className="btn-primary group">
                    <span>{hero.primaryBtnText || "Explore Treatments"}</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link href={hero.secondaryBtnHref || "/contact"} className="btn-outline group">
                    <span>{hero.secondaryBtnText || "Send an Enquiry"}</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.28}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E5E7EB]">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      Lead Specialist
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#101E3A]">
                      {featuredDoctor
                        ? `${featuredDoctor.name}, ${featuredDoctor.qualification}`
                        : "Dr. M. Venkatesh, MS Ortho"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      Clinical Focus
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#101E3A]">
                      {hero.subtitle || "Trauma, Arthroscopy & Joint Care"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      Our Motto
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#101E3A]">
                      {hero.badgeSubtitle || "CARE • COMPASSION • CURE"}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Layered Image Composition */}
            <div className="lg:col-span-5 relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-3xl border border-[#E5E7EB]/80 bg-[#F5FAFA]/70 -z-0"
              />
              <ImageReveal immediate delay={0.14} className="relative z-10">
                <div className="group rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-sm">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F8FAFC]">
                    <Image
                      src={hero.clinicImage || "/images/hero-clinic.jpg"}
                      alt={hero.clinicImageAlt || "NALVIN HOSPITAL Clinical Environment"}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-2 py-1.5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                        {hero.badgeTitle || "NALVIN HOSPITAL"}
                      </p>
                      <p className="text-sm font-semibold text-[#101E3A]">
                        {hero.timingBadge || "Orthopaedic & Trauma Care"}
                      </p>
                    </div>
                    <Link
                      href="/about#meet-our-doctor"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#147D85] hover:text-[#101E3A] transition-colors"
                    >
                      <span>Meet Our Doctor</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </ImageReveal>

              {/* Subtle Floating Verified Specialist Pill */}
              <FloatingAccent className="hidden md:block absolute -left-6 bottom-20 z-20">
                <div className="rounded-xl border border-[#E5E7EB] bg-white/95 backdrop-blur-xs px-4 py-3 shadow-md">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                    Orthopaedic Care
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#101E3A]">
                    {featuredDoctor?.name || "Dr. M. Venkatesh"}
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    {featuredDoctor?.qualification || "MS Ortho"}
                  </p>
                </div>
              </FloatingAccent>
            </div>
          </div>
        </div>
      </section>
    ),

    doctor_spotlight: () =>
      featuredDoctor ? (
        <section
          key="doctor_spotlight"
          aria-labelledby="founder-doctor-heading"
          className="section bg-[#F7FAFC] border-b border-[#E2E8F0]"
        >
          <div className="container-editorial">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Left Column: Prominent Founder Portrait */}
                <div className="lg:col-span-5">
                  <ImageReveal>
                    <div className="relative">
                      <div
                        aria-hidden="true"
                        className="absolute -top-2.5 -left-2.5 h-20 w-20 rounded-tl-2xl border-t-4 border-l-4 border-[#147D85]/65 pointer-events-none"
                      />
                      <div className="group relative rounded-2xl border border-[#E2E8F0] bg-[#EFF8F8] p-2.5 shadow-xs">
                        <div className="relative w-full h-[290px] sm:h-[340px] lg:h-[395px] overflow-hidden rounded-xl bg-white">
                          {doctorPhotoUrl ? (
                            <Image
                              src={doctorPhotoUrl}
                              alt={doctorPhotoAlt}
                              fill
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                              sizes="(max-width: 1024px) 100vw, 38vw"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#EFF8F8] to-[#FFFFFF] p-8 text-center">
                              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white text-[#147D85] shadow-2xs">
                                <Stethoscope size={28} />
                              </div>
                              <p className="mt-4 text-lg font-bold text-[#102344]">
                                {featuredDoctor.name}
                              </p>
                              <p className="mt-1 text-xs font-semibold text-[#147D85]">
                                {featuredDoctor.qualification}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </ImageReveal>
                </div>

                {/* Right Column: Founder & Doctor Identity, Bio, Specialities & CTA */}
                <AnimatedSection className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#147D85]">
                    <span className="h-1.5 w-6 rounded-full bg-[#42B89A]" />
                    <span>Founder &amp; Doctor</span>
                  </div>

                  <div className="space-y-3">
                    <h2
                      id="founder-doctor-heading"
                      className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#102344] leading-[1.12]"
                    >
                      {featuredDoctor.name}
                    </h2>

                    <div className="flex flex-wrap items-center gap-3">
                      {featuredDoctor.qualification && (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#EFF8F8] border border-[#147D85]/25 px-3 py-1 text-xs sm:text-sm font-bold text-[#147D85]">
                          <Award size={14} />
                          <span>{featuredDoctor.qualification}</span>
                        </span>
                      )}
                      <span className="text-sm sm:text-base font-semibold text-[#17243B]">
                        Founder of Nalvin Hospital
                      </span>
                    </div>
                  </div>

                  <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[58ch]">
                    {featuredDoctor.bio ||
                      "Dr. M. Venkatesh (MS Ortho) is the founder and orthopaedic specialist leading surgical and clinical care at NALVIN HOSPITAL."}
                  </p>

                  {featuredDoctor.specialities.length > 0 && (
                    <div className="space-y-2.5 pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                        Orthopaedic Specialities
                      </p>
                      <StaggerContainer className="flex flex-wrap gap-2.5">
                        {featuredDoctor.specialities.map((spec) => (
                          <StaggerItem key={spec}>
                            <span className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7FAFC] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#17243B] hover:border-[#147D85] transition-colors">
                              <CheckCircle2 size={15} className="text-[#42B89A] shrink-0" />
                              <span>{spec}</span>
                            </span>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>
                    </div>
                  )}

                  <div className="pt-2">
                    <Link href="/about#meet-our-doctor" className="btn-primary group">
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
          </div>
        </section>
      ) : null,

    about: () => (
      <section key="about" className="section bg-white border-b border-[#E5E7EB]">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <AnimatedSection className="lg:col-span-6 space-y-5">
            <span className="eyebrow">{about.eyebrow}</span>
            <h2 className="section-title">{about.heading}</h2>
            <div className="space-y-4 text-base text-[#475569] leading-relaxed">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {about.highlights?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {about.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm font-semibold text-[#101E3A]">
                    <CheckCircle2 size={15} className="text-[#42B89A] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="pt-2">
              <Link href={about.buttonHref || "/about"} className="btn-outline group">
                <span>{about.buttonText || "About Our Hospital"}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </AnimatedSection>

          <div className="lg:col-span-6">
            <ImageReveal>
              <div className="group rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-xs">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F8FAFC]">
                  <Image
                    src={about.image || "/images/hospital-building.jpg"}
                    alt={about.imageAlt || "NALVIN HOSPITAL Facility"}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>
    ),

    specialties: () => (
      <section key="specialties" className="section bg-white border-b border-[#E5E7EB]">
        <div className="container-editorial">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow">{specialties.eyebrow}</span>
              <h2 className="section-title">{specialties.heading}</h2>
              <p className="section-copy">{specialties.description}</p>
            </div>
            <Link href="/departments" className="btn-outline shrink-0">
              <span>All Departments</span>
              <ArrowRight size={15} />
            </Link>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {departments.map((dept, index) => {
              const matchedCmsItem =
                specialties.items?.find((item) => item.id === dept.slug) ||
                specialties.items?.[index];
              const cmsCustomImage =
                matchedCmsItem?.image &&
                matchedCmsItem.image.startsWith("https://")
                  ? matchedCmsItem.image
                  : null;
              const deptImage =
                dept.image_url && dept.image_url.startsWith("https://")
                  ? dept.image_url
                  : cmsCustomImage || dept.image_url;

              return (
              <StaggerItem key={dept.id}>
                <Link
                  href="/departments"
                  className="editorial-card group overflow-hidden flex flex-col h-full"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#F8FAFC] overflow-hidden border-b border-[#E5E7EB]">
                    {deptImage ? (
                      <Image
                        src={deptImage}
                        alt={dept.image_alt || dept.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#147D85]">
                        <Stethoscope size={32} />
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                        0{index + 1} • {dept.tagline || "Orthopaedics"}
                      </span>
                      <h3 className="mt-2 text-xl font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                        {dept.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                        {dept.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-bold text-[#147D85]">
                      <span>Explore Department</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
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

    treatments: () => (
      <section key="treatments" className="section bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="container-editorial">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow">
                {layout.treatmentsEyebrow || "Confirmed Procedures"}
              </span>
              <h2 className="section-title">
                {layout.treatmentsHeading || "Orthopaedic Treatments"}
              </h2>
              <p className="section-copy">
                {layout.treatmentsDescription ||
                  "Evidence-based surgical and clinical care across our five confirmed orthopaedic specialities."}
              </p>
            </div>
            <Link href="/treatments" className="btn-teal shrink-0">
              <span>View All Treatments</span>
              <ArrowRight size={15} />
            </Link>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {treatments.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  href={`/treatments/${item.slug}`}
                  className="editorial-card p-6 flex flex-col justify-between group h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85] transition-colors duration-200 group-hover:bg-[#147D85] group-hover:text-white group-hover:border-[#147D85]">
                        <Stethoscope size={18} />
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-[#64748B] transition-transform duration-200 group-hover:text-[#147D85] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex flex-wrap gap-2">
                    {item.highlights.slice(0, 2).map((h) => (
                      <span
                        key={h}
                        className="rounded-md bg-[#F8FAFC] border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-semibold text-[#475569]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    ),

    facilities: () => {
      const displayFacilities =
        facilities.length > 0
          ? facilities.slice(0, 3).map((f) => ({
              id: f.id,
              title: f.title,
              category: f.category || "Hospital Infrastructure",
              desc: f.description || "",
              image: f.image_url || "/images/infrastructure-reception.jpg",
              imageAlt: f.image_alt || f.title,
            }))
          : cmsFacilities.items.slice(0, 3);

      return (
        <section key="facilities" className="section bg-white border-b border-[#E5E7EB]">
          <div className="container-editorial">
            <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="eyebrow">{cmsFacilities.eyebrow}</span>
                <h2 className="section-title">{cmsFacilities.heading}</h2>
                <p className="section-copy">{cmsFacilities.description}</p>
              </div>
              <Link href="/facilities" className="btn-outline shrink-0">
                <span>Explore Facilities</span>
                <ArrowRight size={15} />
              </Link>
            </AnimatedSection>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {displayFacilities.map((fac) => (
                <StaggerItem key={fac.id}>
                  <div className="editorial-card group overflow-hidden flex flex-col h-full">
                    <div className="relative aspect-[16/10] w-full bg-[#F8FAFC] border-b border-[#E5E7EB] overflow-hidden">
                      <Image
                        src={fac.image}
                        alt={fac.imageAlt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                        {fac.category}
                      </span>
                      <h3 className="mt-1.5 text-lg font-bold text-[#101E3A]">{fac.title}</h3>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">{fac.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      );
    },

    why_nalvin: () => (
      <section key="why_nalvin" className="section bg-[#F5FAFA] border-b border-[#E5E7EB]">
        <div className="container-editorial">
          <AnimatedSection className="max-w-2xl mb-12">
            <span className="eyebrow">{whyNalvin.eyebrow}</span>
            <h2 className="section-title">{whyNalvin.heading}</h2>
            <p className="section-copy">{whyNalvin.description}</p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyNalvin.advantages.map((pillar) => {
              const Icon = resolveWhyIcon(pillar.icon);
              return (
                <StaggerItem key={pillar.id}>
                  <div className="group rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-3 h-full hover:border-[#147D85] hover:shadow-sm transition-all duration-200">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85] transition-colors duration-200 group-hover:bg-[#147D85] group-hover:text-white group-hover:border-[#147D85]">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-lg font-bold text-[#101E3A]">{pillar.title}</h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{pillar.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    ),

    gallery: () => (
      <section key="gallery" className="section bg-white border-b border-[#E5E7EB]">
        <div className="container-editorial">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="eyebrow">{layout.galleryEyebrow || "Visual Archive"}</span>
              <h2 className="section-title">{layout.galleryHeading || "Hospital Gallery"}</h2>
            </div>
            <Link href="/gallery" className="btn-outline shrink-0">
              <Camera size={16} />
              <span>Open Full Gallery</span>
            </Link>
          </AnimatedSection>

          {galleryPreview.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {galleryPreview.map((img) => (
                <StaggerItem key={img.id}>
                  <Link href="/gallery" className="editorial-card overflow-hidden group block">
                    <div className="relative aspect-[4/3] w-full bg-[#F8FAFC] border-b border-[#E5E7EB] overflow-hidden">
                      <Image
                        src={img.public_url}
                        alt={img.alt_text || img.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                        {img.category}
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#101E3A]">{img.title}</p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <AnimatedSection>
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <p className="text-sm font-bold text-[#101E3A]">Hospital Photography Archive</p>
                  <p className="text-sm text-[#475569]">
                    Published photographs uploaded through the Admin Gallery appear here automatically.
                  </p>
                </div>
                <Link href="/gallery" className="btn-primary shrink-0">
                  <span>Visit Gallery</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>
    ),

    cta: () => (
      <section key="cta" className="section bg-white">
        <div className="container-editorial">
          <AnimatedSection>
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <span className="eyebrow">{cta.eyebrow}</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">{cta.heading}</h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {cta.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link href={cta.primaryBtnHref || "/contact"} className="btn-primary group">
                  <span>{cta.primaryBtnText || "Send an Enquiry"}</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link href={cta.secondaryBtnHref || "/treatments"} className="btn-outline">
                  <span>{cta.secondaryBtnText || "View Specialities"}</span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    ),
  };

  const orderedSections =
    layout?.sections && layout.sections.length > 0
      ? layout.sections
      : defaults.DEFAULT_HOMEPAGE_LAYOUT.sections;

  return (
    <div className="bg-white text-[#101E3A]">
      {orderedSections
        .filter((sec) => sec.visible !== false)
        .map((sec) => sectionRenderers[sec.key]?.() ?? null)}
    </div>
  );
}
