import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Award, CheckCircle2 } from "lucide-react";
import { getPublishedDoctorBySlug, getPublishedDoctors } from "@/lib/nalvin-data";

export const revalidate = 60;

export async function generateStaticParams() {
  const doctors = await getPublishedDoctors();
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = await getPublishedDoctorBySlug(slug);
  if (!doctor) return { title: "Doctor Profile | NALVIN HOSPITAL" };
  return {
    title: `${doctor.name} (${doctor.qualification}) | NALVIN HOSPITAL`,
    description: `${doctor.name}, ${doctor.qualification} at NALVIN HOSPITAL. Confirmed specialities: ${doctor.specialities.join(", ")}.`,
  };
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = await getPublishedDoctorBySlug(slug);
  if (!doctor) notFound();

  return (
    <div className="bg-white text-[#101E3A]">
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-12 lg:py-16">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#147D85] hover:text-[#101E3A] mb-8"
          >
            <ArrowLeft size={14} />
            <span>Back to Doctors</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/4] w-full rounded-xl border border-[#E8E5DC] bg-white p-8 flex items-center justify-center overflow-hidden">
                {doctor.image_url ? (
                  <Image
                    src={doctor.image_url}
                    alt={doctor.image_alt || doctor.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                ) : (
                  <div className="relative h-28 w-48">
                    <Image
                      src="/images/nalvin-hospital-logo.png"
                      alt="NALVIN HOSPITAL"
                      fill
                      priority
                      className="object-contain"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded bg-[#DCECE8] px-3 py-1 text-xs font-bold text-[#147D85]">
                <Award size={14} />
                <span>{doctor.qualification}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
                {doctor.name}
              </h1>
              {doctor.bio && (
                <p className="text-base sm:text-lg text-[#26354A] leading-relaxed max-w-2xl">
                  {doctor.bio}
                </p>
              )}
              <div className="pt-2">
                <Link href="/contact" className="btn-primary">
                  <span>Send an Enquiry</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-editorial max-w-4xl">
          <span className="eyebrow">Confirmed Clinical Scope</span>
          <h2 className="section-title">Orthopaedic Specialities</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {doctor.specialities.map((spec) => (
              <div
                key={spec}
                className="flex items-center gap-3 rounded-lg border border-[#E8E5DC] bg-[#F7F5EF]/60 p-5"
              >
                <CheckCircle2 size={18} className="text-[#42B89A] shrink-0" />
                <span className="text-base font-bold text-[#101E3A]">{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
