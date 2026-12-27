"use client";

import Link from "next/link";
import {
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { useCMSSection } from "@/lib/useCMS";
import * as defaults from "@/lib/cms-defaults";
import { ContactInfoContent, LocationMapsContent } from "@/types/cms";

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

export default function ContactClient() {
  const contact = useCMSSection<ContactInfoContent>("contact_info", defaults.DEFAULT_CONTACT_INFO);
  const maps = useCMSSection<LocationMapsContent>("contact_maps", defaults.DEFAULT_LOCATION_MAPS);

  const activePhones = (contact.phoneNumbers || []).filter((p) => p.isActive && p.number);
  const activeEmails = (contact.emails || []).filter((e) => e.isActive && e.email);
  const activeHours = (contact.operatingHours || []).filter((h) => h.isOpen);

  const formattedAddress =
    contact.address ||
    [contact.locality, contact.city, contact.state, contact.pincode].filter(Boolean).join(", ");
  const hasAddress = Boolean(formattedAddress);

  const rawDirectionsUrl = (maps.shareUrl || contact.googleMapsUrl || "").trim();
  const directionsUrl = isSafeHttpUrl(rawDirectionsUrl) ? rawDirectionsUrl : "";
  const hasEmbedMap = Boolean(maps.isMapEnabled && isSafeGoogleMapsEmbedUrl(maps.embedUrl));

  return (
    <div className="bg-white text-[#101E3A]">
      {/* 1. CONTACT HERO */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="container-editorial py-12 lg:py-16">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#147D85] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#101E3A] font-semibold">Contact</span>
            </nav>
          </AnimatedSection>

          <div className="max-w-3xl space-y-4">
            <AnimatedSection immediate delay={0.04}>
              <span className="eyebrow">Contact Us</span>
            </AnimatedSection>
            <AnimatedSection immediate delay={0.08}>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101E3A] leading-[1.1]">
                Contact Nalvin Hospital
              </h1>
            </AnimatedSection>
            <AnimatedSection immediate delay={0.14}>
              <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[58ch]">
                Reach out to NALVIN HOSPITAL directly by phone, email, or visit our hospital
                location using the map and directions below.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 2. HOSPITAL CONTACT INFORMATION & GOOGLE MAPS LOCATION */}
      <section id="hospital-location" className="section bg-[#F8FAFC]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* LEFT COLUMN – Hospital Contact Information */}
            <AnimatedSection className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-xs hover:border-[#147D85]/60 transition-colors duration-200">
                <div className="space-y-5">
                  <div>
                    <span className="eyebrow">Hospital Contact Information</span>
                    <h2 className="mt-1.5 text-2xl font-bold text-[#101E3A]">
                      {contact.hospitalName || "NALVIN HOSPITAL"}
                    </h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                      {contact.tagline || "CARE • COMPASSION • CURE"}
                    </p>
                  </div>

                  {hasAddress && (
                    <div className="flex items-start gap-3.5 pt-4 border-t border-[#E5E7EB]">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85] shrink-0">
                        <MapPin size={17} />
                      </span>
                      <div className="text-sm text-[#475569]">
                        <p className="font-bold text-[#101E3A]">Official Address</p>
                        <p className="mt-0.5 leading-relaxed">{formattedAddress}</p>
                      </div>
                    </div>
                  )}

                  {activePhones.length > 0 && (
                    <div className="flex items-start gap-3.5 pt-4 border-t border-[#E5E7EB]">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85] shrink-0">
                        <Phone size={17} />
                      </span>
                      <div className="text-sm text-[#475569] space-y-1">
                        <p className="font-bold text-[#101E3A]">Phone</p>
                        {activePhones.map((p) => (
                          <a
                            key={p.id}
                            href={`tel:${p.raw || p.number}`}
                            className="block font-semibold text-[#147D85] hover:text-[#101E3A] transition-colors"
                          >
                            {p.label ? `${p.label}: ` : ""}
                            {p.number}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeEmails.length > 0 && (
                    <div className="flex items-start gap-3.5 pt-4 border-t border-[#E5E7EB]">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85] shrink-0">
                        <Mail size={17} />
                      </span>
                      <div className="text-sm text-[#475569] space-y-1">
                        <p className="font-bold text-[#101E3A]">Email</p>
                        {activeEmails.map((e) => (
                          <a
                            key={e.id}
                            href={`mailto:${e.email}`}
                            className="block font-semibold text-[#147D85] hover:text-[#101E3A] transition-colors break-all"
                          >
                            {e.email}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeHours.length > 0 && (
                    <div className="flex items-start gap-3.5 pt-4 border-t border-[#E5E7EB]">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85] shrink-0">
                        <Clock size={17} />
                      </span>
                      <div className="text-sm text-[#475569] space-y-1">
                        <p className="font-bold text-[#101E3A]">Operating Hours</p>
                        {activeHours.map((h) => (
                          <p key={h.day}>
                            {h.day}: {h.openTime} – {h.closeTime}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {maps.mapDescription && (
                    <div className="pt-4 border-t border-[#E5E7EB] text-sm text-[#475569] leading-relaxed">
                      <p className="font-bold text-[#101E3A] mb-1">Location Details</p>
                      <p>{maps.mapDescription}</p>
                    </div>
                  )}

                  {!hasAddress && activePhones.length === 0 && activeEmails.length === 0 && (
                    <div className="pt-4 border-t border-[#E5E7EB] text-sm text-[#475569] leading-relaxed">
                      Hospital address, phone numbers, and official email can be published anytime
                      from the Admin CMS Contact module.
                    </div>
                  )}
                </div>

                {directionsUrl && (
                  <div className="pt-2">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full sm:w-auto group"
                    >
                      <Navigation size={15} />
                      <span>{maps.directionsButtonText || "Get Directions"}</span>
                      <ExternalLink
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                )}
              </div>
            </AnimatedSection>

            {/* RIGHT COLUMN – Google Maps Location */}
            <AnimatedSection delay={0.08} className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden flex flex-col justify-between shadow-xs">
                {hasEmbedMap ? (
                  <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[460px] bg-[#F5FAFA]">
                    <iframe
                      title={maps.mapTitle || "NALVIN HOSPITAL Google Map"}
                      src={maps.embedUrl}
                      className="h-full w-full border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="flex flex-1 min-h-[320px] sm:min-h-[400px] flex-col items-center justify-center p-8 text-center bg-[#F5FAFA]">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-[#E5E7EB] text-[#147D85] mb-4">
                      <MapPin size={22} />
                    </span>
                    <h3 className="text-lg font-bold text-[#101E3A]">
                      {maps.mapTitle || "NALVIN HOSPITAL Location"}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] max-w-md leading-relaxed">
                      The interactive Google Map will appear here once the official embed URL is
                      enabled and published in the Admin CMS.
                    </p>
                  </div>
                )}

                {directionsUrl && (
                  <div className="px-5 py-4 border-t border-[#E5E7EB] bg-[#F5FAFA] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-[#64748B]">
                      {maps.mapTitle || "NALVIN HOSPITAL Location"}
                    </span>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[#147D85] hover:text-[#101E3A] transition-colors"
                    >
                      <span>{maps.directionsButtonText || "Get Directions"}</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
