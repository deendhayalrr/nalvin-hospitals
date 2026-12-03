import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Stethoscope } from "lucide-react";
import {
  getPublishedDepartmentBySlug,
  getPublishedDepartments,
  getPublishedTreatments,
} from "@/lib/nalvin-data";

export const revalidate = 60;

export async function generateStaticParams() {
  const departments = await getPublishedDepartments();
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dept = await getPublishedDepartmentBySlug(slug);
  if (!dept) return { title: "Department | NALVIN HOSPITAL" };
  return {
    title: `${dept.name} | NALVIN HOSPITAL`,
    description: dept.description || `${dept.name} at NALVIN HOSPITAL.`,
  };
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [dept, allTreatments] = await Promise.all([
    getPublishedDepartmentBySlug(slug),
    getPublishedTreatments(),
  ]);
  if (!dept) notFound();

  const relatedTreatments = allTreatments.filter((t) => t.department_id === dept.id);
  const displayedTreatments = relatedTreatments.length > 0 ? relatedTreatments : allTreatments;

  return (
    <div className="bg-white text-[#101E3A]">
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-14 lg:py-20">
          <Link
            href="/departments"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#147D85] hover:text-[#101E3A] mb-8"
          >
            <ArrowLeft size={14} />
            <span>All Departments</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="eyebrow">{dept.tagline || "Orthopaedic Department"}</span>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
                {dept.name}
              </h1>
              <p className="text-base sm:text-lg text-[#26354A] leading-relaxed max-w-2xl">
                {dept.description}
              </p>
              <Link href="/contact" className="btn-primary">
                <span>Send Department Enquiry</span>
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="lg:col-span-5">
              {dept.image_url && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E8E5DC] bg-[#DCECE8]">
                  <Image
                    src={dept.image_url}
                    alt={dept.image_alt || dept.name}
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

      <section className="section bg-white">
        <div className="container-editorial">
          <span className="eyebrow">Procedures &amp; Care</span>
          <h2 className="section-title">Related Treatments</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedTreatments.map((t) => (
              <Link
                key={t.id}
                href={`/treatments/${t.slug}`}
                className="editorial-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#DCECE8] text-[#147D85] mb-4">
                    <Stethoscope size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#26354A] leading-relaxed">{t.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E8E5DC] flex items-center justify-between text-xs font-bold text-[#147D85]">
                  <span>View Treatment</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
