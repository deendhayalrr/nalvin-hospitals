"use client";

import { useEffect, useState } from "react";
import EntityManager, { SelectOption } from "@/components/admin/crud/EntityManager";
import { DEFAULT_TREATMENTS } from "@/lib/nalvin-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export default function AdminTreatmentsPage() {
  const [departmentOptions, setDepartmentOptions] = useState<SelectOption[]>([]);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase
      .from("departments")
      .select("id, name, is_published")
      .order("display_order", { ascending: true })
      .then(({ data, error }) => {
        if (error || !data) return;
        setDepartmentOptions(
          data.map((d: { id: string; name: string; is_published?: boolean }) => ({
            value: d.id,
            label: d.is_published ? d.name : `${d.name} (Draft)`,
          }))
        );
      });
  }, []);

  return (
    <EntityManager
      title="Treatments & Specialities"
      subtitle="Manage orthopaedic treatments, procedure descriptions, department links, and care highlights."
      tableName="treatments"
      slugSourceField="title"
      defaultRecords={DEFAULT_TREATMENTS as unknown as Array<Record<string, unknown>>}
      fields={[
        { key: "title", label: "Treatment Title", type: "text", required: true },
        { key: "slug", label: "URL Slug", type: "text", placeholder: "auto-generated-from-title" },
        {
          key: "department_id",
          label: "Related Department",
          type: "select",
          options: departmentOptions,
          emptyOptionLabel: "— No Department —",
          emptyStateNote:
            "No departments exist in the database yet. Create departments first to link treatments.",
        },
        { key: "summary", label: "Short Summary", type: "textarea" },
        { key: "description", label: "Detailed Overview", type: "textarea" },
        { key: "highlights", label: "Key Highlights", type: "tags" },
        { key: "image_url", label: "Treatment Image", type: "image" },
        { key: "display_order", label: "Display Order", type: "number" },
        { key: "is_published", label: "Published", type: "checkbox" },
      ]}
    />
  );
}
