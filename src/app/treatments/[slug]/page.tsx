import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  HeartHandshake,
  ShieldCheck,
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
import {
  getPublishedDepartments,
  getPublishedPrimaryDoctor,
  getPublishedTreatmentBySlug,
  getPublishedTreatments,
  resolvePlacementImage,
} from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

export async function generateStaticParams() {
  const treatments = await getPublishedTreatments();
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await getPublishedTreatmentBySlug(slug);
  if (!treatment) return { title: "Treatment | NALVIN HOSPITAL" };
  const title = `${treatment.title} | NALVIN HOSPITAL`;
  const description = treatment.summary || `${treatment.title} at NALVIN HOSPITAL.`;
  const detailImage = resolvePlacementImage(
    "treatment-detail",
    treatment.slug,
    treatment.image_url
  );
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/treatments/${treatment.slug}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/treatments/${treatment.slug}`,
      images: detailImage
        ? [{ url: detailImage, alt: treatment.image_alt || treatment.title }]
        : undefined,
    },
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [treatment, allTreatments, allDepartments, leadDoctor] = await Promise.all([
    getPublishedTreatmentBySlug(slug),
    getPublishedTreatments(),
    getPublishedDepartments(),
    getPublishedPrimaryDoctor(),
  ]);

  if (!treatment) notFound();

  const relatedDepartment = treatment.department_id
    ? allDepartments.find((d) => d.id === treatment.department_id)
    : allDepartments.find((d) => {
        const dSlug = d.slug.toLowerCase();
        const tSlug = treatment.slug.toLowerCase();
        if (dSlug.includes("trauma") && tSlug.includes("trauma")) return true;
        if (dSlug.includes("arthroscop") && tSlug.includes("arthroscop")) return true;
        if (dSlug.includes("replacement") && tSlug.includes("replacement")) return true;
        return false;
      });

  const otherTreatments = allTreatments.filter((t) => t.id !== treatment.id).slice(0, 3);
  const detailImg = resolvePlacementImage(
    "treatment-detail",
    treatment.slug,
    treatment.image_url
  );

  const infoPanels = [
    {
      icon: Stethoscope,
      title: "What the Procedure Involves",
      desc:
        treatment.summary ||
        `${treatment.title} focuses on structured orthopaedic evaluation and surgical care tailored to the affected joint or bone.`,
    },
    {
      icon: ClipboardList,
      title: "General Clinical Evaluation",
      desc: "Each consultation begins with reviewing symptoms, joint mobility, and relevant clinical history before recommending care.",
    },
    {
      icon: ShieldCheck,
      title: "Treatment Considerations",
      desc: "Conservative and surgical options are discussed transparently so patients understand every step of their care plan.",
    },
    {
      icon: HeartHandshake,
      title: "Recovery & Follow-Up Guidance",
      desc: "Post-operative follow-up appointments and general recovery guidance are provided according to the clinical team's advice.",
    },
  ];

  return (
    <div className="bg-white text-[#102344]">
      <AboutScrollProgress />

      {/* A. TREATMENT HERO */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-8 sm:py-12 lg:py-14">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-1.5 text-[12px] sm:text-[13px] font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#087F83] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} />
              <Link href="/treatments" className="hover:text-[#087F83] transition-colors">
                Treatments
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#102344] font-semibold">{treatment.title}</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <AnimatedSection immediate delay={0.04}>
                <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  {relatedDepartment?.name || "Orthopaedic Speciality"}
                </span>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-[2.125rem] sm:text-[2.75rem] lg:text-[3.15rem] font-bold tracking-tight text-[#102344] leading-[1.08] text-balance">
                  {treatment.title}
                </h1>
              </AnimatedSection>

              {treatment.summary && (
                <AnimatedSection immediate delay={0.14}>
                  <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.7] max-w-[54ch]">
                    {treatment.summary}
                  </p>
                </AnimatedSection>
              )}

              <AnimatedSection immediate delay={0.2}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                  <Link
                    href={`/contact?treatment=${treatment.slug}`}
                    className="btn-primary group justify-center min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Enquire About This Treatment</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href="/treatments"
                    className="btn-outline justify-center min-h-[44px] w-full sm:w-auto"
                  >
                    <span>All Treatments</span>
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-6">
              <PerspectiveImageFrame immediate delay={0.1} maxTilt={3}>
                <div className="group rounded-2xl border border-[#E2E8F0] bg-[#F7F9FA] p-2.5 sm:p-3 shadow-sm">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                    {detailImg ? (
                      <Image
                        src={detailImg}
                        alt={treatment.image_alt || treatment.title}
                        fill
                        priority
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#F7F9FA] text-[#087F83]">
                        <Stethoscope size={36} />
                      </div>
                    )}
                  </div>
                </div>
              </PerspectiveImageFrame>
            </div>
          </div>
        </div>
      </section>

      {/* B. CLINICAL OVERVIEW (BALANCED TWO-COLUMN LAYOUT) */}
      <section className="bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <AnimatedSection className="lg:col-span-7 space-y-4">
            <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
              Clinical Overview
            </span>
            <h2 className="text-[1.6875rem] sm:text-[2rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
              About {treatment.title}
            </h2>
            {(treatment.description || treatment.summary) && (
              <p className="text-base text-[#475569] leading-[1.75] max-w-[62ch]">
                {treatment.description || treatment.summary}
              </p>
            )}

            {relatedDepartment && (
              <Link
                href="/departments"
                className="group mt-3 flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5 hover:border-[#087F83] hover:shadow-xs transition-all duration-200"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F9FA] border border-[#E2E8F0] text-[#087F83] shrink-0">
                    <Building2 size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                      Clinical Department
                    </p>
                    <p className="text-base font-bold text-[#102344] truncate group-hover:text-[#087F83] transition-colors">
                      {relatedDepartment.name}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#64748B] shrink-0 group-hover:text-[#087F83] transition-colors"
                />
              </Link>
            )}
          </AnimatedSection>

          <div className="lg:col-span-5 space-y-4">
            <AnimatedSection delay={0.06} className="space-y-3">
              <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                Key Care Focus
              </span>
              {treatment.highlights.length > 0 ? (
                <StaggerContainer className="space-y-2.5">
                  {treatment.highlights.map((h) => (
                    <StaggerItem key={h}>
                      <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5">
                        <CheckCircle2 size={17} className="text-[#42B89A] shrink-0" />
                        <span className="text-sm font-semibold text-[#102344]">{h}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              ) : (
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 flex items-center gap-3">
                  <Activity size={18} className="text-[#087F83] shrink-0" />
                  <span className="text-sm font-semibold text-[#102344]">
                    Structured Orthopaedic Assessment &amp; Follow-Up
                  </span>
                </div>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* C. TREATMENT INFORMATION */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-10 sm:py-14 lg:py-16 space-y-6 sm:space-y-8">
          <AnimatedSection className="max-w-2xl space-y-2">
            <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
              Patient Information
            </span>
            <h2 className="text-[1.6875rem] sm:text-[2rem] lg:text-[2.25rem] font-bold tracking-tight text-[#102344] leading-[1.15]">
              Understanding {treatment.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              General clinical context to help patients prepare for orthopaedic consultation.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {infoPanels.map((panel) => {
              const Icon = panel.icon;
              return (
                <StaggerItem key={panel.title}>
                  <div className="h-full rounded-xl border border-[#E2E8F0] bg-[#F7F9FA] p-5 sm:p-6 space-y-2.5">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-[#E2E8F0] text-[#087F83]">
                      <Icon size={17} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#102344]">
                      {panel.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-[1.65]">{panel.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* D. DOCTOR CONNECTION */}
      {leadDoctor && (
        <section className="bg-[#F7F9FA] border-b border-[#E2E8F0]">
          <div className="container-editorial py-10 sm:py-14">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="md:col-span-3">
                <ParallaxAccent offset={5}>
                  <PerspectiveImageFrame delay={0.06} maxTilt={2.4}>
                    <div className="mx-auto max-w-[200px] md:max-w-none overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F9FA]">
                      <div
                        className={`relative w-full overflow-hidden ${
                          leadDoctor.image_url
                            ? "aspect-[4/4] md:aspect-[4/5]"
                            : "py-8 px-4"
                        }`}
                      >
                        {leadDoctor.image_url ? (
                          <Image
                            src={leadDoctor.image_url}
                            alt={leadDoctor.image_alt || leadDoctor.name}
                            fill
                            className="object-cover object-top"
                            sizes="(max-width: 768px) 200px, 22vw"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center text-center">
                            <Stethoscope size={24} className="text-[#087F83]" />
                            <p className="mt-2 text-sm font-bold text-[#102344]">
                              {leadDoctor.name}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </PerspectiveImageFrame>
                </ParallaxAccent>
              </div>

              <AnimatedSection className="md:col-span-9 space-y-3">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  Specialist Oversight
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#102344]">
                    {leadDoctor.name}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F7F9FA] border border-[#087F83]/25 px-2.5 py-0.5 text-xs font-bold text-[#087F83]">
                    <Award size={13} />
                    <span>{leadDoctor.qualification}</span>
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#475569] leading-[1.7] max-w-[64ch]">
                  {treatment.title} care at Nalvin Hospital is led by {leadDoctor.name} (
                  {leadDoctor.qualification}), Founder of Nalvin Hospital.
                </p>
                <div className="pt-1">
                  <Link
                    href="/about#meet-our-doctor"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#087F83] hover:text-[#102344] transition-colors"
                  >
                    <span>Meet Our Doctor</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      )}

      {/* E. RELATED TREATMENTS */}
      {otherTreatments.length > 0 && (
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="container-editorial py-10 sm:py-14 lg:py-16 space-y-6">
            <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  Explore More
                </span>
                <h2 className="text-[1.6875rem] sm:text-[2rem] font-bold text-[#102344]">
                  Other Orthopaedic Specialities
                </h2>
              </div>
              <Link
                href="/treatments"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#087F83] hover:text-[#102344] transition-colors"
              >
                <span>View All Treatments</span>
                <ArrowRight size={14} />
              </Link>
            </AnimatedSection>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherTreatments.map((r) => (
                <StaggerItem key={r.id}>
                  <Link
                    href={`/treatments/${r.slug}`}
                    className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F9FA] flex flex-col justify-between h-full hover:bg-white hover:border-[#087F83] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full bg-white overflow-hidden border-b border-[#E2E8F0]">
                        <Image
                          src={resolvePlacementImage("treatments-listing", r.slug, r.image_url)}
                          alt={r.image_alt || r.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <h3 className="text-lg font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                          {r.title}
                        </h3>
                        {r.summary && (
                          <p className="text-sm text-[#475569] leading-[1.6]">{r.summary}</p>
                        )}
                      </div>
                    </div>
                    <div className="mx-5 mb-5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-bold text-[#087F83]">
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
      )}

      {/* F. ENQUIRY SECTION */}
      <section className="bg-white">
        <div className="container-editorial py-10 sm:py-14">
          <AnimatedSection>
            <div className="rounded-2xl bg-[#102344] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#42B89A]">
                  Patient Enquiries
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold !text-white">
                  Enquire About {treatment.title}
                </h2>
                <p className="text-sm sm:text-base text-white/85 leading-[1.7]">
                  Reach out to NALVIN HOSPITAL for consultation and general treatment information.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href={`/contact?treatment=${treatment.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#087F83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06696C] transition-colors min-h-[44px] w-full sm:w-auto group"
                >
                  <span>Enquire About This Treatment</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/treatments"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors min-h-[44px] w-full sm:w-auto"
                >
                  <span>All Treatments</span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
