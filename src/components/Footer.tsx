"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useCMSSection } from "@/lib/useCMS";
import * as defaults from "@/lib/cms-defaults";
import {
  ContactInfoContent,
  FooterSettingsContent,
  LegalIdentityContent,
  SocialMediaContent,
} from "@/types/cms";
import { HOSPITAL_INFO } from "@/lib/hospital-info";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Hospital", href: "/about" },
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

function isSafeHttpsUrl(raw?: string): boolean {
  if (!raw || !raw.trim()) return false;
  try {
    const u = new URL(raw.trim());
    return u.protocol === "https:";
  } catch {
    return false;
  }
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const contact = useCMSSection<ContactInfoContent>("contact_info", defaults.DEFAULT_CONTACT_INFO);
  const footerSettings = useCMSSection<FooterSettingsContent>(
    "footer_settings",
    defaults.DEFAULT_FOOTER_SETTINGS
  );
  const social = useCMSSection<SocialMediaContent>("social_media", defaults.DEFAULT_SOCIAL_MEDIA);
  const legal = useCMSSection<LegalIdentityContent>(
    "legal_identity",
    defaults.DEFAULT_LEGAL_IDENTITY
  );
  const activeSocialLinks = (social.links || [])
    .filter((l) => l.isActive && isSafeHttpsUrl(l.url))
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const primaryPhone =
    contact.phoneNumbers?.find((p) => p.isPrimary && p.isActive) ||
    contact.phoneNumbers?.[0];
  const primaryEmail =
    contact.emails?.find((e) => e.isPrimary && e.isActive) ||
    contact.emails?.[0];
  const hasAddress = Boolean(contact.address || contact.city || contact.state);

  const brandLogoUrl =
    footerSettings.brand?.logoUrl && footerSettings.brand.logoUrl.trim()
      ? footerSettings.brand.logoUrl.trim()
      : "/images/nalvin-hospital-logo.png";

  return (
    <footer className="bg-[#F8FAFC] text-[#475569] border-t border-[#E5E7EB]">
      <div className="container-editorial py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="NALVIN HOSPITAL">
              <div className="relative h-12 w-44">
                <Image
                  src={brandLogoUrl}
                  alt="NALVIN HOSPITAL – CARE • COMPASSION • CURE"
                  fill
                  className="object-contain object-left"
                  sizes="176px"
                />
              </div>
            </Link>

            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#147D85]">
              {footerSettings.brand?.tagline || HOSPITAL_INFO.tagline}
            </p>

            <p className="text-sm leading-relaxed text-[#475569] max-w-sm">
              {footerSettings.description?.mainText ||
                "NALVIN HOSPITAL — Dedicated orthopaedic trauma, arthroscopic, and joint replacement care led by Dr. M. Venkatesh (MS Ortho)."}
            </p>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#101E3A]">
              Hospital
            </h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block hover:text-[#147D85] hover:translate-x-0.5 transition-all duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#101E3A]">
              Orthopaedic Specialities
            </h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              {specialityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block hover:text-[#147D85] hover:translate-x-0.5 transition-all duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#101E3A]">
              Contact &amp; Enquiries
            </h3>

            <div className="space-y-3 text-sm text-[#475569]">
              {hasAddress && (
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-[#147D85] shrink-0 mt-0.5" />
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
                  className="flex items-center gap-2.5 text-[#101E3A] font-semibold hover:text-[#147D85] transition-colors"
                >
                  <Phone size={16} className="text-[#147D85] shrink-0" />
                  <span>{primaryPhone.number}</span>
                </a>
              )}

              {primaryEmail?.email && (
                <a
                  href={`mailto:${primaryEmail.email}`}
                  className="flex items-center gap-2.5 text-[#101E3A] font-semibold hover:text-[#147D85] transition-colors"
                >
                  <Mail size={16} className="text-[#147D85] shrink-0" />
                  <span>{primaryEmail.email}</span>
                </a>
              )}

              {!hasAddress && !primaryPhone?.number && !primaryEmail?.email && (
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Hospital address and helpline details are managed through the Admin CMS. Use our enquiry page to reach our team.
                </p>
              )}

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#147D85] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F646B] transition-colors"
                >
                  <span>Contact Hospital</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {activeSocialLinks.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {activeSocialLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.url.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-semibold text-[#101E3A] hover:border-[#147D85] hover:text-[#147D85] transition-colors"
                    >
                      <span>{item.label || item.platform}</span>
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom White Legal Bar */}
      <div className="border-t border-[#E5E7EB] bg-white">
        <div className="container-editorial flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs text-[#64748B]">
          <p className="text-[#101E3A] font-medium">
            {footerSettings.copyright?.customFullText ||
              `© ${currentYear} ${legal.publicBrandName || "NALVIN HOSPITAL"}. All rights reserved.`}
            {legal.showInFooter &&
            legal.registeredCompanyName &&
            legal.registeredCompanyName !== (legal.publicBrandName || "NALVIN HOSPITAL")
              ? ` (${legal.registeredCompanyName})`
              : ""}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#147D85] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-[#147D85] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
