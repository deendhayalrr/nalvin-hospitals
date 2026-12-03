"use client";

import EntityManager from "@/components/admin/crud/EntityManager";
import { DEFAULT_DOCTORS } from "@/lib/nalvin-data";

export default function AdminDoctorsPage() {
  return (
    <EntityManager
      title="Doctor Profiles"
      subtitle="Manage hospital doctors, qualifications, confirmed specialities, and publication status."
      tableName="doctors"
      slugSourceField="name"
      defaultRecords={DEFAULT_DOCTORS as unknown as Array<Record<string, unknown>>}
      fields={[
        { key: "name", label: "Doctor Name", type: "text", required: true, placeholder: "Dr. M. Venkatesh" },
        { key: "slug", label: "URL Slug", type: "text", placeholder: "dr-m-venkatesh" },
        { key: "qualification", label: "Qualification", type: "text", required: true, placeholder: "MS Ortho" },
        { key: "specialities", label: "Confirmed Specialities", type: "tags", placeholder: "Orthopaedic Trauma Surgery, Knee Arthroscopic Surgery" },
        { key: "bio", label: "Profile Summary", type: "textarea", placeholder: "Verified clinical overview" },
        { key: "image_url", label: "Portrait Image URL", type: "text", placeholder: "Supabase Storage URL" },
        { key: "display_order", label: "Display Order", type: "number" },
        { key: "is_featured", label: "Feature on Homepage", type: "checkbox" },
        { key: "is_published", label: "Published", type: "checkbox" },
      ]}
    />
  );
}
