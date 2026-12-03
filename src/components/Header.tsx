"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone, MapPin } from "lucide-react";
import { useCMSSection } from "@/lib/useCMS";
import * as defaults from "@/lib/cms-defaults";
import { ContactInfoContent } from "@/types/cms";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Doctors", href: "/doctors" },
  { name: "Departments", href: "/departments" },
  { name: "Treatments", href: "/treatments" },
  { name: "Facilities", href: "/facilities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const contact = useCMSSection<ContactInfoContent>(
    "contact_info",
    defaults.DEFAULT_CONTACT_INFO
  );

  const primaryPhone =
    contact.phoneNumbers?.find((p) => p.isPrimary && p.isActive) ||
    contact.phoneNumbers?.[0];
  const locationLabel = [contact.city, contact.state].filter(Boolean).join(", ");

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
        scrolled ? "shadow-sm border-b border-[#E8E5DC]" : "border-b border-[#E8E5DC]"
      }`}
    >
      {/* Subtle Warm Ivory Editorial Top Strip */}
      <div className="bg-[#F7F5EF] border-b border-[#E8E5DC] text-[#26354A] text-xs">
        <div className="container-editorial flex items-center justify-between py-2 gap-4">
          <div className="flex items-center gap-3 font-semibold tracking-[0.14em] uppercase text-[#101E3A]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#42B89A]" />
            <span>CARE • COMPASSION • CURE</span>
          </div>
          <div className="hidden sm:flex items-center gap-5 text-[#26354A]">
            {locationLabel && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[#147D85]" />
                <span>{locationLabel}</span>
              </span>
            )}
            {primaryPhone?.number && (
              <a
                href={`tel:${primaryPhone.raw || primaryPhone.number}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#101E3A] hover:text-[#147D85] transition-colors"
              >
                <Phone size={13} className="text-[#147D85]" />
                <span>{primaryPhone.number}</span>
              </a>
            )}
            {!primaryPhone?.number && (
              <Link
                href="/doctors"
                className="font-medium text-[#147D85] hover:text-[#101E3A] transition-colors"
              >
                Orthopaedic &amp; Trauma Care
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Editorial Navigation Bar */}
      <div className="container-editorial flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="NALVIN HOSPITAL – CARE • COMPASSION • CURE"
          className="group relative flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85] rounded"
        >
          <div className="relative h-12 sm:h-14 w-44 sm:w-52">
            <Image
              src="/images/nalvin-hospital-logo.png"
              alt="NALVIN HOSPITAL – CARE • COMPASSION • CURE"
              fill
              priority
              className="object-contain object-left"
              sizes="(max-width: 640px) 176px, 208px"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[14px] font-semibold tracking-tight transition-colors ${
                  isActive
                    ? "text-[#147D85]"
                    : "text-[#26354A] hover:text-[#101E3A]"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#147D85]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 rounded-md bg-[#101E3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#147D85] transition-colors"
          >
            <span>Enquire Now</span>
            <ArrowUpRight size={15} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E8E5DC] bg-[#F7F5EF] text-[#101E3A] hover:border-[#147D85] transition-colors"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="fixed inset-0 bg-[#101E3A]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white border-l border-[#E8E5DC] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E8E5DC]">
                <div className="relative h-11 w-40">
                  <Image
                    src="/images/nalvin-hospital-logo.png"
                    alt="NALVIN HOSPITAL"
                    fill
                    className="object-contain object-left"
                    sizes="160px"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E8E5DC] text-[#101E3A] hover:bg-[#F7F5EF]"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile Navigation">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href || pathname.startsWith(`${link.href}/`);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-md px-3.5 py-3 text-base font-semibold transition-colors ${
                        isActive
                          ? "bg-[#DCECE8]/60 text-[#147D85]"
                          : "text-[#101E3A] hover:bg-[#F7F5EF]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight size={15} className="opacity-50" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#E8E5DC] space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#147D85]">
                CARE • COMPASSION • CURE
              </p>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#101E3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#147D85] transition-colors"
              >
                <span>Send an Enquiry</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
