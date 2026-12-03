export type GalleryCategory =
  | "Hospital Infrastructure"
  | "Reception and Waiting Area"
  | "Treatment Facilities"
  | "Medical Equipment"
  | "Doctors and Medical Team"
  | "Patient Care Environment"
  | "Hospital Activities";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Hospital Infrastructure",
  "Reception and Waiting Area",
  "Treatment Facilities",
  "Medical Equipment",
  "Doctors and Medical Team",
  "Patient Care Environment",
  "Hospital Activities",
];

export type GalleryImage = {
  id: string;
  title: string;
  caption?: string | null;
  category: GalleryCategory;
  storage_path: string;
  public_url: string;
  alt_text?: string | null;
  is_featured?: boolean;
  display_order?: number;
  is_published?: boolean;
  created_at: string;
  updated_at?: string;
};
