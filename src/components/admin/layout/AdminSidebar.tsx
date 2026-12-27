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

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  exact?: boolean;
  tab?: string;
  matchTabs?: string[];
  disabled?: boolean;
}

const primaryNav: NavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, exact: true },
  { label: "Doctors", href: "/admin/dashboard/doctors", icon: UserRound },
  { label: "Departments", href: "/admin/dashboard/departments", icon: Building2 },
  { label: "Treatments", href: "/admin/dashboard/treatments", icon: Stethoscope },
  { label: "Facilities", href: "/admin/dashboard/facilities", icon: Hospital },
  { label: "Gallery", href: "/admin/dashboard/gallery", icon: Images },
  { label: "Enquiries", href: "/admin/dashboard/enquiries", icon: MessageSquare },
];

const cmsNav: NavItem[] = [
  { label: "Homepage", href: "/admin/dashboard/website-content?tab=homepage", icon: Globe, tab: "homepage" },
  { label: "About Hospital", href: "/admin/dashboard/website-content?tab=about", icon: FileText, tab: "about" },
  {
    label: "Contact & Maps",
    href: "/admin/dashboard/website-content?tab=contact",
    icon: Phone,
    tab: "contact",
    matchTabs: ["contact", "maps", "location"],
  },
  { label: "SEO & Metadata", href: "/admin/dashboard/website-content?tab=seo", icon: Search, tab: "seo" },
  {
    label: "Website Settings",
    href: "/admin/dashboard/website-content?tab=footer",
    icon: Settings,
    tab: "footer",
    matchTabs: ["footer", "social", "legal", "services"],
  },
  { label: "Admin Users", href: "/admin/dashboard?tab=account", icon: Users, tab: "account" },
];

interface SidebarNavItemProps {
  item: NavItem;
  isActive: boolean;
  collapsed: boolean;
  onNavigate: () => void;
}

function SidebarNavItem({ item, isActive, collapsed, onNavigate }: SidebarNavItemProps) {
  const Icon = item.icon;

  const stateClasses = item.disabled
    ? "opacity-50 pointer-events-none text-[#64748B]"
    : isActive
      ? "bg-[#E6F4F4] text-[#147D85] before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-[3px] before:rounded-r-full before:bg-[#147D85]"
      : "bg-transparent text-[#17243B] hover:bg-[#EFF8F8] hover:text-[#102344]";

  const iconClasses = item.disabled
    ? "text-[#64748B]"
    : "text-[#147D85]";

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      aria-disabled={item.disabled || undefined}
      title={collapsed ? item.label : undefined}
      className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40 focus-visible:ring-offset-1 ${stateClasses} ${
        collapsed ? "justify-center px-2" : ""
      }`}
    >
      <Icon size={17} className={`shrink-0 ${iconClasses}`} />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </Link>
  );
}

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

  const isNavItemActive = (item: NavItem): boolean => {
    if (item.tab) {
      if (item.tab === "account") {
        return pathname === "/admin/dashboard" && currentTab === "account";
      }
      const tabsToMatch = item.matchTabs || [item.tab];
      return pathname.startsWith("/admin/dashboard/website-content") && Boolean(currentTab && tabsToMatch.includes(currentTab));
    }
    if (item.exact) {
      return pathname === item.href && currentTab !== "account";
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const renderNavLink = (item: NavItem) => (
    <SidebarNavItem
      key={item.href}
      item={item}
      isActive={isNavItemActive(item)}
      collapsed={collapsed}
      onNavigate={() => setMobileOpen(false)}
    />
  );

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E2E8F0]">
      <div>
        {/* Brand Header */}
        <div className="flex h-18 items-center justify-between px-4 border-b border-[#E2E8F0]">
          {!collapsed && (
            <Link
              href="/admin/dashboard"
              className="relative h-10 w-36 block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
            >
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
            className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F1F5F9] text-[#102344] hover:border-[#147D85] hover:bg-[#EFF8F8] hover:text-[#147D85] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F1F5F9] text-[#102344] hover:border-[#147D85] hover:text-[#147D85] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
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

          <div className="space-y-1 pt-4 border-t border-[#E2E8F0]">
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
      <div className="p-3 border-t border-[#E2E8F0] bg-[#F7FAFC]">
        <button
          type="button"
          onClick={handleSignOut}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#DC2626] hover:bg-[#FEF2F2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/30 ${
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
            className="fixed inset-0 bg-[#102344]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-64 z-50">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
