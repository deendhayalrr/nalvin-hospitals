import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  Stethoscope,
} from "lucide-react";
import AnimatedSection, {
  ImageReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import {
  getPublishedDepartments,
  getPublishedPrimaryDoctor,
  getPublishedTreatmentBySlug,
  getPublishedTreatments,
} from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamic = "force-dynamic";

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
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/treatments/${treatment.slug}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/treatments/${treatment.slug}`,
      images: treatment.image_url
        ? [{ url: treatment.image_url, alt: treatment.image_alt || treatment.title }]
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
    : undefined;
  const otherTreatments = allTreatments.filter((t) => t.slug !== treatment.slug).slice(0, 3);

  return (
    <div className="bg-white text-[#101E3A]">
      {/* TREATMENT HERO */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="container-editorial py-12 lg:py-16">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#147D85] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} />
              <Link href="/treatments" className="hover:text-[#147D85] transition-colors">
                Treatments
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#101E3A] font-semibold">{treatment.title}</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <AnimatedSection immediate delay={0.04}>
                <span className="eyebrow">Orthopaedic Treatment</span>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101E3A] leading-[1.1] max-w-[18ch] text-balance">
                  {treatment.title}
                </h1>
              </AnimatedSection>
              {treatment.summary && (
                <AnimatedSection immediate delay={0.14}>
                  <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[56ch]">
                    {treatment.summary}
                  </p>
                </AnimatedSection>
              )}
              <AnimatedSection immediate delay={0.2}>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link href="/contact" className="btn-primary group">
                    <span>Enquire About This Treatment</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link href="/treatments" className="btn-outline">
                    <span>All Treatments</span>
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-5">
              <ImageReveal immediate delay={0.1}>
                <div className="group rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3 shadow-xs">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                    {treatment.image_url ? (
                      <Image
                        src={treatment.image_url}
                        alt={treatment.image_alt || treatment.title}
                        fill
                        priority
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#F5FAFA] text-[#147D85]">
                        <Stethoscope size={36} />
                      </div>
                    )}
                  </div>
                </div>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CLINICAL OVERVIEW & HIGHLIGHTS */}
      <section className="section bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <AnimatedSection className="lg:col-span-7 space-y-5">
            <span className="eyebrow">Clinical Overview</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101E3A]">
              About {treatment.title}
            </h2>
            {(treatment.description || treatment.summary) && (
              <p className="text-base text-[#475569] leading-[1.8] max-w-[62ch]">
                {treatment.description || treatment.summary}
              </p>
            )}

            {/* Related Department Card (only when actual relationship exists) */}
            {relatedDepartment && (
              <Link
                href="/departments"
                className="group mt-4 flex items-center justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-white p-5 hover:border-[#147D85] hover:shadow-xs transition-all duration-200"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85] shrink-0">
                    <Building2 size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                      Related Department
                    </p>
                    <p className="text-base font-bold text-[#101E3A] truncate group-hover:text-[#147D85] transition-colors">
                      {relatedDepartment.name}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#64748B] shrink-0 group-hover:text-[#147D85] transition-colors"
                />
              </Link>
            )}
          </AnimatedSection>

          <div className="lg:col-span-5 space-y-5">
            {treatment.highlights.length > 0 && (
              <AnimatedSection delay={0.08} className="space-y-4">
                <span className="eyebrow">Key Care Focus</span>
                <StaggerContainer className="space-y-3">
                  {treatment.highlights.map((h) => (
                    <StaggerItem key={h}>
                      <div className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3.5">
                        <CheckCircle2 size={17} className="text-[#42B89A] shrink-0" />
                        <span className="text-sm font-semibold text-[#101E3A]">{h}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </AnimatedSection>
            )}

            {leadDoctor && (
              <AnimatedSection delay={0.14}>
                <div className="rounded-xl border border-[#E5E7EB] bg-[#F5FAFA] p-5 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-md bg-white border border-[#E5E7EB] px-2.5 py-1 text-xs font-bold text-[#147D85]">
                    <Award size={13} />
                    <span>{leadDoctor.qualification}</span>
                  </div>
                  <p className="text-lg font-bold text-[#101E3A]">{leadDoctor.name}</p>
                  {leadDoctor.bio && (
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {leadDoctor.bio}
                    </p>
                  )}
                  <Link
                    href="/about#meet-our-doctor"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#147D85] hover:text-[#101E3A] transition-colors"
                  >
                    <span>Meet Our Doctor</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </AnimatedSection>
            )}
          </div>
        </div>
      </section>

      {/* OTHER TREATMENTS */}
      {otherTreatments.length > 0 && (
        <section className="section bg-white border-b border-[#E5E7EB]">
          <div className="container-editorial">
            <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="space-y-1.5">
                <span className="eyebrow">Explore More</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">
                  Other Orthopaedic Specialities
                </h2>
              </div>
              <Link
                href="/treatments"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#147D85] hover:text-[#101E3A] transition-colors"
              >
                <span>View All Treatments</span>
                <ArrowRight size={14} />
              </Link>
            </AnimatedSection>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherTreatments.map((r) => (
                <StaggerItem key={r.id}>
                  <Link
                    href={`/treatments/${r.slug}`}
                    className="editorial-card group p-6 flex flex-col justify-between h-full bg-white hover:shadow-md transition-all duration-300"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                        {r.title}
                      </h3>
                      {r.summary && (
                        <p className="mt-2 text-sm text-[#475569] leading-relaxed">{r.summary}</p>
                      )}
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-bold text-[#147D85]">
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

      {/* CONTACT CTA */}
      <section className="section bg-white">
        <div className="container-editorial">
          <AnimatedSection>
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-2.5">
                <span className="eyebrow">Patient Enquiries</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">
                  Enquire About {treatment.title}
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Reach out to NALVIN HOSPITAL for consultation and treatment information.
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
