"use client";

import EntityManager from "@/components/admin/crud/EntityManager";
import { DEFAULT_FACILITIES } from "@/lib/nalvin-data";

export default function AdminFacilitiesPage() {
  return (
    <EntityManager
      title="Hospital Facilities"
      subtitle="Manage infrastructure and clinical facility showcases."
      tableName="facilities"
      defaultRecords={DEFAULT_FACILITIES as unknown as Array<Record<string, unknown>>}
      fields={[
        { key: "title", label: "Facility Title", type: "text", required: true },
        { key: "category", label: "Category", type: "text", placeholder: "Patient Comfort / Clinical Safety" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "image_url", label: "Image URL", type: "text" },
        { key: "display_order", label: "Display Order", type: "number" },
        { key: "is_published", label: "Published", type: "checkbox" },
      ]}
    />
  );
}
