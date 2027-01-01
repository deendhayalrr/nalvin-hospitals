"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone, MapPin } from "lucide-react";
import { useCMSSection } from "@/lib/useCMS";
import * as defaults from "@/lib/cms-defaults";
import { ContactInfoContent, FooterSettingsContent } from "@/types/cms";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Departments", href: "/departments" },
  { name: "Treatments", href: "/treatments" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const contact = useCMSSection<ContactInfoContent>(
    "contact_info",
    defaults.DEFAULT_CONTACT_INFO
  );
  const footerSettings = useCMSSection<FooterSettingsContent>(
    "footer_settings",
    defaults.DEFAULT_FOOTER_SETTINGS
  );
  const brandLogoUrl =
    footerSettings.brand?.logoUrl && footerSettings.brand.logoUrl.trim()
      ? footerSettings.brand.logoUrl.trim()
      : "/images/nalvin-hospital-logo.png";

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
    if (!mobileMenuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        openButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  return (
    <>
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#E5E7EB] transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-xs"
          : "bg-white"
      }`}
    >
      {/* Clean Subtle Top Bar */}
      <div className="bg-[#F8FAFC] border-b border-[#E5E7EB] text-[#64748B] text-xs">
        <div className="container-editorial flex items-center justify-between py-2 gap-4">
          <div className="flex items-center gap-2.5 font-medium tracking-[0.08em] uppercase text-[#101E3A]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#42B89A]" />
            <span>CARE • COMPASSION • CURE</span>
          </div>
          <div className="hidden sm:flex items-center gap-5">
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
                href="/about#meet-our-doctor"
                className="font-medium text-[#147D85] hover:text-[#101E3A] transition-colors"
              >
                Orthopaedic &amp; Trauma Care
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="container-editorial flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="NALVIN HOSPITAL – CARE • COMPASSION • CURE"
          className="group relative flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85] rounded"
        >
          <div className="relative h-12 sm:h-14 w-44 sm:w-52 transition-transform duration-200 group-hover:scale-[1.01]">
            <Image
              src={brandLogoUrl}
              alt="NALVIN HOSPITAL – CARE • COMPASSION • CURE"
              fill
              priority
              className="object-contain object-left"
              sizes="(max-width: 640px) 176px, 208px"
            />
          </div>
        </Link>

        {/* Desktop Nav with Animated Active Indicator */}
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
                className={`relative py-2.5 text-[14px] font-medium tracking-tight transition-colors ${
                  isActive
                    ? "text-[#147D85] font-semibold"
                    : "text-[#101E3A] hover:text-[#147D85]"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : "header-active-nav"}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#147D85]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Teal CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="group hidden md:inline-flex items-center gap-2 rounded-lg bg-[#147D85] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F646B] hover:shadow-md transition-all duration-200"
          >
            <span>Enquire Now</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#101E3A] hover:border-[#147D85] transition-colors"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>

      {/* Animated Full-Screen Mobile & Tablet Navigation Portal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <div
                id="mobile-navigation-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile Navigation"
                className="fixed inset-0 z-[9999] w-full h-[100vh] h-[100dvh] xl:hidden overflow-hidden"
              >
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 bg-[#101E3A]/35 backdrop-blur-xs"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-hidden="true"
                />
                <motion.div
                  initial={prefersReduced ? false : { x: "100%" }}
                  animate={{ x: 0 }}
                  exit={prefersReduced ? undefined : { x: "100%" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="fixed inset-y-0 right-0 w-full max-w-sm h-[100vh] h-[100dvh] bg-white border-l border-[#E5E7EB] shadow-xl flex flex-col justify-between px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto overflow-x-hidden overscroll-contain"
                >
                  <div>
                    <div className="flex items-center justify-between pb-5 border-b border-[#E5E7EB]">
                      <div className="relative h-11 w-40">
                        <Image
                          src={brandLogoUrl}
                          alt="NALVIN HOSPITAL"
                          fill
                          className="object-contain object-left"
                          sizes="160px"
                        />
                      </div>
                      <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label="Close navigation menu"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#101E3A] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#147D85]"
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
                            className={`flex min-h-[48px] items-center justify-between rounded-lg px-3.5 py-3 text-base font-semibold transition-colors ${
                              isActive
                                ? "bg-[#F5FAFA] text-[#147D85]"
                                : "text-[#101E3A] hover:bg-[#F8FAFC]"
                            }`}
                          >
                            <span>{link.name}</span>
                            <ArrowUpRight size={15} className="opacity-50" />
                          </Link>
                        );
                      })}
                    </nav>
                  </div>

                  <div className="pt-6 border-t border-[#E5E7EB] space-y-3">
                    {primaryPhone?.number && (
                      <a
                        href={`tel:${primaryPhone.raw || primaryPhone.number}`}
                        className="flex items-center gap-2 text-sm font-semibold text-[#101E3A] hover:text-[#147D85] transition-colors"
                      >
                        <Phone size={14} className="text-[#147D85]" />
                        <span>{primaryPhone.number}</span>
                      </a>
                    )}
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#147D85]">
                      CARE • COMPASSION • CURE
                    </p>
                    <Link
                      href="/contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#147D85] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F646B] transition-colors"
                    >
                      <span>Contact Hospital</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
