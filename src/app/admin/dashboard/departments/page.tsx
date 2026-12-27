"use client";

import EntityManager from "@/components/admin/crud/EntityManager";
import { DEFAULT_DEPARTMENTS } from "@/lib/nalvin-data";

export default function AdminDepartmentsPage() {
  return (
    <EntityManager
      title="Departments"
      subtitle="Manage orthopaedic departments displayed on the public website."
      tableName="departments"
      slugSourceField="name"
      defaultRecords={DEFAULT_DEPARTMENTS as unknown as Array<Record<string, unknown>>}
      fields={[
        { key: "name", label: "Department Name", type: "text", required: true },
        { key: "slug", label: "URL Slug", type: "text", placeholder: "auto-generated-from-name" },
        { key: "tagline", label: "Tagline", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "image_url", label: "Department Image", type: "image" },
        { key: "display_order", label: "Display Order", type: "number" },
        { key: "is_published", label: "Published", type: "checkbox" },
      ]}
    />
  );
}
