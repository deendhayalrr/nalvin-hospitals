"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import SupabaseSetupBanner from "@/components/admin/SupabaseSetupBanner";

export interface FieldConfig {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "checkbox" | "tags";
  required?: boolean;
  placeholder?: string;
}

interface EntityManagerProps {
  title: string;
  subtitle: string;
  tableName: string;
  fields: FieldConfig[];
  defaultRecords: Array<Record<string, unknown>>;
  slugSourceField?: string;
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function EntityManager({
  title,
  subtitle,
  tableName,
  fields,
  defaultRecords,
  slugSourceField,
}: EntityManagerProps) {
  const [records, setRecords] = useState<Array<Record<string, unknown>>>([]);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const loadRecords = useCallback(async () => {
    setLoading(true);
    const isConfig = isSupabaseConfigured();
    setConfigured(isConfig);
    const supabase = getSupabaseClient();

    if (!isConfig || !supabase) {
      setRecords(defaultRecords);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from(tableName)
        .select("*")
        .order("display_order", { ascending: true });
      if (error) throw error;
      setRecords((data && data.length > 0 ? data : defaultRecords) as Array<Record<string, unknown>>);
    } catch (err) {
      console.error(`[Admin ${tableName}] Load error:`, err);
      setRecords(defaultRecords);
    } finally {
      setLoading(false);
    }
  }, [tableName, defaultRecords]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  const openCreateModal = () => {
    setEditingId(null);
    const initial: Record<string, unknown> = { is_published: true, display_order: records.length + 1 };
    fields.forEach((f) => {
      if (f.type === "checkbox") initial[f.key] = false;
      else if (f.type === "number") initial[f.key] = records.length + 1;
      else if (f.type === "tags") initial[f.key] = [];
      else initial[f.key] = "";
    });
    setFormState(initial);
    setModalOpen(true);
  };

  const openEditModal = (item: Record<string, unknown>) => {
    setEditingId(String(item.id));
    setFormState({ ...item });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!configured) {
      setFeedback({
        type: "error",
        text: "Connect your Nalvin Supabase project in .env.local to save changes to the database.",
      });
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) return;

    setSaving(true);
    try {
      const payload: Record<string, unknown> = { ...formState };
      if (slugSourceField && !payload.slug && typeof payload[slugSourceField] === "string") {
        payload.slug = toSlug(payload[slugSourceField] as string);
      }

      if (editingId) {
        const { id: _id, created_at: _c, updated_at: _u, ...updateData } = payload;
        const { error } = await supabase.from(tableName).update(updateData).eq("id", editingId);
        if (error) throw error;
        setFeedback({ type: "success", text: "Record updated successfully." });
      } else {
        const { id: _id, ...insertData } = payload;
        const { error } = await supabase.from(tableName).insert([insertData]);
        if (error) throw error;
        setFeedback({ type: "success", text: "Record created successfully." });
      }

      setModalOpen(false);
      await loadRecords();
    } catch (err: unknown) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save record.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item: Record<string, unknown>) => {
    if (!configured) {
      setFeedback({ type: "error", text: "Supabase is not configured yet." });
      return;
    }
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase
      .from(tableName)
      .update({ is_published: !item.is_published })
      .eq("id", item.id);
    if (!error) {
      await loadRecords();
      setFeedback({
        type: "success",
        text: `Item ${!item.is_published ? "published" : "moved to draft"}.`,
      });
    }
  };

  const handleDelete = async (item: Record<string, unknown>) => {
    if (!confirm(`Delete "${String(item.name || item.title)}"? This action cannot be undone.`)) {
      return;
    }
    if (!configured) {
      setFeedback({ type: "error", text: "Supabase is not configured yet." });
      return;
    }
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from(tableName).delete().eq("id", item.id);
    if (!error) {
      await loadRecords();
      setFeedback({ type: "success", text: "Record deleted." });
    }
  };

  const filtered = records.filter((r) => {
    const label = String(r.name || r.title || "").toLowerCase();
    const matchesSearch = !search || label.includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all"
        ? true
        : statusFilter === "published"
          ? Boolean(r.is_published)
          : !r.is_published;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {!configured && <SupabaseSetupBanner configured={false} />}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#E8E5DC] bg-white p-6">
        <div>
          <h2 className="text-xl font-bold text-[#101E3A]">{title}</h2>
          <p className="mt-1 text-sm text-[#26354A]">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-md bg-[#101E3A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#147D85] transition-colors shrink-0"
        >
          <Plus size={15} />
          <span>Add New</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-[#42B89A]/40 bg-[#DCECE8]/60 text-[#101E3A]"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 size={16} className="text-[#147D85]" />
          ) : (
            <AlertCircle size={16} className="text-red-600" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Search & Status Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#26354A]/60" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or name..."
            className="w-full rounded-md border border-[#E8E5DC] bg-white pl-9 pr-3 py-2 text-sm focus:border-[#147D85] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          {(["all", "published", "draft"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-md px-3 py-1.5 text-xs font-bold capitalize border transition-colors ${
                statusFilter === status
                  ? "bg-[#101E3A] text-white border-[#101E3A]"
                  : "bg-white text-[#26354A] border-[#E8E5DC] hover:border-[#147D85]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Data Table */}
      <div className="rounded-xl border border-[#E8E5DC] bg-white overflow-hidden">
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2 text-sm text-[#26354A]">
            <Loader2 size={18} className="animate-spin text-[#147D85]" />
            <span>Loading records...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#26354A]">
            No matching records found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F7F5EF] border-b border-[#E8E5DC] text-[11px] font-bold uppercase tracking-wider text-[#26354A]">
                <tr>
                  <th className="px-5 py-3.5">Title / Name</th>
                  <th className="px-5 py-3.5">Details</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5DC]">
                {filtered.map((item) => {
                  const displayTitle = String(item.name || item.title || "Untitled");
                  const detail = String(
                    item.qualification || item.tagline || item.category || item.summary || ""
                  );
                  return (
                    <tr key={String(item.id)} className="hover:bg-[#F7F5EF]/50">
                      <td className="px-5 py-4 font-bold text-[#101E3A]">{displayTitle}</td>
                      <td className="px-5 py-4 text-xs text-[#26354A] max-w-md truncate">
                        {detail || "—"}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded px-2.5 py-0.5 text-[11px] font-bold ${
                            item.is_published
                              ? "bg-[#DCECE8] text-[#147D85]"
                              : "bg-[#F7F5EF] text-[#26354A]"
                          }`}
                        >
                          {item.is_published ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(item)}
                          title={item.is_published ? "Unpublish" : "Publish"}
                          className="inline-flex items-center gap-1 rounded border border-[#E8E5DC] px-2.5 py-1 text-xs font-semibold text-[#101E3A] hover:border-[#147D85]"
                        >
                          {item.is_published ? <EyeOff size={13} /> : <Eye size={13} />}
                          <span>{item.is_published ? "Unpublish" : "Publish"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="inline-flex items-center gap-1 rounded border border-[#E8E5DC] px-2.5 py-1 text-xs font-semibold text-[#101E3A] hover:border-[#147D85]"
                        >
                          <Edit3 size={13} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          className="inline-flex items-center gap-1 rounded border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={13} />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101E3A]/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-xl border border-[#E8E5DC] bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E5DC] bg-[#F7F5EF]">
              <h3 className="text-base font-bold text-[#101E3A]">
                {editingId ? `Edit ${title}` : `Add ${title}`}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded p-1 text-[#26354A] hover:bg-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {fields.map((field) => (
                <div key={field.key}>
                  {field.type === "checkbox" ? (
                    <label className="flex items-center gap-2.5 text-sm font-semibold text-[#101E3A]">
                      <input
                        type="checkbox"
                        checked={Boolean(formState[field.key])}
                        onChange={(e) =>
                          setFormState({ ...formState, [field.key]: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#147D85]"
                      />
                      <span>{field.label}</span>
                    </label>
                  ) : field.type === "textarea" ? (
                    <>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#101E3A] mb-1">
                        {field.label}
                      </label>
                      <textarea
                        rows={3}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={String(formState[field.key] ?? "")}
                        onChange={(e) =>
                          setFormState({ ...formState, [field.key]: e.target.value })
                        }
                        className="w-full rounded-md border border-[#E8E5DC] px-3 py-2 text-sm focus:border-[#147D85] focus:outline-none"
                      />
                    </>
                  ) : field.type === "tags" ? (
                    <>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#101E3A] mb-1">
                        {field.label} (comma-separated)
                      </label>
                      <input
                        type="text"
                        placeholder={field.placeholder}
                        value={
                          Array.isArray(formState[field.key])
                            ? (formState[field.key] as string[]).join(", ")
                            : String(formState[field.key] ?? "")
                        }
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            [field.key]: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full rounded-md border border-[#E8E5DC] px-3 py-2 text-sm focus:border-[#147D85] focus:outline-none"
                      />
                    </>
                  ) : (
                    <>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#101E3A] mb-1">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={String(formState[field.key] ?? "")}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            [field.key]:
                              field.type === "number" ? Number(e.target.value) : e.target.value,
                          })
                        }
                        className="w-full rounded-md border border-[#E8E5DC] px-3 py-2 text-sm focus:border-[#147D85] focus:outline-none"
                      />
                    </>
                  )}
                </div>
              ))}

              <div className="pt-4 border-t border-[#E8E5DC] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-md border border-[#E8E5DC] px-4 py-2 text-xs font-bold text-[#26354A] hover:bg-[#F7F5EF]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-[#101E3A] px-5 py-2 text-xs font-bold text-white hover:bg-[#147D85] disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
