import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Stethoscope } from "lucide-react";
import { getPublishedTreatments } from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Treatments | NALVIN HOSPITAL – CARE • COMPASSION • CURE",
  description:
    "Orthopaedic treatments at NALVIN HOSPITAL: Orthopaedic Trauma Surgery, Knee Arthroscopic Surgery, Shoulder Arthroscopic Surgery, Hip Replacement Surgery, and Knee Replacement Surgery.",
  alternates: { canonical: `${siteUrl}/treatments` },
};

export default async function TreatmentsPage() {
  const treatments = await getPublishedTreatments();

  return (
    <div className="bg-white text-[#101E3A]">
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-16 lg:py-20">
          <span className="eyebrow">Orthopaedic Care</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
            Treatments &amp; Specialities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#26354A] max-w-2xl leading-relaxed">
            Explore our confirmed orthopaedic procedures led by Dr. M. Venkatesh (MS Ortho).
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatments.map((t) => (
              <Link
                key={t.id}
                href={`/treatments/${t.slug}`}
                className="editorial-card overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[#DCECE8] overflow-hidden">
                    {t.image_url ? (
                      <Image
                        src={t.image_url}
                        alt={t.image_alt || t.title}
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
                  <div className="p-6 space-y-3">
                    <h2 className="text-xl font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                      {t.title}
                    </h2>
                    <p className="text-sm text-[#26354A] leading-relaxed">{t.summary}</p>
                    {t.highlights.length > 0 && (
                      <div className="space-y-1.5 pt-2">
                        {t.highlights.map((h) => (
                          <div key={h} className="flex items-center gap-2 text-xs font-semibold text-[#101E3A]">
                            <CheckCircle2 size={13} className="text-[#42B89A] shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#E8E5DC] bg-[#F7F5EF]/50 flex items-center justify-between text-xs font-bold text-[#147D85]">
                  <span>View Treatment Details</span>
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
