import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck, Stethoscope } from "lucide-react";
import { getPublishedDoctors, getPublishedFacilities } from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About Hospital | NALVIN HOSPITAL – CARE • COMPASSION • CURE",
  description:
    "Learn about NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic trauma, arthroscopic, and joint replacement care led by Dr. M. Venkatesh (MS Ortho).",
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    title: "About NALVIN HOSPITAL",
    description:
      "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic and trauma care led by Dr. M. Venkatesh (MS Ortho).",
    url: `${siteUrl}/about`,
    images: [{ url: "/images/nalvin-hospital-logo.png", width: 1200, height: 630, alt: "NALVIN HOSPITAL" }],
  },
};

export default async function AboutPage() {
  const [doctors, facilities] = await Promise.all([
    getPublishedDoctors(),
    getPublishedFacilities(),
  ]);
  const leadDoctor = doctors.find((d) => d.is_featured) || doctors[0];

  return (
    <div className="bg-white text-[#101E3A]">
      {/* Editorial Header */}
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="eyebrow">About NALVIN HOSPITAL</span>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A] leading-[1.1]">
                CARE • COMPASSION • CURE
              </h1>
              <p className="text-base sm:text-lg text-[#26354A] leading-relaxed max-w-2xl">
                NALVIN HOSPITAL is a dedicated orthopaedic healthcare institution focused on ethical clinical assessment, surgical precision, and attentive patient recovery.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#E8E5DC] bg-white p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#DCECE8]">
                  <Image
                    src="/images/hospital-building.jpg"
                    alt="NALVIN HOSPITAL Infrastructure"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story & Motto */}
      <section className="section bg-white border-b border-[#E8E5DC]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow">Our Commitment</span>
              <h2 className="section-title">Orthopaedic Care Guided by Integrity</h2>
              <blockquote className="rounded-lg border-l-4 border-[#147D85] bg-[#F7F5EF] p-5 text-sm font-semibold text-[#101E3A]">
                &ldquo;CARE • COMPASSION • CURE — clear communication, clinical safety, and dedicated orthopaedic care.&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-[#26354A] leading-relaxed">
              <p>
                At NALVIN HOSPITAL, every patient is treated with dignity, patience, and transparent clinical guidance. Our focus is exclusively on providing dependable orthopaedic evaluation and surgical treatment without unnecessary complexity.
              </p>
              <p>
                Led by <strong className="text-[#101E3A]">Dr. M. Venkatesh (MS Ortho)</strong>, our clinical practice spans five confirmed orthopaedic specialities: Orthopaedic Trauma Surgery, Knee Arthroscopic Surgery, Shoulder Arthroscopic Surgery, Hip Replacement Surgery, and Knee Replacement Surgery.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {[
                  { title: "Care", desc: "Attentive clinical support for every patient.", icon: HeartHandshake },
                  { title: "Compassion", desc: "Respectful communication with patients and families.", icon: ShieldCheck },
                  { title: "Cure", desc: "Focused orthopaedic precision for restoring mobility.", icon: Stethoscope },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-lg border border-[#E8E5DC] bg-[#F7F5EF]/60 p-5">
                      <Icon size={18} className="text-[#147D85]" />
                      <h3 className="mt-3 text-base font-bold text-[#101E3A]">{item.title}</h3>
                      <p className="mt-1 text-xs text-[#26354A] leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Doctor Overview */}
      {leadDoctor && (
        <section className="section bg-[#F7F5EF] border-b border-[#E8E5DC]">
          <div className="container-editorial">
            <div className="rounded-xl border border-[#E8E5DC] bg-white p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="eyebrow">Medical Leadership</span>
                <h2 className="text-3xl font-bold text-[#101E3A]">
                  {leadDoctor.name} ({leadDoctor.qualification})
                </h2>
                <p className="text-sm sm:text-base text-[#26354A] leading-relaxed">
                  {leadDoctor.bio}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {leadDoctor.specialities.map((spec) => (
                    <div key={spec} className="flex items-center gap-2 text-sm font-semibold text-[#101E3A]">
                      <CheckCircle2 size={15} className="text-[#42B89A] shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <Link href={`/doctors/${leadDoctor.slug}`} className="btn-primary">
                  <span>View Doctor Profile</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Facilities Preview */}
      <section className="section bg-white">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow">Clinical Environment</span>
              <h2 className="section-title">Hospital Facilities</h2>
            </div>
            <Link href="/facilities" className="btn-outline shrink-0">
              <span>All Facilities</span>
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.slice(0, 3).map((fac) => (
              <div key={fac.id} className="editorial-card overflow-hidden">
                {fac.image_url && (
                  <div className="relative aspect-[16/10] w-full bg-[#DCECE8]">
                    <Image
                      src={fac.image_url}
                      alt={fac.image_alt || fac.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#101E3A]">{fac.title}</h3>
                  <p className="mt-2 text-sm text-[#26354A] leading-relaxed">{fac.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
