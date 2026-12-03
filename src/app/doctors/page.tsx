import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, CheckCircle2 } from "lucide-react";
import { getPublishedDoctors } from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Doctors | NALVIN HOSPITAL – CARE • COMPASSION • CURE",
  description:
    "Meet the medical team at NALVIN HOSPITAL, led by Dr. M. Venkatesh (MS Ortho), specializing in orthopaedic trauma, arthroscopy, and joint replacement.",
  alternates: { canonical: `${siteUrl}/doctors` },
};

export default async function DoctorsPage() {
  const doctors = await getPublishedDoctors();

  return (
    <div className="bg-white text-[#101E3A]">
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-16 lg:py-20">
          <span className="eyebrow">Medical Team</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
            Our Orthopaedic Specialists
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#26354A] max-w-2xl leading-relaxed">
            Dedicated clinical leadership focused on orthopaedic trauma, arthroscopic surgery, and hip and knee joint replacement.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-editorial">
          {doctors.length === 0 ? (
            <div className="rounded-xl border border-[#E8E5DC] bg-[#F7F5EF] p-10 text-center">
              <p className="text-sm font-semibold text-[#26354A]">
                Doctor profiles are managed by hospital administration.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doctors.map((doctor) => (
                <Link
                  key={doctor.id}
                  href={`/doctors/${doctor.slug}`}
                  className="editorial-card overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-[#F7F5EF] border-b border-[#E8E5DC] flex items-center justify-center p-8">
                      {doctor.image_url ? (
                        <Image
                          src={doctor.image_url}
                          alt={doctor.image_alt || doctor.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div className="relative h-24 w-44">
                          <Image
                            src="/images/nalvin-hospital-logo.png"
                            alt="NALVIN HOSPITAL"
                            fill
                            className="object-contain"
                          />
                        </div>
                      )}
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-xl font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                            {doctor.name}
                          </h2>
                          <p className="mt-1 inline-block rounded bg-[#DCECE8] px-2.5 py-0.5 text-xs font-bold text-[#147D85]">
                            {doctor.qualification}
                          </p>
                        </div>
                        <Award size={18} className="text-[#C59B62] shrink-0 mt-1" />
                      </div>

                      {doctor.bio && (
                        <p className="text-sm text-[#26354A] leading-relaxed line-clamp-3">
                          {doctor.bio}
                        </p>
                      )}

                      <div className="space-y-1.5 pt-2">
                        {doctor.specialities.slice(0, 5).map((spec) => (
                          <div key={spec} className="flex items-center gap-2 text-xs font-semibold text-[#101E3A]">
                            <CheckCircle2 size={13} className="text-[#42B89A] shrink-0" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#E8E5DC] bg-[#F7F5EF]/50 flex items-center justify-between text-xs font-bold text-[#147D85]">
                    <span>View Full Profile</span>
                    <ArrowRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
