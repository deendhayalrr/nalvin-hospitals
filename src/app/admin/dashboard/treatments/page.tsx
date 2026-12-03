"use client";

import EntityManager from "@/components/admin/crud/EntityManager";
import { DEFAULT_TREATMENTS } from "@/lib/nalvin-data";

export default function AdminTreatmentsPage() {
  return (
    <EntityManager
      title="Treatments & Specialities"
      subtitle="Manage orthopaedic treatments, procedure descriptions, and care highlights."
      tableName="treatments"
      slugSourceField="title"
      defaultRecords={DEFAULT_TREATMENTS as unknown as Array<Record<string, unknown>>}
      fields={[
        { key: "title", label: "Treatment Title", type: "text", required: true },
        { key: "slug", label: "URL Slug", type: "text" },
        { key: "summary", label: "Short Summary", type: "textarea" },
        { key: "description", label: "Detailed Overview", type: "textarea" },
        { key: "highlights", label: "Key Highlights", type: "tags" },
        { key: "image_url", label: "Image URL", type: "text" },
        { key: "display_order", label: "Display Order", type: "number" },
        { key: "is_published", label: "Published", type: "checkbox" },
      ]}
    />
  );
}
