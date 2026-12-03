"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useCMSSection } from "@/lib/useCMS";
import * as defaults from "@/lib/cms-defaults";
import { ContactInfoContent, FooterSettingsContent } from "@/types/cms";
import { HOSPITAL_INFO } from "@/lib/hospital-info";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Hospital", href: "/about" },
  { label: "Doctors", href: "/doctors" },
  { label: "Hospital Facilities", href: "/facilities" },
  { label: "Visual Gallery", href: "/gallery" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const specialityLinks = [
  { label: "Orthopaedic Trauma Surgery", href: "/treatments/orthopaedic-trauma-surgery" },
  { label: "Knee Arthroscopic Surgery", href: "/treatments/knee-arthroscopic-surgery" },
  { label: "Shoulder Arthroscopic Surgery", href: "/treatments/shoulder-arthroscopic-surgery" },
  { label: "Hip Replacement Surgery", href: "/treatments/hip-replacement-surgery" },
  { label: "Knee Replacement Surgery", href: "/treatments/knee-replacement-surgery" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const contact = useCMSSection<ContactInfoContent>("contact_info", defaults.DEFAULT_CONTACT_INFO);
  const footerSettings = useCMSSection<FooterSettingsContent>(
    "footer_settings",
    defaults.DEFAULT_FOOTER_SETTINGS
  );

  const primaryPhone =
    contact.phoneNumbers?.find((p) => p.isPrimary && p.isActive) ||
    contact.phoneNumbers?.[0];
  const primaryEmail =
    contact.emails?.find((e) => e.isPrimary && e.isActive) ||
    contact.emails?.[0];
  const hasAddress = Boolean(contact.address || contact.city || contact.state);

  return (
    <footer className="bg-[#101E3A] text-white border-t border-[#147D85]/30">
      <div className="container-editorial py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block rounded-md bg-white px-4 py-2.5"
              aria-label="NALVIN HOSPITAL"
            >
              <div className="relative h-12 w-44">
                <Image
                  src="/images/nalvin-hospital-logo.png"
                  alt="NALVIN HOSPITAL – CARE • COMPASSION • CURE"
                  fill
                  className="object-contain object-left"
                  sizes="176px"
                />
              </div>
            </Link>

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#42B89A]">
              {HOSPITAL_INFO.tagline}
            </p>

            <p className="text-sm leading-relaxed text-[#DCECE8]/85 max-w-sm">
              {footerSettings.description?.mainText ||
                "NALVIN HOSPITAL — Dedicated orthopaedic trauma, arthroscopic, and joint replacement care led by Dr. M. Venkatesh (MS Ortho)."}
            </p>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C59B62]">
              Hospital
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DCECE8]/85">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#42B89A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C59B62]">
              Orthopaedic Specialities
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DCECE8]/85">
              {specialityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#42B89A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C59B62]">
              Contact &amp; Enquiries
            </h3>

            <div className="space-y-3 text-sm text-[#DCECE8]/85">
              {hasAddress && (
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-[#42B89A] shrink-0 mt-0.5" />
                  <span>
                    {contact.address ||
                      [contact.locality, contact.city, contact.state, contact.pincode]
                        .filter(Boolean)
                        .join(", ")}
                  </span>
                </div>
              )}

              {primaryPhone?.number && (
                <a
                  href={`tel:${primaryPhone.raw || primaryPhone.number}`}
                  className="flex items-center gap-2.5 hover:text-[#42B89A] transition-colors"
                >
                  <Phone size={16} className="text-[#42B89A] shrink-0" />
                  <span>{primaryPhone.number}</span>
                </a>
              )}

              {primaryEmail?.email && (
                <a
                  href={`mailto:${primaryEmail.email}`}
                  className="flex items-center gap-2.5 hover:text-[#42B89A] transition-colors"
                >
                  <Mail size={16} className="text-[#42B89A] shrink-0" />
                  <span>{primaryEmail.email}</span>
                </a>
              )}

              {!hasAddress && !primaryPhone?.number && !primaryEmail?.email && (
                <p className="text-xs text-[#DCECE8]/70 leading-relaxed">
                  Hospital address and helpline details are managed through the Admin CMS. Use our enquiry page to reach our team.
                </p>
              )}

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-[#42B89A]/50 bg-[#147D85]/25 px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#147D85] transition-colors"
                >
                  <span>Contact &amp; Enquiry Form</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0A1429]">
        <div className="container-editorial flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs text-[#DCECE8]/70">
          <p>
            &copy; {currentYear} NALVIN HOSPITAL. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
