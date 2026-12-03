import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Stethoscope } from "lucide-react";
import { getPublishedDepartments } from "@/lib/nalvin-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Departments | NALVIN HOSPITAL – CARE • COMPASSION • CURE",
  description:
    "Explore orthopaedic departments at NALVIN HOSPITAL: Orthopaedic Trauma Surgery, Arthroscopic Surgery, and Joint Replacement Surgery.",
  alternates: { canonical: `${siteUrl}/departments` },
};

export default async function DepartmentsPage() {
  const departments = await getPublishedDepartments();

  return (
    <div className="bg-white text-[#101E3A]">
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-16 lg:py-20">
          <span className="eyebrow">Clinical Departments</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
            Orthopaedic Departments
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#26354A] max-w-2xl leading-relaxed">
            Specialized orthopaedic divisions led by Dr. M. Venkatesh (MS Ortho), delivering focused trauma, arthroscopic, and joint replacement care.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <Link
                key={dept.id}
                href={`/departments/${dept.slug}`}
                className="editorial-card overflow-hidden flex flex-col justify-between group"
              >
                <div>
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
                  <div className="p-6 space-y-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      0{index + 1} • {dept.tagline || "Orthopaedics"}
                    </span>
                    <h2 className="text-xl font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                      {dept.name}
                    </h2>
                    <p className="text-sm text-[#26354A] leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#E8E5DC] bg-[#F7F5EF]/50 flex items-center justify-between text-xs font-bold text-[#147D85]">
                  <span>View Department</span>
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
