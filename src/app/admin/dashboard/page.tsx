"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  UserRound,
  Building2,
  Stethoscope,
  Hospital,
  Images,
  MessageSquare,
  Globe,
  ArrowRight,
  UserPlus,
  UserMinus,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import SupabaseSetupBanner from "@/components/admin/SupabaseSetupBanner";
import { AdminUserRecord } from "@/lib/admin-auth";
import {
  getAdminUsersList,
  authorizeAdminUserAction,
  revokeAdminUserAction,
} from "@/app/actions/admin-auth";

function DashboardContent() {
  const searchParams = useSearchParams();
  const showAccountTab = searchParams?.get("tab") === "account";

  const [configured, setConfigured] = useState(false);
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({
    doctors: 1,
    departments: 3,
    treatments: 5,
    facilities: 3,
    gallery: 0,
    enquiries: 0,
  });

  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminRole, setNewAdminRole] = useState("admin");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      const isConfig = isSupabaseConfigured();
      setConfigured(isConfig);
      const supabase = getSupabaseClient();
      if (!isConfig || !supabase) {
        setLoading(false);
        return;
      }

      try {
        const [d, dep, tr, fac, gal, enq] = await Promise.all([
          supabase.from("doctors").select("id", { count: "exact", head: true }),
          supabase.from("departments").select("id", { count: "exact", head: true }),
          supabase.from("treatments").select("id", { count: "exact", head: true }),
          supabase.from("facilities").select("id", { count: "exact", head: true }),
          supabase.from("gallery_images").select("id", { count: "exact", head: true }),
          supabase.from("enquiries").select("id", { count: "exact", head: true }),
        ]);

        setCounts({
          doctors: d.count ?? 1,
          departments: dep.count ?? 3,
          treatments: tr.count ?? 5,
          facilities: fac.count ?? 3,
          gallery: gal.count ?? 0,
          enquiries: enq.count ?? 0,
        });

        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          const res = await getAdminUsersList(session.access_token);
          if (res.success && res.users) {
            setAdminUsers(res.users);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const handleAuthorizeAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg(null);
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) return;

    setActionLoading(true);
    try {
      const res = await authorizeAdminUserAction(
        session.access_token,
        newAdminEmail,
        newAdminRole,
        newAdminName
      );
      if (res.success) {
        setActionMsg({ type: "success", text: `Authorized ${newAdminEmail} as ${newAdminRole}.` });
        setNewAdminEmail("");
        setNewAdminName("");
        const updated = await getAdminUsersList(session.access_token);
        if (updated.users) setAdminUsers(updated.users);
      } else {
        setActionMsg({ type: "error", text: res.message || "Failed to authorize admin." });
      }
    } finally {
      setActionLoading(false);
    }
  };

  const handleRevokeAdmin = async (email: string) => {
    if (!confirm(`Revoke admin access for ${email}?`)) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) return;

    const res = await revokeAdminUserAction(session.access_token, email);
    if (res.success) {
      setActionMsg({ type: "success", text: `Revoked access for ${email}.` });
      const updated = await getAdminUsersList(session.access_token);
      if (updated.users) setAdminUsers(updated.users);
    }
  };

  const modules = [
    { title: "Doctors", count: counts.doctors, href: "/admin/dashboard/doctors", icon: UserRound },
    { title: "Departments", count: counts.departments, href: "/admin/dashboard/departments", icon: Building2 },
    { title: "Treatments", count: counts.treatments, href: "/admin/dashboard/treatments", icon: Stethoscope },
    { title: "Facilities", count: counts.facilities, href: "/admin/dashboard/facilities", icon: Hospital },
    { title: "Gallery Photos", count: counts.gallery, href: "/admin/dashboard/gallery", icon: Images },
    { title: "Enquiries", count: counts.enquiries, href: "/admin/dashboard/enquiries", icon: MessageSquare },
  ];

  return (
    <div className="space-y-6">
      {!configured && <SupabaseSetupBanner configured={false} />}

      {/* Welcome Banner */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded bg-[#E6F4F4] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#147D85]">
            <ShieldCheck size={13} />
            <span>NALVIN HOSPITAL CMS</span>
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#102344]">
            Hospital Content &amp; Operations Console
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Manage doctors, orthopaedic departments, treatments, facilities, gallery photography, and enquiries.
          </p>
        </div>
        <Link
          href="/admin/dashboard/website-content?tab=homepage"
          className="inline-flex items-center gap-2 rounded-md bg-[#147D85] px-5 py-3 text-xs font-bold text-white hover:bg-[#0F646B] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
        >
          <Globe size={15} />
          <span>Website Content Studio</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Module Stats Grid */}
      {!showAccountTab && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.title}
                href={mod.href}
                className="rounded-xl border border-[#E2E8F0] bg-white p-6 hover:border-[#147D85] transition-colors flex items-center justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
              >
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    {mod.title}
                  </p>
                  <p className="text-3xl font-bold text-[#17243B]">
                    {loading ? "—" : mod.count}
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFF8F8] border border-[#E2E8F0] text-[#147D85] group-hover:bg-[#147D85] group-hover:text-white group-hover:border-[#147D85] transition-colors">
                  <Icon size={20} />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Admin User Management */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-[#102344]">Admin User Management</h3>
          <p className="mt-1 text-sm text-[#64748B]">
            Add or revoke authorized NALVIN HOSPITAL administrators (requires existing Supabase Auth user).
          </p>
        </div>

        {actionMsg && (
          <div
            className={`flex items-center gap-2 rounded-lg border p-3.5 text-sm ${
              actionMsg.type === "success"
                ? "border-[#15803D]/30 bg-[#DCFCE7] text-[#17243B]"
                : "border-[#DC2626]/30 bg-[#FEF2F2] text-[#DC2626]"
            }`}
          >
            {actionMsg.type === "success" ? (
              <CheckCircle2 size={16} className="text-[#15803D]" />
            ) : (
              <AlertCircle size={16} className="text-[#DC2626]" />
            )}
            <span>{actionMsg.text}</span>
          </div>
        )}

        <form onSubmit={handleAuthorizeAdmin} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="email"
            required
            placeholder="admin@nalvinhospital.com"
            value={newAdminEmail}
            onChange={(e) => setNewAdminEmail(e.target.value)}
            className="rounded-md border border-[#E2E8F0] px-3 py-2 text-sm text-[#17243B] focus:border-[#147D85] focus:outline-none focus:ring-2 focus:ring-[#147D85]/20"
          />
          <input
            type="text"
            placeholder="Full Name"
            value={newAdminName}
            onChange={(e) => setNewAdminName(e.target.value)}
            className="rounded-md border border-[#E2E8F0] px-3 py-2 text-sm text-[#17243B] focus:border-[#147D85] focus:outline-none focus:ring-2 focus:ring-[#147D85]/20"
          />
          <select
            value={newAdminRole}
            onChange={(e) => setNewAdminRole(e.target.value)}
            className="rounded-md border border-[#E2E8F0] px-3 py-2 text-sm text-[#17243B] focus:border-[#147D85] focus:outline-none focus:ring-2 focus:ring-[#147D85]/20"
          >
            <option value="admin">Admin</option>
            <option value="super_admin">Super Admin</option>
            <option value="editor">Editor</option>
          </select>
          <button
            type="submit"
            disabled={actionLoading || !configured}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#147D85] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F646B] disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
          >
            <UserPlus size={15} />
            <span>{actionLoading ? "Saving..." : "Authorize Admin"}</span>
          </button>
        </form>

        {adminUsers.length > 0 && (
          <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F1F5F9] border-b border-[#E2E8F0] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                <tr>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {adminUsers.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-3 font-semibold text-[#17243B]">{u.email}</td>
                    <td className="px-4 py-3 text-xs uppercase font-bold text-[#147D85]">{u.role}</td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">
                      {u.is_active ? "Active" : "Revoked"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {u.is_active && (
                        <button
                          type="button"
                          onClick={() => handleRevokeAdmin(u.email)}
                          className="inline-flex items-center gap-1 rounded border border-[#DC2626]/30 px-2.5 py-1 text-xs font-semibold text-[#DC2626] hover:bg-[#FEF2F2] transition-colors"
                        >
                          <UserMinus size={13} />
                          <span>Revoke</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 flex items-center justify-center">
          <Loader2 size={24} className="animate-spin text-[#147D85]" />
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
