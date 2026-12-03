import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { getPublishedFacilities } from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Hospital Facilities | NALVIN HOSPITAL – CARE • COMPASSION • CURE",
  description:
    "Explore the clinical infrastructure, reception spaces, and sterile environments at NALVIN HOSPITAL.",
  alternates: { canonical: `${siteUrl}/facilities` },
};

export default async function FacilitiesPage() {
  const facilities = await getPublishedFacilities();

  return (
    <div className="bg-white text-[#101E3A]">
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-16 lg:py-20">
          <span className="eyebrow">Infrastructure</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
            Hospital Facilities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#26354A] max-w-2xl leading-relaxed">
            Clean, organized clinical spaces designed to support orthopaedic care, patient comfort, and strict hygiene standards.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-editorial space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facilities.map((fac) => (
              <div key={fac.id} className="editorial-card overflow-hidden flex flex-col">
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
                <div className="p-6 flex-1">
                  {fac.category && (
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      {fac.category}
                    </span>
                  )}
                  <h2 className="mt-2 text-xl font-bold text-[#101E3A]">{fac.title}</h2>
                  <p className="mt-2.5 text-sm text-[#26354A] leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#E8E5DC] bg-[#F7F5EF] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-[#101E3A]">View Hospital Photography</h3>
              <p className="mt-1 text-sm text-[#26354A]">
                Browse our visual gallery for more photographs of NALVIN HOSPITAL.
              </p>
            </div>
            <Link href="/gallery" className="btn-primary shrink-0">
              <span>Open Gallery</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
