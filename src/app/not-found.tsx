import Link from "next/link";
import Image from "next/image";
import { Home, Stethoscope, Camera, Phone, ArrowRight, Compass } from "lucide-react";
import { HOSPITAL_INFO } from "@/lib/hospital-info";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl text-center">
        {/* Hospital Branding */}
        <div className="flex justify-center mb-6">
          <Image
            src="/images/nalvin-hospital-logo.png"
            alt="NALVIN HOSPITAL"
            width={180}
            height={60}
            className="h-12 w-auto object-contain"
            priority
          />
        </div>

        {/* 404 Eyebrow Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF8F8] px-3.5 py-1 text-xs font-bold text-[#147D85] uppercase tracking-wider mb-4 border border-[#E2E8F0]">
          <Compass size={14} className="text-[#42B89A]" />
          <span>Error 404 • Resource Not Located</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#102344] tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#64748B] leading-relaxed max-w-md mx-auto">
          The clinical department, medical service, or resource you are looking for may have been moved, updated, or is unavailable.
        </p>

        {/* Quick Navigation Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <Link
            href="/"
            className="p-4 rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] hover:bg-[#EFF8F8] hover:border-[#42B89A] transition group shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#102344] border border-[#E2E8F0]">
                  <Home size={16} />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-[#102344]">Homepage</h2>
                  <p className="text-[11px] text-[#64748B]">Main hospital portal</p>
                </div>
              </div>
              <ArrowRight size={14} className="text-slate-300 group-hover:text-[#147D85] transition" />
            </div>
          </Link>

          <Link
            href="/services"
            className="p-4 rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] hover:bg-[#EFF8F8] hover:border-[#42B89A] transition group shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#147D85] border border-[#E2E8F0]">
                  <Stethoscope size={16} />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-[#102344]">Our Specialities</h2>
                  <p className="text-[11px] text-[#64748B]">Orthopaedic & Trauma Care</p>
                </div>
              </div>
              <ArrowRight size={14} className="text-slate-300 group-hover:text-[#147D85] transition" />
            </div>
          </Link>

          <Link
            href="/gallery"
            className="p-4 rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] hover:bg-[#EFF8F8] hover:border-[#42B89A] transition group shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#42B89A] border border-[#E2E8F0]">
                  <Camera size={16} />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-[#102344]">Visual Gallery</h2>
                  <p className="text-[11px] text-[#64748B]">Suites & infrastructure</p>
                </div>
              </div>
              <ArrowRight size={14} className="text-slate-300 group-hover:text-[#147D85] transition" />
            </div>
          </Link>

          <Link
            href="/contact"
            className="p-4 rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] hover:bg-[#EFF8F8] hover:border-[#42B89A] transition group shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#102344] border border-[#E2E8F0]">
                  <Phone size={16} />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-[#102344]">Contact & Location</h2>
                  <p className="text-[11px] text-[#64748B]">Address & working hours</p>
                </div>
              </div>
              <ArrowRight size={14} className="text-slate-300 group-hover:text-[#147D85] transition" />
            </div>
          </Link>
        </div>

        {/* Immediate Helpline Contact */}
        <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
          <span>Need help finding a doctor or department?</span>
          <a
            href={`tel:${HOSPITAL_INFO.phone.primaryRaw}`}
            className="inline-flex items-center gap-1.5 font-bold text-[#102344] hover:text-[#147D85] transition"
          >
            <Phone size={13} className="text-[#42B89A]" />
            <span>Call Reception ({HOSPITAL_INFO.phone.primary})</span>
          </a>
        </div>
      </div>
    </div>
  );
}

