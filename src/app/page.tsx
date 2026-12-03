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
import {
  getPublishedDepartments,
  getPublishedDoctors,
  getPublishedFacilities,
  getPublishedTreatments,
} from "@/lib/nalvin-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { GalleryImage } from "@/types/gallery";

export const revalidate = 60;

export default async function HomePage() {
  const [doctors, departments, treatments, facilities] = await Promise.all([
    getPublishedDoctors(),
    getPublishedDepartments(),
    getPublishedTreatments(),
    getPublishedFacilities(),
  ]);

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
      // Fallback to empty preview when Supabase is not yet connected
    }
  }

  const featuredDoctor = doctors.find((d) => d.is_featured) || doctors[0];

  return (
    <div className="bg-white text-[#101E3A]">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Typography */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 border border-[#E8E5DC] bg-white px-4 py-1.5 rounded-md">
                <span className="h-2 w-2 rounded-full bg-[#42B89A]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#147D85]">
                  CARE • COMPASSION • CURE
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#101E3A] leading-[1.08]">
                Focused Orthopaedic &amp; Trauma Care Built on Trust.
              </h1>

              <p className="text-base sm:text-lg text-[#26354A] leading-relaxed max-w-2xl">
                NALVIN HOSPITAL delivers dedicated orthopaedic trauma, arthroscopic, and joint replacement care led by{" "}
                <strong className="font-semibold text-[#101E3A]">
                  {featuredDoctor?.name || "Dr. M. Venkatesh"} ({featuredDoctor?.qualification || "MS Ortho"})
                </strong>
                . Every consultation is guided by clinical precision, clear communication, and patient comfort.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="/treatments" className="btn-primary">
                  <span>Explore Treatments</span>
                  <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="btn-outline">
                  <span>Send an Enquiry</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              {/* Verified Key Pillars Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E8E5DC]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#147D85]">
                    Lead Specialist
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#101E3A]">
                    Dr. M. Venkatesh, MS Ortho
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#147D85]">
                    Core Focus
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#101E3A]">
                    Trauma, Arthroscopy &amp; Joint Care
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#147D85]">
                    Our Promise
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#101E3A]">
                    Care • Compassion • Cure
                  </p>
                </div>
              </div>
            </div>

            {/* Right Framed Architectural Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl border border-[#E8E5DC] bg-white p-3 shadow-sm">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#DCECE8]">
                  <Image
                    src="/images/hero-clinic.jpg"
                    alt="NALVIN HOSPITAL Clinical Environment"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 py-1.5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      NALVIN HOSPITAL
                    </p>
                    <p className="text-sm font-semibold text-[#101E3A]">
                      Orthopaedic &amp; Joint Care
                    </p>
                  </div>
                  <Link
                    href="/doctors"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#101E3A] hover:text-[#147D85] transition-colors"
                  >
                    <span>Meet Our Doctor</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DR. M. VENKATESH INTRODUCTION */}
      {featuredDoctor && (
        <section className="section bg-white border-b border-[#E8E5DC]">
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#E8E5DC] bg-[#F7F5EF] p-8 flex flex-col justify-between min-h-[340px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#147D85]">
                      Medical Leadership
                    </span>
                    <Award size={18} className="text-[#C59B62]" />
                  </div>

                  <div className="my-8 flex items-center gap-5">
                    {featuredDoctor.image_url ? (
                      <div className="relative h-24 w-24 overflow-hidden rounded-lg border border-[#E8E5DC] bg-white shrink-0">
                        <Image
                          src={featuredDoctor.image_url}
                          alt={featuredDoctor.image_alt || featuredDoctor.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-24 w-24 items-center justify-center rounded-lg border border-[#E8E5DC] bg-white p-3 shrink-0">
                        <div className="relative h-full w-full">
                          <Image
                            src="/images/nalvin-hospital-logo.png"
                            alt="NALVIN HOSPITAL"
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                    )}
                    <div>
                      <h2 className="text-2xl font-bold text-[#101E3A]">
                        {featuredDoctor.name}
                      </h2>
                      <p className="mt-1 inline-block rounded bg-[#DCECE8] px-2.5 py-0.5 text-xs font-bold text-[#147D85]">
                        {featuredDoctor.qualification}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E8E5DC] flex items-center justify-between text-xs font-semibold text-[#26354A]">
                    <span>Confirmed Orthopaedic Specialities</span>
                    <Link
                      href={`/doctors/${featuredDoctor.slug}`}
                      className="inline-flex items-center gap-1 text-[#147D85] hover:text-[#101E3A]"
                    >
                      <span>View Profile</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <span className="eyebrow">Orthopaedic Specialist</span>
                <h2 className="section-title">
                  {featuredDoctor.name} — {featuredDoctor.qualification}
                </h2>
                <p className="section-copy">
                  {featuredDoctor.bio ||
                    "Dr. M. Venkatesh (MS Ortho) leads orthopaedic surgical and clinical care at NALVIN HOSPITAL, offering structured evaluation and surgical expertise across five confirmed orthopaedic specialities."}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {featuredDoctor.specialities.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-center gap-3 rounded-lg border border-[#E8E5DC] bg-[#F7F5EF]/60 px-4 py-3"
                    >
                      <CheckCircle2 size={16} className="text-[#42B89A] shrink-0" />
                      <span className="text-sm font-semibold text-[#101E3A]">{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={`/doctors/${featuredDoctor.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#147D85] hover:text-[#101E3A] transition-colors"
                  >
                    <span>Read Full Doctor Profile</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. ORTHOPAEDIC DEPARTMENTS & SPECIALITY SHOWCASE */}
      <section className="section bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow">Clinical Departments</span>
              <h2 className="section-title">Specialized Orthopaedic Care</h2>
              <p className="section-copy">
                Structured departments focused on orthopaedic trauma, arthroscopic joint procedures, and joint replacement surgery.
              </p>
            </div>
            <Link href="/departments" className="btn-outline shrink-0">
              <span>All Departments</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <Link
                key={dept.id}
                href={`/departments/${dept.slug}`}
                className="editorial-card group overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full bg-[#DCECE8] overflow-hidden">
                  {dept.image_url ? (
                    <Image
                      src={dept.image_url}
                      alt={dept.image_alt || dept.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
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
                    <p className="mt-2 text-sm text-[#26354A] leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E8E5DC] flex items-center justify-between text-xs font-bold text-[#101E3A]">
                    <span>Explore Department</span>
                    <ArrowRight size={14} className="text-[#147D85]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TREATMENT HIGHLIGHTS */}
      <section className="section bg-white border-b border-[#E8E5DC]">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow">Confirmed Procedures</span>
              <h2 className="section-title">Orthopaedic Treatments</h2>
              <p className="section-copy">
                Evidence-based surgical and clinical care across our five confirmed orthopaedic specialities.
              </p>
            </div>
            <Link href="/treatments" className="btn-teal shrink-0">
              <span>View All Treatments</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {treatments.map((item) => (
              <Link
                key={item.id}
                href={`/treatments/${item.slug}`}
                className="editorial-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#DCECE8] text-[#147D85]">
                      <Stethoscope size={18} />
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-[#26354A]/40 group-hover:text-[#147D85] transition-colors"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#26354A] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E8E5DC] flex flex-wrap gap-2">
                  {item.highlights.slice(0, 2).map((h) => (
                    <span
                      key={h}
                      className="rounded bg-[#F7F5EF] px-2.5 py-1 text-[11px] font-semibold text-[#26354A]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOSPITAL INFRASTRUCTURE & FACILITIES */}
      <section className="section bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow">Hospital Environment</span>
              <h2 className="section-title">Infrastructure &amp; Facilities</h2>
              <p className="section-copy">
                Clean, organized clinical spaces built around patient safety, hygiene, and attentive care.
              </p>
            </div>
            <Link href="/facilities" className="btn-outline shrink-0">
              <span>Explore Facilities</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.slice(0, 3).map((fac) => (
              <div
                key={fac.id}
                className="editorial-card overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full bg-[#DCECE8]">
                  {fac.image_url ? (
                    <Image
                      src={fac.image_url}
                      alt={fac.image_alt || fac.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#147D85]">
                      <Building2 size={32} />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  {fac.category && (
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      {fac.category}
                    </span>
                  )}
                  <h3 className="mt-1.5 text-lg font-bold text-[#101E3A]">{fac.title}</h3>
                  <p className="mt-2 text-sm text-[#26354A] leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE NALVIN HOSPITAL */}
      <section className="section bg-[#101E3A] text-white">
        <div className="container-editorial">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#42B89A]">
              Our Principles
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              CARE • COMPASSION • CURE
            </h2>
            <p className="mt-3 text-base text-[#DCECE8]/85 leading-relaxed">
              Every aspect of NALVIN HOSPITAL is structured around ethical clinical judgement, clear communication, and patient dignity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Dedicated Orthopaedic Focus",
                desc: "Focused care in trauma, knee and shoulder arthroscopy, and hip and knee replacement.",
                icon: Stethoscope,
              },
              {
                title: "Transparent Guidance",
                desc: "Honest clinical evaluations with clear explanation of every treatment step.",
                icon: ShieldCheck,
              },
              {
                title: "Compassionate Support",
                desc: "Respectful, attentive care for patients and families throughout recovery.",
                icon: HeartHandshake,
              },
              {
                title: "Clinical Hygiene Standards",
                desc: "Structured sterilization and safety workflows across clinical spaces.",
                icon: Building2,
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-white/15 bg-white/5 p-6 space-y-3"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#147D85] text-white">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="text-sm text-[#DCECE8]/80 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW & CONTACT CTA */}
      <section className="section bg-white">
        <div className="container-editorial space-y-16">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <span className="eyebrow">Visual Archive</span>
                <h2 className="section-title">Hospital Gallery</h2>
              </div>
              <Link href="/gallery" className="btn-outline shrink-0">
                <Camera size={16} />
                <span>Open Full Gallery</span>
              </Link>
            </div>

            {galleryPreview.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {galleryPreview.map((img) => (
                  <Link
                    key={img.id}
                    href="/gallery"
                    className="editorial-card overflow-hidden group"
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#F7F5EF]">
                      <Image
                        src={img.public_url}
                        alt={img.alt_text || img.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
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
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-[#E8E5DC] bg-[#F7F5EF] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <p className="text-sm font-bold text-[#101E3A]">
                    Hospital Photography Archive
                  </p>
                  <p className="text-sm text-[#26354A]">
                    Published photographs uploaded through the Admin Gallery appear here automatically.
                  </p>
                </div>
                <Link href="/gallery" className="btn-primary shrink-0">
                  <span>Visit Gallery</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </div>

          {/* Contact CTA */}
          <div className="rounded-xl border border-[#E8E5DC] bg-[#DCECE8]/45 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="eyebrow">Contact NALVIN HOSPITAL</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">
                Need Orthopaedic Guidance or Information?
              </h2>
              <p className="text-sm sm:text-base text-[#26354A] leading-relaxed">
                Submit an online enquiry to reach our hospital team regarding orthopaedic trauma, arthroscopy, or joint replacement care.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/contact" className="btn-primary">
                <span>Contact Us</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/about" className="btn-outline">
                <span>About Hospital</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
