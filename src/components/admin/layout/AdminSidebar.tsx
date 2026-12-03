"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  Building2,
  Stethoscope,
  Hospital,
  Images,
  MessageSquare,
  Globe,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
  FileText,
  Phone,
  Search,
  Settings,
} from "lucide-react";
import { signOutAdmin } from "@/lib/admin-auth";

interface AdminSidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const primaryNav = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, exact: true },
  { label: "Doctors", href: "/admin/dashboard/doctors", icon: UserRound },
  { label: "Departments", href: "/admin/dashboard/departments", icon: Building2 },
  { label: "Treatments", href: "/admin/dashboard/treatments", icon: Stethoscope },
  { label: "Facilities", href: "/admin/dashboard/facilities", icon: Hospital },
  { label: "Gallery", href: "/admin/dashboard/gallery", icon: Images },
  { label: "Enquiries", href: "/admin/dashboard/enquiries", icon: MessageSquare },
];

const cmsNav = [
  { label: "Homepage", href: "/admin/dashboard/website-content?tab=homepage", icon: Globe, tab: "homepage" },
  { label: "About Hospital", href: "/admin/dashboard/website-content?tab=about", icon: FileText, tab: "about" },
  { label: "Contact & Maps", href: "/admin/dashboard/website-content?tab=contact", icon: Phone, tab: "contact" },
  { label: "SEO & Metadata", href: "/admin/dashboard/website-content?tab=seo", icon: Search, tab: "seo" },
  { label: "Website Settings", href: "/admin/dashboard/website-content?tab=footer", icon: Settings, tab: "footer" },
  { label: "Admin Users", href: "/admin/dashboard?tab=account", icon: Users, tab: "account" },
];

export default function AdminSidebar({
  mobileOpen,
  setMobileOpen,
  collapsed,
  setCollapsed,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams?.get("tab");

  const handleSignOut = async () => {
    if (confirm("Are you sure you want to sign out of the NALVIN HOSPITAL Admin Portal?")) {
      await signOutAdmin();
      window.location.href = "/admin/login";
    }
  };

  const renderNavLink = (item: {
    label: string;
    href: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    exact?: boolean;
    tab?: string;
  }) => {
    const Icon = item.icon;
    let isActive = false;
    if (item.tab) {
      isActive = currentTab === item.tab;
    } else if (item.exact) {
      isActive = pathname === item.href && !currentTab;
    } else {
      isActive = pathname.startsWith(item.href);
    }

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setMobileOpen(false)}
        title={collapsed ? item.label : undefined}
        className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
          isActive
            ? "bg-[#101E3A] text-white"
            : "text-[#26354A] hover:bg-[#F7F5EF] hover:text-[#101E3A]"
        } ${collapsed ? "justify-center px-2" : ""}`}
      >
        <Icon size={17} className={isActive ? "text-[#42B89A]" : "text-[#147D85]"} />
        {!collapsed && <span className="truncate">{item.label}</span>}
      </Link>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E8E5DC]">
      <div>
        {/* Brand Header */}
        <div className="flex h-18 items-center justify-between px-4 border-b border-[#E8E5DC]">
          {!collapsed && (
            <Link href="/admin/dashboard" className="relative h-10 w-36 block">
              <Image
                src="/images/nalvin-hospital-logo.png"
                alt="NALVIN HOSPITAL"
                fill
                className="object-contain object-left"
                sizes="144px"
              />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E8E5DC] bg-[#F7F5EF] text-[#101E3A] hover:border-[#147D85]"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E8E5DC] text-[#101E3A]"
            aria-label="Close sidebar"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation Groups */}
        <div className="p-3 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
          <div className="space-y-1">
            {!collapsed && (
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#147D85]">
                Hospital Modules
              </p>
            )}
            {primaryNav.map(renderNavLink)}
          </div>

          <div className="space-y-1 pt-4 border-t border-[#E8E5DC]">
            {!collapsed && (
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#147D85]">
                CMS &amp; Settings
              </p>
            )}
            {cmsNav.map(renderNavLink)}
          </div>
        </div>
      </div>

      {/* Sign Out Footer */}
      <div className="p-3 border-t border-[#E8E5DC] bg-[#F7F5EF]/60">
        <button
          type="button"
          onClick={handleSignOut}
          className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 transition-colors ${
            collapsed ? "justify-center px-2" : ""
          }`}
        >
          <LogOut size={17} />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-40 transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#101E3A]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-64 z-50">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
