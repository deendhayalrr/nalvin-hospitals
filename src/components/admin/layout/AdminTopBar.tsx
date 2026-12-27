"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Menu, ExternalLink, ShieldCheck, ChevronRight } from "lucide-react";

interface AdminTopBarProps {
  adminEmail: string;
  onOpenMobileSidebar: () => void;
  collapsed: boolean;
}

export default function AdminTopBar({
  adminEmail,
  onOpenMobileSidebar,
  collapsed,
}: AdminTopBarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams?.get("tab");

  let pageTitle = "Dashboard Overview";
  let sectionName = "Overview";

  if (pathname.includes("/doctors")) {
    sectionName = "Clinical Team";
    pageTitle = "Doctor Management";
  } else if (pathname.includes("/departments")) {
    sectionName = "Clinical Structure";
    pageTitle = "Department Management";
  } else if (pathname.includes("/treatments")) {
    sectionName = "Orthopaedic Care";
    pageTitle = "Treatment Management";
  } else if (pathname.includes("/facilities")) {
    sectionName = "Infrastructure";
    pageTitle = "Facilities Management";
  } else if (pathname.includes("/enquiries")) {
    sectionName = "Patient Communication";
    pageTitle = "Enquiry Management";
  } else if (pathname.includes("/gallery")) {
    sectionName = "Media Management";
    pageTitle = "Hospital Gallery Management";
  } else if (pathname.includes("/website-content")) {
    sectionName = "Website CMS";
    switch (currentTab) {
      case "homepage":
        pageTitle = "Homepage Management";
        break;
      case "about":
        pageTitle = "About Hospital";
        break;
      case "contact":
        pageTitle = "Contact Information";
        break;
      case "maps":
      case "location":
        pageTitle = "Location & Maps";
        break;
      case "seo":
        pageTitle = "SEO & Metadata";
        break;
      case "footer":
      case "legal":
        pageTitle = "Website Settings";
        break;
      default:
        pageTitle = "Website Content Studio";
    }
  } else if (currentTab === "account") {
    sectionName = "Security";
    pageTitle = "Admin User Management";
  }

  const initials = adminEmail ? adminEmail.slice(0, 2).toUpperCase() : "AD";
  const publicWebsiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <header
      className={`sticky top-0 z-30 flex h-18 items-center justify-between border-b border-[#E2E8F0] bg-white/95 px-4 sm:px-8 backdrop-blur-xs transition-all duration-300 ${
        collapsed ? "lg:ml-20" : "lg:ml-64"
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="flex lg:hidden h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F1F5F9] text-[#102344] hover:border-[#147D85] hover:text-[#147D85] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
          title="Open Navigation"
        >
          <Menu size={18} />
        </button>

        <div>
          <nav
            aria-label="Breadcrumb"
            className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B]"
          >
            <span>NALVIN Admin</span>
            <ChevronRight size={12} />
            <span>{sectionName}</span>
            <ChevronRight size={12} />
            <span className="text-[#147D85]">{pageTitle}</span>
          </nav>
          <h1 className="text-base sm:text-lg font-bold text-[#102344]">{pageTitle}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <a
          href={publicWebsiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F1F5F9] px-3.5 py-2 text-xs font-bold text-[#102344] hover:border-[#147D85] hover:bg-[#EFF8F8] hover:text-[#147D85] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
        >
          <span>Public Site</span>
          <ExternalLink size={13} />
        </a>

        <div className="flex items-center gap-2.5 rounded-md border border-[#E2E8F0] bg-[#F7FAFC] px-3 py-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded bg-[#102344] text-[11px] font-bold text-white">
            {initials}
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-bold text-[#17243B] leading-none">{adminEmail}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-[#147D85]">
              <ShieldCheck size={11} />
              <span>Authorized Admin</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
