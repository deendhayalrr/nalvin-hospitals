import { cache } from "react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export interface DoctorRecord {
  id: string;
  name: string;
  slug: string;
  qualification: string;
  specialities: string[];
  bio?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
  is_featured: boolean;
  display_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface DepartmentRecord {
  id: string;
  name: string;
  slug: string;
  tagline?: string | null;
  description?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
  display_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface TreatmentRecord {
  id: string;
  department_id?: string | null;
  title: string;
  slug: string;
  summary?: string | null;
  description?: string | null;
  highlights: string[];
  image_url?: string | null;
  image_alt?: string | null;
  display_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface FacilityRecord {
  id: string;
  title: string;
  category?: string | null;
  description?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
  display_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface EnquiryRecord {
  id: string;
  full_name: string;
  phone: string;
  email?: string | null;
  department: string;
  message: string;
  status: "new" | "reviewed" | "resolved" | "archived";
  created_at: string;
  updated_at?: string;
}

// ---------------------------------------------------------------------------
// Verified Defaults (Used when Supabase is not yet connected or empty)
// ---------------------------------------------------------------------------

export const DEFAULT_DOCTORS: DoctorRecord[] = [
  {
    id: "dr-m-venkatesh",
    name: "Dr. M. Venkatesh",
    slug: "dr-m-venkatesh",
    qualification: "MS Ortho",
    specialities: [
      "Orthopaedic Trauma Surgery",
      "Knee Arthroscopic Surgery",
      "Shoulder Arthroscopic Surgery",
      "Hip Replacement Surgery",
      "Knee Replacement Surgery",
    ],
    bio: "Dr. M. Venkatesh (MS Ortho) leads orthopaedic surgical and clinical care at NALVIN HOSPITAL.",
    image_url: null,
    image_alt: "Dr. M. Venkatesh, MS Ortho",
    is_featured: true,
    display_order: 1,
    is_published: true,
  },
];

export const DEFAULT_DEPARTMENTS: DepartmentRecord[] = [
  {
    id: "dept-trauma",
    name: "Orthopaedic Trauma Surgery",
    slug: "orthopaedic-trauma-surgery",
    tagline: "Fracture & Trauma Care",
    description:
      "Dedicated clinical evaluation and surgical management for orthopaedic trauma and bone injuries.",
    image_url: "/images/departments/fracture-trauma-care.jpg",
    image_alt: "Orthopaedic Trauma Surgery at NALVIN HOSPITAL",
    display_order: 1,
    is_published: true,
  },
  {
    id: "dept-arthroscopy",
    name: "Arthroscopic Surgery",
    slug: "arthroscopic-surgery",
    tagline: "Knee & Shoulder Arthroscopy",
    description:
      "Minimally invasive arthroscopic evaluation and surgical procedures for knee and shoulder joints.",
    image_url: "/images/departments/knee-shoulder-arthroscopy.jpg",
    image_alt: "Knee and Shoulder Arthroscopic Surgery at NALVIN HOSPITAL",
    display_order: 2,
    is_published: true,
  },
  {
    id: "dept-joint-replacement",
    name: "Joint Replacement Surgery",
    slug: "joint-replacement-surgery",
    tagline: "Hip & Knee Replacement",
    description:
      "Focused hip and knee joint replacement surgical care designed to support mobility and comfort.",
    image_url: "/images/departments/hip-knee-replacement.jpg",
    image_alt: "Hip and Knee Replacement Surgery at NALVIN HOSPITAL",
    display_order: 3,
    is_published: true,
  },
];

export const DEFAULT_TREATMENTS: TreatmentRecord[] = [
  {
    id: "tr-trauma",
    department_id: "dept-trauma",
    title: "Orthopaedic Trauma Surgery",
    slug: "orthopaedic-trauma-surgery",
    summary: "Surgical and clinical management for fractures and musculoskeletal trauma.",
    description:
      "NALVIN HOSPITAL provides structured assessment and surgical care for orthopaedic trauma, fractures, and acute bone injuries under Dr. M. Venkatesh (MS Ortho).",
    highlights: ["Fracture Evaluation", "Trauma Stabilization", "Post-Operative Follow-Up"],
    image_url: "/images/treatments/orthopaedic-trauma-listing.jpg",
    image_alt: "Orthopaedic Trauma Surgery anatomical fracture fixation illustration",
    display_order: 1,
    is_published: true,
  },
  {
    id: "tr-knee-arthroscopy",
    department_id: "dept-arthroscopy",
    title: "Knee Arthroscopic Surgery",
    slug: "knee-arthroscopic-surgery",
    summary: "Minimally invasive arthroscopic procedures for knee joint conditions.",
    description:
      "Keyhole arthroscopic evaluation and surgical care for knee joint, meniscus, and ligament conditions.",
    highlights: ["Minimally Invasive Approach", "Joint Assessment", "Structured Rehabilitation Guidance"],
    image_url: "/images/treatments/knee-arthroscopy-listing.jpg",
    image_alt: "Knee Arthroscopic Surgery anatomical joint illustration",
    display_order: 2,
    is_published: true,
  },
  {
    id: "tr-shoulder-arthroscopy",
    department_id: "dept-arthroscopy",
    title: "Shoulder Arthroscopic Surgery",
    slug: "shoulder-arthroscopic-surgery",
    summary: "Minimally invasive arthroscopic care for shoulder joint mobility and stability.",
    description:
      "Focused arthroscopic evaluation and surgical management for shoulder joint conditions.",
    highlights: ["Arthroscopic Evaluation", "Joint Stability Care", "Guided Recovery"],
    image_url: "/images/treatments/shoulder-arthroscopy-listing.jpg",
    image_alt: "Shoulder Arthroscopic Surgery anatomical joint illustration",
    display_order: 3,
    is_published: true,
  },
  {
    id: "tr-hip-replacement",
    department_id: "dept-joint-replacement",
    title: "Hip Replacement Surgery",
    slug: "hip-replacement-surgery",
    summary: "Surgical hip joint replacement focused on mobility and daily function.",
    description:
      "Comprehensive pre-operative evaluation, hip replacement surgery, and structured post-operative follow-up.",
    highlights: ["Pre-Operative Planning", "Joint Reconstruction", "Mobility Support"],
    image_url: "/images/treatments/hip-replacement-listing.jpg",
    image_alt: "Hip Replacement Surgery anatomical prosthesis illustration",
    display_order: 4,
    is_published: true,
  },
  {
    id: "tr-knee-replacement",
    department_id: "dept-joint-replacement",
    title: "Knee Replacement Surgery",
    slug: "knee-replacement-surgery",
    summary: "Surgical knee joint replacement focused on alignment, stability, and comfort.",
    description:
      "Thorough clinical assessment and knee replacement surgical care aimed at restoring everyday mobility.",
    highlights: ["Clinical Assessment", "Knee Joint Reconstruction", "Follow-Up Care"],
    image_url: "/images/treatments/knee-replacement-listing.jpg",
    image_alt: "Knee Replacement Surgery anatomical implant illustration",
    display_order: 5,
    is_published: true,
  },
];

export const DEFAULT_FACILITIES: FacilityRecord[] = [
  {
    id: "fac-reception",
    title: "Reception & Waiting Area",
    category: "Patient Comfort",
    description:
      "Calm, well-organized reception and waiting spaces designed for patients and accompanying family members.",
    image_url: "/images/infrastructure-reception.jpg",
    image_alt: "NALVIN HOSPITAL Reception and Waiting Area",
    display_order: 1,
    is_published: true,
  },
  {
    id: "fac-sterile",
    title: "Sterile Clinical & Surgical Standards",
    category: "Clinical Safety",
    description:
      "Disciplined hygiene, instrument sterilization, and infection-control workflows supporting safe orthopaedic care.",
    image_url: "/images/infrastructure-sterilization.jpg",
    image_alt: "NALVIN HOSPITAL Sterilization Protocols",
    display_order: 2,
    is_published: true,
  },
  {
    id: "fac-consultation",
    title: "Orthopaedic Consultation Suites",
    category: "Clinical Care",
    description:
      "Private, attentive consultation rooms for thorough orthopaedic evaluations and clear care discussions.",
    image_url: "/images/doctor-consultation.jpg",
    image_alt: "NALVIN HOSPITAL Consultation Suite",
    display_order: 3,
    is_published: true,
  },
];

// ---------------------------------------------------------------------------
// Record Normalization & Validation Helpers
// ---------------------------------------------------------------------------

function normalizeImageUrl(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function normalizeDoctor(raw: Partial<DoctorRecord>): DoctorRecord | null {
  if (!raw.id || !raw.name || !raw.slug) return null;
  return {
    id: String(raw.id),
    name: String(raw.name),
    slug: String(raw.slug),
    qualification: typeof raw.qualification === "string" ? raw.qualification : "",
    specialities: normalizeStringArray(raw.specialities),
    bio: typeof raw.bio === "string" ? raw.bio : null,
    image_url: normalizeImageUrl(raw.image_url),
    image_alt: typeof raw.image_alt === "string" ? raw.image_alt : null,
    is_featured: Boolean(raw.is_featured),
    display_order: typeof raw.display_order === "number" ? raw.display_order : 0,
    is_published: Boolean(raw.is_published),
    created_at: raw.created_at,
    updated_at: raw.updated_at,
  };
}

export type ImagePlacement =
  | "homepage-department"
  | "homepage-treatment"
  | "departments-page"
  | "treatments-listing"
  | "treatment-detail"
  | "about-speciality";

const PLACEMENT_IMAGE_MAP: Record<ImagePlacement, Record<string, string>> = {
  "homepage-department": {
    "orthopaedic-trauma-surgery": "/images/homepage/home-specialty-trauma.jpg",
    "arthroscopic-surgery": "/images/homepage/home-specialty-arthroscopy.jpg",
    "joint-replacement-surgery": "/images/homepage/home-specialty-replacement.jpg",
  },
  "homepage-treatment": {
    "orthopaedic-trauma-surgery": "/images/homepage/home-orthopaedic-trauma.jpg",
    "knee-arthroscopic-surgery": "/images/homepage/home-knee-arthroscopy.jpg",
    "shoulder-arthroscopic-surgery": "/images/homepage/home-shoulder-arthroscopy.jpg",
    "hip-replacement-surgery": "/images/homepage/home-hip-replacement.jpg",
    "knee-replacement-surgery": "/images/homepage/home-knee-replacement.jpg",
  },
  "departments-page": {
    "orthopaedic-trauma-surgery": "/images/departments/fracture-trauma-care.jpg",
    "arthroscopic-surgery": "/images/departments/knee-shoulder-arthroscopy.jpg",
    "joint-replacement-surgery": "/images/departments/hip-knee-replacement.jpg",
  },
  "treatments-listing": {
    "orthopaedic-trauma-surgery": "/images/treatments/orthopaedic-trauma-listing.jpg",
    "knee-arthroscopic-surgery": "/images/treatments/knee-arthroscopy-listing.jpg",
    "shoulder-arthroscopic-surgery": "/images/treatments/shoulder-arthroscopy-listing.jpg",
    "hip-replacement-surgery": "/images/treatments/hip-replacement-listing.jpg",
    "knee-replacement-surgery": "/images/treatments/knee-replacement-listing.jpg",
  },
  "treatment-detail": {
    "orthopaedic-trauma-surgery": "/images/treatments/orthopaedic-trauma-detail.jpg",
    "knee-arthroscopic-surgery": "/images/treatments/knee-arthroscopy-detail.jpg",
    "shoulder-arthroscopic-surgery": "/images/treatments/shoulder-arthroscopy-detail.jpg",
    "hip-replacement-surgery": "/images/treatments/hip-replacement-detail.jpg",
    "knee-replacement-surgery": "/images/treatments/knee-replacement-detail.jpg",
  },
  "about-speciality": {
    "orthopaedic-trauma-surgery": "/images/about/spec-trauma.jpg",
    "knee-arthroscopic-surgery": "/images/about/spec-knee-arthroscopy.jpg",
    "shoulder-arthroscopic-surgery": "/images/about/spec-shoulder-arthroscopy.jpg",
    "hip-replacement-surgery": "/images/about/spec-hip-replacement.jpg",
    "knee-replacement-surgery": "/images/about/spec-knee-replacement.jpg",
  },
};

const DEPARTMENT_ILLUSTRATION_BY_SLUG: Record<string, string> =
  PLACEMENT_IMAGE_MAP["departments-page"];

function resolveDepartmentImageUrl(slug: string, rawImageUrl: unknown): string {
  const normalized = normalizeImageUrl(rawImageUrl);
  if (normalized && !LEGACY_GENERIC_TREATMENT_IMAGES.has(normalized)) {
    return normalized;
  }
  return (
    DEPARTMENT_ILLUSTRATION_BY_SLUG[slug] ||
    "/images/departments/fracture-trauma-care.jpg"
  );
}

function normalizeDepartment(raw: Partial<DepartmentRecord>): DepartmentRecord | null {
  if (!raw.id || !raw.name || !raw.slug) return null;
  const slug = String(raw.slug);
  return {
    id: String(raw.id),
    name: String(raw.name),
    slug,
    tagline: typeof raw.tagline === "string" ? raw.tagline : null,
    description: typeof raw.description === "string" ? raw.description : null,
    image_url: resolveDepartmentImageUrl(slug, raw.image_url),
    image_alt: typeof raw.image_alt === "string" ? raw.image_alt : null,
    display_order: typeof raw.display_order === "number" ? raw.display_order : 0,
    is_published: Boolean(raw.is_published),
    created_at: raw.created_at,
    updated_at: raw.updated_at,
  };
}

const LEGACY_GENERIC_TREATMENT_IMAGES = new Set([
  "/images/hero-clinic.jpg",
  "/images/doctor-consultation.jpg",
  "/images/hospital-building.jpg",
  "/images/nalvin-hospital-logo.png",
  "/images/treatments/orthopaedic-trauma-surgery.jpg",
  "/images/treatments/knee-arthroscopic-surgery.jpg",
  "/images/treatments/shoulder-arthroscopic-surgery.jpg",
  "/images/treatments/hip-replacement-surgery.jpg",
  "/images/treatments/knee-replacement-surgery.jpg",
  "/images/treatments/orthopaedic-trauma-3d.jpg",
  "/images/treatments/knee-arthroscopy-3d.jpg",
  "/images/treatments/shoulder-arthroscopy-3d.jpg",
  "/images/treatments/hip-replacement-3d.jpg",
  "/images/treatments/knee-replacement-3d.jpg",
]);

const TREATMENT_ILLUSTRATION_BY_SLUG: Record<string, string> =
  PLACEMENT_IMAGE_MAP["treatments-listing"];

/**
 * Resolves a placement-specific unique image URL while preserving any
 * custom remote URL uploaded through the Admin CMS.
 */
export function resolvePlacementImage(
  placement: ImagePlacement,
  slug: string,
  cmsImageUrl?: string | null
): string {
  const normalized = normalizeImageUrl(cmsImageUrl);
  if (
    normalized &&
    (normalized.startsWith("https://") || normalized.startsWith("http://"))
  ) {
    return normalized;
  }
  const placementMap = PLACEMENT_IMAGE_MAP[placement];
  if (placementMap[slug]) {
    return placementMap[slug];
  }
  if (normalized && !LEGACY_GENERIC_TREATMENT_IMAGES.has(normalized)) {
    return normalized;
  }
  return Object.values(placementMap)[0];
}

function resolveTreatmentImageUrl(slug: string, rawImageUrl: unknown): string {
  const normalized = normalizeImageUrl(rawImageUrl);
  if (normalized && !LEGACY_GENERIC_TREATMENT_IMAGES.has(normalized)) {
    return normalized;
  }
  return (
    TREATMENT_ILLUSTRATION_BY_SLUG[slug] ||
    "/images/treatments/orthopaedic-trauma-listing.jpg"
  );
}

function normalizeTreatment(raw: Partial<TreatmentRecord>): TreatmentRecord | null {
  if (!raw.id || !raw.title || !raw.slug) return null;
  const slug = String(raw.slug);
  return {
    id: String(raw.id),
    department_id: typeof raw.department_id === "string" ? raw.department_id : null,
    title: String(raw.title),
    slug,
    summary: typeof raw.summary === "string" ? raw.summary : null,
    description: typeof raw.description === "string" ? raw.description : null,
    highlights: normalizeStringArray(raw.highlights),
    image_url: resolveTreatmentImageUrl(slug, raw.image_url),
    image_alt: typeof raw.image_alt === "string" ? raw.image_alt : null,
    display_order: typeof raw.display_order === "number" ? raw.display_order : 0,
    is_published: Boolean(raw.is_published),
    created_at: raw.created_at,
    updated_at: raw.updated_at,
  };
}

function normalizeFacility(raw: Partial<FacilityRecord>): FacilityRecord | null {
  if (!raw.id || !raw.title) return null;
  return {
    id: String(raw.id),
    title: String(raw.title),
    category: typeof raw.category === "string" ? raw.category : null,
    description: typeof raw.description === "string" ? raw.description : null,
    image_url: normalizeImageUrl(raw.image_url),
    image_alt: typeof raw.image_alt === "string" ? raw.image_alt : null,
    display_order: typeof raw.display_order === "number" ? raw.display_order : 0,
    is_published: Boolean(raw.is_published),
    created_at: raw.created_at,
    updated_at: raw.updated_at,
  };
}

// ---------------------------------------------------------------------------
// Public Read Queries (Published Records Only)
// ---------------------------------------------------------------------------

export const getPublishedDoctors = cache(async function getPublishedDoctors(): Promise<DoctorRecord[]> {
  if (!isSupabaseConfigured()) return DEFAULT_DOCTORS;
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return DEFAULT_DOCTORS;
    const { data, error } = await supabase
      .from("doctors")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error) {
      console.warn("[Data] Error fetching published doctors:", error.message);
      return DEFAULT_DOCTORS;
    }
    if (!data || data.length === 0) return DEFAULT_DOCTORS;
    const normalized = data
      .map((row) => normalizeDoctor(row as Partial<DoctorRecord>))
      .filter((row): row is DoctorRecord => row !== null);
    return normalized.length > 0 ? normalized : DEFAULT_DOCTORS;
  } catch (err) {
    console.warn("[Data] Unexpected error fetching doctors:", err);
    return DEFAULT_DOCTORS;
  }
});

export async function getPublishedDoctorBySlug(slug: string): Promise<DoctorRecord | null> {
  const doctors = await getPublishedDoctors();
  return doctors.find((d) => d.slug === slug) || null;
}

export async function getPublishedPrimaryDoctor(): Promise<DoctorRecord> {
  const doctors = await getPublishedDoctors();
  return (
    doctors.find((d) => d.slug === "dr-m-venkatesh") ||
    doctors.find((d) => d.is_featured) ||
    doctors[0] ||
    DEFAULT_DOCTORS[0]
  );
}

export const getPublishedDepartments = cache(async function getPublishedDepartments(): Promise<DepartmentRecord[]> {
  if (!isSupabaseConfigured()) return DEFAULT_DEPARTMENTS;
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return DEFAULT_DEPARTMENTS;
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error) {
      console.warn("[Data] Error fetching published departments:", error.message);
      return DEFAULT_DEPARTMENTS;
    }
    if (!data || data.length === 0) return DEFAULT_DEPARTMENTS;
    const normalized = data
      .map((row) => normalizeDepartment(row as Partial<DepartmentRecord>))
      .filter((row): row is DepartmentRecord => row !== null);
    return normalized.length > 0 ? normalized : DEFAULT_DEPARTMENTS;
  } catch (err) {
    console.warn("[Data] Unexpected error fetching departments:", err);
    return DEFAULT_DEPARTMENTS;
  }
});

export async function getPublishedDepartmentBySlug(slug: string): Promise<DepartmentRecord | null> {
  const departments = await getPublishedDepartments();
  return departments.find((d) => d.slug === slug) || null;
}

export const getPublishedTreatments = cache(async function getPublishedTreatments(): Promise<TreatmentRecord[]> {
  if (!isSupabaseConfigured()) return DEFAULT_TREATMENTS;
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return DEFAULT_TREATMENTS;
    const { data, error } = await supabase
      .from("treatments")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error) {
      console.warn("[Data] Error fetching published treatments:", error.message);
      return DEFAULT_TREATMENTS;
    }
    if (!data || data.length === 0) return DEFAULT_TREATMENTS;
    const normalized = data
      .map((row) => normalizeTreatment(row as Partial<TreatmentRecord>))
      .filter((row): row is TreatmentRecord => row !== null);
    return normalized.length > 0 ? normalized : DEFAULT_TREATMENTS;
  } catch (err) {
    console.warn("[Data] Unexpected error fetching treatments:", err);
    return DEFAULT_TREATMENTS;
  }
});

export async function getPublishedTreatmentBySlug(slug: string): Promise<TreatmentRecord | null> {
  const treatments = await getPublishedTreatments();
  return treatments.find((t) => t.slug === slug) || null;
}

export const getPublishedFacilities = cache(async function getPublishedFacilities(): Promise<FacilityRecord[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return [];
    const { data, error } = await supabase
      .from("facilities")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error) {
      console.warn("[Data] Error fetching published facilities:", error.message);
      return [];
    }
    if (!data || data.length === 0) return [];
    const normalized = data
      .map((row) => normalizeFacility(row as Partial<FacilityRecord>))
      .filter((row): row is FacilityRecord => row !== null);
    return normalized;
  } catch (err) {
    console.warn("[Data] Unexpected error fetching facilities:", err);
    return [];
  }
});
