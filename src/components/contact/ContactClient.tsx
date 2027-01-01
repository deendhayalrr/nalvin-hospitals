"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
  Stethoscope,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { AboutScrollProgress, PerspectiveImageFrame } from "@/components/AboutMotion";
import { useCMSSection } from "@/lib/useCMS";
import * as defaults from "@/lib/cms-defaults";
import { ContactInfoContent, LocationMapsContent } from "@/types/cms";

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

function isSafeGoogleMapsEmbedUrl(raw?: string): boolean {
  if (!raw || !raw.trim()) return false;
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:") return false;
    const host = u.hostname.toLowerCase();
    return (
      (host === "www.google.com" ||
        host === "google.com" ||
        host === "maps.google.com" ||
        host.endsWith(".google.com")) &&
      (u.pathname.includes("/maps") || u.search.includes("output=embed"))
    );
  } catch {
    return false;
  }
}

function isSafeHttpUrl(raw?: string): boolean {
  if (!raw || !raw.trim()) return false;
  try {
    const u = new URL(raw.trim());
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

const GUIDANCE_ITEMS = [
  {
    id: "general-enquiries",
    title: "General Hospital Enquiries",
    description:
      "Reach our hospital front desk via published telephone numbers or email for general hospital information.",
    icon: PhoneCall,
    href: "#contact-channels",
    cta: "View Contact Channels",
  },
  {
    id: "treatment-enquiries",
    title: "Treatment Information",
    description:
      "Review our orthopaedic trauma, knee and shoulder arthroscopy, and hip and knee replacement procedures.",
    icon: Stethoscope,
    href: "/treatments",
    cta: "Explore Treatments",
  },
  {
    id: "department-enquiries",
    title: "Department Guidance",
    description:
      "Learn about our specialized orthopaedic departments before contacting the hospital team.",
    icon: Building2,
    href: "/departments",
    cta: "View Departments",
  },
  {
    id: "visiting-directions",
    title: "Visiting & Directions",
    description:
      "Check published operating hours and Google Maps directions prior to visiting Nalvin Hospital.",
    icon: Compass,
    href: "#hospital-location",
    cta: "See Location & Map",
  },
];

export default function ContactClient() {
  const prefersReduced = useReducedMotion();
  const [mapLoaded, setMapLoaded] = useState(false);

  const contact = useCMSSection<ContactInfoContent>("contact_info", defaults.DEFAULT_CONTACT_INFO);
  const maps = useCMSSection<LocationMapsContent>("contact_maps", defaults.DEFAULT_LOCATION_MAPS);

  const activePhones = (contact.phoneNumbers || []).filter((p) => p.isActive && p.number);
  const activeEmails = (contact.emails || []).filter((e) => e.isActive && e.email);
  const activeHours = (contact.operatingHours || []).filter((h) => h.isOpen);

  const formattedAddress =
    contact.address ||
    [contact.locality, contact.city, contact.state, contact.pincode].filter(Boolean).join(", ");
  const hasAddress = Boolean(formattedAddress);

  const visitingNotes = [
    contact.visitingInfo?.walkInInfo,
    contact.visitingInfo?.visitingInstructions,
    contact.visitingInfo?.accessibilityInfo,
    contact.visitingInfo?.parkingInfo,
  ].filter(Boolean);

  const rawDirectionsUrl = (maps.shareUrl || contact.googleMapsUrl || "").trim();
  const directionsUrl = isSafeHttpUrl(rawDirectionsUrl) ? rawDirectionsUrl : "";
  const hasEmbedMap = Boolean(maps.isMapEnabled && isSafeGoogleMapsEmbedUrl(maps.embedUrl));

  const hasAnyContactDetail =
    hasAddress || activePhones.length > 0 || activeEmails.length > 0 || activeHours.length > 0;

  return (
    <div className="bg-white text-[#102344] overflow-x-clip">
      <AboutScrollProgress />

      {/* 1. EDITORIAL CONTACT HERO */}
      <section className="relative bg-white border-b border-[#E2E8F0] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#147D85]/[0.05] blur-3xl"
        />

        <div className="container-editorial py-10 sm:py-14 lg:py-20 relative">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#147D85] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span className="text-[#102344] font-semibold">Contact</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Editorial Introduction */}
            <div className="lg:col-span-7 space-y-5">
              <AnimatedSection immediate delay={0.04}>
                <span className="eyebrow">Get In Touch</span>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-[34px] sm:text-[42px] lg:text-[52px] font-bold tracking-tight text-[#102344] leading-[1.08]">
                  Contact Nalvin Hospital
                </h1>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.14}>
                <p className="text-[15px] sm:text-[17px] text-[#475569] leading-[1.75] max-w-[56ch]">
                  Have a question about our orthopaedic services or need assistance reaching our
                  team? Connect directly with {contact.hospitalName || "NALVIN HOSPITAL"} using our
                  official contact details and location guide below.
                </p>
              </AnimatedSection>

              <AnimatedSection immediate delay={0.18}>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href="#hospital-location"
                    className="btn-primary min-h-[48px] px-6 group"
                  >
                    <MapPin size={16} aria-hidden="true" />
                    <span>Location &amp; Map</span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </a>
                  <Link
                    href="/departments"
                    className="btn-outline min-h-[48px] px-6"
                  >
                    <span>Explore Departments</span>
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column: 3D Perspective Digital Front Desk Card */}
            <div className="lg:col-span-5">
              <PerspectiveImageFrame immediate delay={0.12} maxTilt={2.8}>
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] p-6 sm:p-7 shadow-sm">
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                        Official Front Desk
                      </span>
                      <h2 className="mt-1 text-xl font-bold text-[#102344]">
                        {contact.hospitalName || "NALVIN HOSPITAL"}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                        {contact.tagline || "CARE • COMPASSION • CURE"}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#147D85] shrink-0">
                      <Building2 size={18} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-5 space-y-3.5 text-sm">
                    {activePhones.length > 0 && (
                      <div className="flex items-center gap-3">
                        <Phone size={15} className="text-[#147D85] shrink-0" aria-hidden="true" />
                        <a
                          href={`tel:${activePhones[0].raw || activePhones[0].number}`}
                          className="font-semibold text-[#102344] hover:text-[#147D85] transition-colors"
                        >
                          {activePhones[0].number}
                        </a>
                      </div>
                    )}

                    {activeEmails.length > 0 && (
                      <div className="flex items-center gap-3">
                        <Mail size={15} className="text-[#147D85] shrink-0" aria-hidden="true" />
                        <a
                          href={`mailto:${activeEmails[0].email}`}
                          className="font-semibold text-[#102344] hover:text-[#147D85] transition-colors break-all"
                        >
                          {activeEmails[0].email}
                        </a>
                      </div>
                    )}

                    {hasAddress && (
                      <div className="flex items-start gap-3">
                        <MapPin
                          size={15}
                          className="text-[#147D85] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-[#475569] leading-relaxed">{formattedAddress}</p>
                      </div>
                    )}

                    {!hasAnyContactDetail && (
                      <p className="text-[#475569] leading-relaxed">
                        Official telephone numbers, email addresses, and visiting details are
                        managed directly through the Admin CMS Contact module.
                      </p>
                    )}
                  </div>

                  {directionsUrl && (
                    <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#147D85] hover:text-[#102344] transition-colors"
                      >
                        <Navigation size={13} aria-hidden="true" />
                        <span>{maps.directionsButtonText || "Get Directions"}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </PerspectiveImageFrame>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOSPITAL CONTACT INFORMATION CARDS */}
      <section id="contact-channels" className="bg-[#F7FAFC] border-b border-[#E2E8F0]">
        <div className="container-editorial py-12 sm:py-16 lg:py-20">
          <AnimatedSection>
            <div className="max-w-2xl mb-8 sm:mb-10">
              <span className="eyebrow">Direct Channels</span>
              <h2 className="mt-2 text-[26px] sm:text-[32px] lg:text-[36px] font-bold tracking-tight text-[#102344] leading-[1.15]">
                Hospital Contact Information
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-base text-[#475569] leading-relaxed">
                Verified hospital contact details published from the Nalvin Hospital CMS.
              </p>
            </div>
          </AnimatedSection>

          {hasAnyContactDetail || visitingNotes.length > 0 || maps.mapDescription ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {hasAddress && (
                <AnimatedSection delay={0.04}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-xs hover:border-[#147D85]/60 hover:shadow-md transition-all duration-300"
                  >
                    <div className="space-y-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7FAFC] border border-[#E2E8F0] text-[#147D85]">
                        <MapPin size={18} aria-hidden="true" />
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-[#102344]">
                        Official Address
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                        {formattedAddress}
                      </p>
                    </div>
                    {directionsUrl && (
                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#147D85] hover:text-[#102344] transition-colors"
                      >
                        <span>{maps.directionsButtonText || "Get Directions"}</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </motion.div>
                </AnimatedSection>
              )}

              {activePhones.length > 0 && (
                <AnimatedSection delay={0.08}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 space-y-3 shadow-xs hover:border-[#147D85]/60 hover:shadow-md transition-all duration-300"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7FAFC] border border-[#E2E8F0] text-[#147D85]">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#102344]">
                      Phone Numbers
                    </h3>
                    <div className="space-y-2 pt-1">
                      {activePhones.map((p) => (
                        <a
                          key={p.id}
                          href={`tel:${p.raw || p.number}`}
                          className="block text-sm sm:text-[15px] font-semibold text-[#147D85] hover:text-[#102344] transition-colors"
                        >
                          {p.label ? `${p.label}: ` : ""}
                          {p.number}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                </AnimatedSection>
              )}

              {activeEmails.length > 0 && (
                <AnimatedSection delay={0.12}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 space-y-3 shadow-xs hover:border-[#147D85]/60 hover:shadow-md transition-all duration-300"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7FAFC] border border-[#E2E8F0] text-[#147D85]">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#102344]">
                      Official Email
                    </h3>
                    <div className="space-y-2 pt-1">
                      {activeEmails.map((e) => (
                        <a
                          key={e.id}
                          href={`mailto:${e.email}`}
                          className="block text-sm sm:text-[15px] font-semibold text-[#147D85] hover:text-[#102344] transition-colors break-all"
                        >
                          {e.email}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                </AnimatedSection>
              )}

              {activeHours.length > 0 && (
                <AnimatedSection delay={0.16}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 space-y-3 shadow-xs hover:border-[#147D85]/60 hover:shadow-md transition-all duration-300"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7FAFC] border border-[#E2E8F0] text-[#147D85]">
                      <Clock size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#102344]">
                      Operating Hours
                    </h3>
                    <div className="space-y-1.5 text-sm text-[#475569]">
                      {activeHours.map((h) => (
                        <p key={h.day} className="flex items-center justify-between gap-4">
                          <span className="font-semibold text-[#102344]">{h.day}</span>
                          <span>
                            {h.openTime} – {h.closeTime}
                          </span>
                        </p>
                      ))}
                    </div>
                  </motion.div>
                </AnimatedSection>
              )}

              {(visitingNotes.length > 0 || maps.mapDescription) && (
                <AnimatedSection delay={0.2}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 space-y-3 shadow-xs hover:border-[#147D85]/60 hover:shadow-md transition-all duration-300"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7FAFC] border border-[#E2E8F0] text-[#147D85]">
                      <Info size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#102344]">
                      Location &amp; Visiting Notes
                    </h3>
                    <div className="space-y-2 text-sm text-[#475569] leading-relaxed">
                      {maps.mapDescription && <p>{maps.mapDescription}</p>}
                      {visitingNotes.map((note, idx) => (
                        <p key={idx}>{note}</p>
                      ))}
                    </div>
                  </motion.div>
                </AnimatedSection>
              )}
            </div>
          ) : (
            <AnimatedSection delay={0.06}>
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-[#102344]">
                    Hospital Contact Details Managed via CMS
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed max-w-2xl">
                    Official hospital address, phone numbers, consultation hours, and email
                    addresses will display here once published in the Admin CMS Contact module.
                  </p>
                </div>
                <Link href="/about" className="btn-outline shrink-0">
                  <span>About Hospital</span>
                </Link>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

      {/* 3. GOOGLE MAPS & HOSPITAL LOCATION */}
      <section id="hospital-location" className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <AnimatedSection className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="eyebrow">Hospital Location</span>
                  <h2 className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#102344] leading-[1.15]">
                    {maps.mapTitle || "Visit Nalvin Hospital"}
                  </h2>
                  <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed">
                    {maps.mapDescription ||
                      "Use the interactive map and directions link to navigate directly to Nalvin Hospital."}
                  </p>

                  {hasAddress && (
                    <div className="pt-4 border-t border-[#E2E8F0] flex items-start gap-3">
                      <MapPin
                        size={17}
                        className="text-[#147D85] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-bold text-[#102344]">Hospital Address</p>
                        <p className="mt-1 text-[#475569] leading-relaxed">{formattedAddress}</p>
                      </div>
                    </div>
                  )}

                  {activePhones.length > 0 && (
                    <div className="pt-4 border-t border-[#E2E8F0] flex items-start gap-3">
                      <Phone
                        size={16}
                        className="text-[#147D85] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-sm space-y-1">
                        <p className="font-bold text-[#102344]">Phone</p>
                        {activePhones.map((p) => (
                          <a
                            key={p.id}
                            href={`tel:${p.raw || p.number}`}
                            className="block font-semibold text-[#147D85] hover:text-[#102344] transition-colors"
                          >
                            {p.label ? `${p.label}: ` : ""}
                            {p.number}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeEmails.length > 0 && (
                    <div className="pt-4 border-t border-[#E2E8F0] flex items-start gap-3">
                      <Mail
                        size={16}
                        className="text-[#147D85] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-sm space-y-1">
                        <p className="font-bold text-[#102344]">Email</p>
                        {activeEmails.map((e) => (
                          <a
                            key={e.id}
                            href={`mailto:${e.email}`}
                            className="block font-semibold text-[#147D85] hover:text-[#102344] transition-colors break-all"
                          >
                            {e.email}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {directionsUrl && (
                  <div className="pt-2">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full sm:w-auto min-h-[48px] px-6 group"
                    >
                      <Navigation size={15} aria-hidden="true" />
                      <span>{maps.directionsButtonText || "Get Directions"}</span>
                      <ExternalLink
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                )}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden flex flex-col justify-between shadow-xs">
                {hasEmbedMap ? (
                  <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[460px] bg-[#F7FAFC]">
                    {!mapLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#F7FAFC] text-xs font-semibold text-[#64748B]">
                        Loading interactive map...
                      </div>
                    )}
                    <iframe
                      title={maps.mapTitle || "NALVIN HOSPITAL Google Map"}
                      src={maps.embedUrl}
                      onLoad={() => setMapLoaded(true)}
                      className="relative z-10 h-full w-full border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="flex flex-1 min-h-[320px] sm:min-h-[400px] flex-col items-center justify-center p-8 text-center bg-[#F7FAFC]">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#147D85] mb-4">
                      <MapPin size={22} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-[#102344]">
                      {maps.mapTitle || "NALVIN HOSPITAL Location"}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] max-w-md leading-relaxed">
                      The interactive Google Map will appear here once the official embed URL is
                      enabled and published in the Admin CMS.
                    </p>
                  </div>
                )}

                {directionsUrl && (
                  <div className="px-5 py-4 border-t border-[#E2E8F0] bg-[#F7FAFC] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-[#64748B]">
                      {maps.mapTitle || "NALVIN HOSPITAL Location"}
                    </span>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[#147D85] hover:text-[#102344] transition-colors"
                    >
                      <span>{maps.directionsButtonText || "Get Directions"}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 4. PATIENT & ENQUIRY GUIDANCE */}
      <section className="bg-[#F7FAFC] border-b border-[#E2E8F0]">
        <div className="container-editorial py-12 sm:py-16 lg:py-20">
          <AnimatedSection>
            <div className="max-w-2xl mb-8 sm:mb-10">
              <span className="eyebrow">Patient Guidance</span>
              <h2 className="mt-2 text-[26px] sm:text-[32px] lg:text-[36px] font-bold tracking-tight text-[#102344] leading-[1.15]">
                How Our Team Can Assist You
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-base text-[#475569] leading-relaxed">
                Quick pathways to orthopaedic treatment details, department information, and
                visiting guidance.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GUIDANCE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={item.id} delay={0.04 * idx}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between gap-4 shadow-xs hover:border-[#147D85]/60 hover:shadow-md transition-all duration-300"
                  >
                    <div className="space-y-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7FAFC] border border-[#E2E8F0] text-[#147D85]">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#102344]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
                    </div>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#147D85] hover:text-[#102344] transition-colors"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CLOSING HOSPITAL NAVIGATION CTA */}
      <section className="bg-white">
        <div className="container-editorial py-12 sm:py-16">
          <AnimatedSection>
            <div className="rounded-2xl bg-[#102344] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#42B89A]">
                  {contact.tagline || "CARE • COMPASSION • CURE"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight !text-white">
                  Explore Our Orthopaedic Care
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  Learn more about Nalvin Hospital, our specialized orthopaedic treatments, and
                  surgical departments.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  href="/treatments"
                  className="btn-primary min-h-[48px] px-6 justify-center"
                >
                  <span>View Treatments</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 min-h-[48px] text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  About Hospital
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
