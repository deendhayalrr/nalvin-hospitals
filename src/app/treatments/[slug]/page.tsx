import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  getPublishedTreatmentBySlug,
  getPublishedTreatments,
} from "@/lib/nalvin-data";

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
  return {
    title: `${treatment.title} | NALVIN HOSPITAL`,
    description: treatment.summary || `${treatment.title} at NALVIN HOSPITAL.`,
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [treatment, allTreatments] = await Promise.all([
    getPublishedTreatmentBySlug(slug),
    getPublishedTreatments(),
  ]);
  if (!treatment) notFound();

  const related = allTreatments.filter((t) => t.slug !== treatment.slug).slice(0, 3);

  return (
    <div className="bg-white text-[#101E3A]">
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-14 lg:py-20">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#147D85] hover:text-[#101E3A] mb-8"
          >
            <ArrowLeft size={14} />
            <span>All Treatments</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="eyebrow">Orthopaedic Treatment</span>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
                {treatment.title}
              </h1>
              {treatment.summary && (
                <p className="text-base sm:text-lg text-[#26354A] leading-relaxed max-w-2xl">
                  {treatment.summary}
                </p>
              )}
              <Link href="/contact" className="btn-primary">
                <span>Enquire About This Treatment</span>
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="lg:col-span-5">
              {treatment.image_url && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E8E5DC] bg-[#DCECE8]">
                  <Image
                    src={treatment.image_url}
                    alt={treatment.image_alt || treatment.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white border-b border-[#E8E5DC]">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <span className="eyebrow">Clinical Overview</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">
              About {treatment.title}
            </h2>
            <p className="text-base text-[#26354A] leading-relaxed">
              {treatment.description || treatment.summary}
            </p>
            <div className="rounded-lg border border-[#E8E5DC] bg-[#F7F5EF] p-5 text-sm text-[#26354A]">
              All orthopaedic evaluations and surgical care at NALVIN HOSPITAL are led by{" "}
              <strong className="text-[#101E3A]">Dr. M. Venkatesh (MS Ortho)</strong>.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-[#101E3A]">Key Care Focus</h3>
            <div className="space-y-3">
              {treatment.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-center gap-3 rounded-lg border border-[#E8E5DC] bg-white p-4"
                >
                  <CheckCircle2 size={17} className="text-[#42B89A] shrink-0" />
                  <span className="text-sm font-semibold text-[#101E3A]">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-[#F7F5EF]">
          <div className="container-editorial">
            <h2 className="text-2xl font-bold text-[#101E3A] mb-6">
              Other Orthopaedic Specialities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/treatments/${r.slug}`}
                  className="editorial-card p-6 flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#101E3A] group-hover:text-[#147D85]">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#26354A]">{r.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E8E5DC] flex items-center justify-between text-xs font-bold text-[#147D85]">
                    <span>Explore</span>
                    <ArrowRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
