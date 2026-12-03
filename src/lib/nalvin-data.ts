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
    image_url: "/images/hero-clinic.jpg",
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
    image_url: "/images/doctor-consultation.jpg",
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
    image_url: "/images/hospital-building.jpg",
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
    image_url: "/images/hero-clinic.jpg",
    image_alt: "Orthopaedic Trauma Surgery",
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
    image_url: "/images/doctor-consultation.jpg",
    image_alt: "Knee Arthroscopic Surgery",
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
    image_url: "/images/doctor-consultation.jpg",
    image_alt: "Shoulder Arthroscopic Surgery",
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
    image_url: "/images/hospital-building.jpg",
    image_alt: "Hip Replacement Surgery",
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
    image_url: "/images/hospital-building.jpg",
    image_alt: "Knee Replacement Surgery",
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
// Public Read Queries (Published Records Only)
// ---------------------------------------------------------------------------

export async function getPublishedDoctors(): Promise<DoctorRecord[]> {
  if (!isSupabaseConfigured()) return DEFAULT_DOCTORS;
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return DEFAULT_DOCTORS;
    const { data, error } = await supabase
      .from("doctors")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_DOCTORS;
    return data as DoctorRecord[];
  } catch {
    return DEFAULT_DOCTORS;
  }
}

export async function getPublishedDoctorBySlug(slug: string): Promise<DoctorRecord | null> {
  const doctors = await getPublishedDoctors();
  return doctors.find((d) => d.slug === slug) || null;
}

export async function getPublishedDepartments(): Promise<DepartmentRecord[]> {
  if (!isSupabaseConfigured()) return DEFAULT_DEPARTMENTS;
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return DEFAULT_DEPARTMENTS;
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_DEPARTMENTS;
    return data as DepartmentRecord[];
  } catch {
    return DEFAULT_DEPARTMENTS;
  }
}

export async function getPublishedDepartmentBySlug(slug: string): Promise<DepartmentRecord | null> {
  const departments = await getPublishedDepartments();
  return departments.find((d) => d.slug === slug) || null;
}

export async function getPublishedTreatments(): Promise<TreatmentRecord[]> {
  if (!isSupabaseConfigured()) return DEFAULT_TREATMENTS;
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return DEFAULT_TREATMENTS;
    const { data, error } = await supabase
      .from("treatments")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_TREATMENTS;
    return data as TreatmentRecord[];
  } catch {
    return DEFAULT_TREATMENTS;
  }
}

export async function getPublishedTreatmentBySlug(slug: string): Promise<TreatmentRecord | null> {
  const treatments = await getPublishedTreatments();
  return treatments.find((t) => t.slug === slug) || null;
}

export async function getPublishedFacilities(): Promise<FacilityRecord[]> {
  if (!isSupabaseConfigured()) return DEFAULT_FACILITIES;
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return DEFAULT_FACILITIES;
    const { data, error } = await supabase
      .from("facilities")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_FACILITIES;
    return data as FacilityRecord[];
  } catch {
    return DEFAULT_FACILITIES;
  }
}
