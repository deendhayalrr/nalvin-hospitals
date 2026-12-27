"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, Trash2, Loader2, MessageSquare, AlertCircle } from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { EnquiryRecord } from "@/lib/nalvin-data";
import SupabaseSetupBanner from "@/components/admin/SupabaseSetupBanner";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [configured, setConfigured] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    const isConfig = isSupabaseConfigured();
    setConfigured(isConfig);
    const supabase = getSupabaseClient();
    if (!isConfig || !supabase) {
      setEnquiries([]);
      setError("Supabase is not configured. Unable to load enquiries.");
      setLoading(false);
      return;
    }

    try {
      const { data, error: dbError } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });
      if (dbError) throw dbError;
      setEnquiries((data || []) as EnquiryRecord[]);
    } catch (err: unknown) {
      setEnquiries([]);
      setError(err instanceof Error ? err.message : "Failed to load enquiries from Supabase.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  const updateStatus = async (id: string, status: EnquiryRecord["status"]) => {
    setError(null);
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error: dbError } = await supabase.from("enquiries").update({ status }).eq("id", id);
    if (dbError) {
      setError(dbError.message);
      return;
    }
    await loadEnquiries();
  };

  const deleteEnquiry = async (id: string) => {
    if (!confirm("Delete this enquiry?")) return;
    setError(null);
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error: dbError } = await supabase.from("enquiries").delete().eq("id", id);
    if (dbError) {
      setError(dbError.message);
      return;
    }
    await loadEnquiries();
  };

  const filtered = enquiries.filter((item) => {
    const matchesSearch =
      !search ||
      item.full_name.toLowerCase().includes(search.toLowerCase()) ||
      item.phone.includes(search) ||
      item.department.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {!configured && <SupabaseSetupBanner configured={false} />}

      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
        <h2 className="text-xl font-bold text-[#101E3A]">Enquiry Management</h2>
        <p className="mt-1 text-sm text-[#26354A]">
          Review and manage public enquiries submitted via the Contact Us page.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#26354A]/60" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, or department..."
            className="w-full rounded-md border border-[#E2E8F0] bg-white pl-9 pr-3 py-2 text-sm text-[#17243B] focus:border-[#147D85] focus:outline-none focus:ring-2 focus:ring-[#147D85]/20"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", "new", "reviewed", "resolved", "archived"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`rounded-md px-3 py-1.5 text-xs font-bold capitalize border ${
                statusFilter === s
                  ? "bg-[#101E3A] text-white border-[#101E3A]"
                  : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#147D85] hover:text-[#147D85]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden">
        {error && (
          <div className="m-4 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={loadEnquiries}
              className="rounded border border-red-300 bg-white px-2.5 py-1 text-xs font-bold text-red-800 hover:bg-red-100"
            >
              Retry
            </button>
          </div>
        )}
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2 text-sm text-[#26354A]">
            <Loader2 size={18} className="animate-spin text-[#147D85]" />
            <span>Loading enquiries...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <MessageSquare size={24} className="mx-auto text-[#147D85]" />
            <p className="text-sm font-semibold text-[#101E3A]">No enquiries found</p>
            <p className="text-xs text-[#26354A]">
              Enquiries submitted through the public Contact page will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F1F5F9] border-b border-[#E2E8F0] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                <tr>
                  <th className="px-5 py-3.5">Sender</th>
                  <th className="px-5 py-3.5">Department</th>
                  <th className="px-5 py-3.5">Message</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F7FAFC]">
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#101E3A]">{item.full_name}</p>
                      <p className="text-xs text-[#26354A]">{item.phone}</p>
                      {item.email && <p className="text-xs text-[#147D85]">{item.email}</p>}
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-[#101E3A]">
                      {item.department}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#26354A] max-w-sm">
                      {item.message}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          updateStatus(item.id, e.target.value as EnquiryRecord["status"])
                        }
                        className="rounded border border-[#E2E8F0] px-2.5 py-1 text-xs font-semibold text-[#17243B] focus:border-[#147D85] focus:outline-none"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="resolved">Resolved</option>
                        <option value="archived">Archived</option>
                      </select>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => deleteEnquiry(item.id)}
                        className="inline-flex items-center gap-1 rounded border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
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
