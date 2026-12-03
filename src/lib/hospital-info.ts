/**
 * NALVIN HOSPITAL Information & Configuration
 *
 * Centralized configuration for verified hospital identity and doctor details.
 * Unconfirmed contact details (address, phone, email, hours, maps) are intentionally
 * left empty until provided and configured via the Admin CMS.
 */

export const HOSPITAL_INFO = {
  name: "NALVIN HOSPITAL",
  legalName: "NALVIN HOSPITAL",
  companyName: "NALVIN HOSPITAL",
  alternateNames: ["Nalvin Hospital"],
  tagline: "CARE • COMPASSION • CURE",
  logo: "/images/nalvin-hospital-logo.png",
  description:
    "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic and trauma care led by Dr. M. Venkatesh (MS Ortho).",

  // Unconfirmed contact fields — managed via Admin CMS once verified
  street: "",
  locality: "",
  city: "",
  district: "",
  state: "",
  country: "India",
  pincode: "",
  address: "",
  fullAddress: "",
  addressShort: "",
  coordinates: {
    latitude: 0,
    longitude: 0,
  },
  geo: {
    latitude: 0,
    longitude: 0,
  },
  maps: {
    shareUrl: "",
    embedUrl: "",
  },

  workingHours: {
    weekdays: "",
    sunday: "",
    displayShort: "",
    full: "",
  },

  phone: {
    primary: "",
    primaryRaw: "",
    secondary: "",
    secondaryRaw: "",
    label: "Hospital Helpline",
  },

  whatsapp: {
    number: "",
    raw: "",
    message: "Hello NALVIN HOSPITAL, I would like to submit an enquiry.",
    url: "",
  },

  email: {
    enquiry: "",
    contact: "",
  },

  leadDoctor: {
    name: "Dr. M. Venkatesh",
    qualification: "MS Ortho",
    specialities: [
      "Orthopaedic Trauma Surgery",
      "Knee Arthroscopic Surgery",
      "Shoulder Arthroscopic Surgery",
      "Hip Replacement Surgery",
      "Knee Replacement Surgery",
    ],
  },

  specialties: [
    {
      id: "orthopaedic-trauma-surgery",
      name: "Orthopaedic Trauma Surgery",
      tagline: "Trauma & Fracture Care",
      shortDesc: "Surgical and clinical management for orthopaedic trauma and fractures.",
      href: "/services#orthopaedic-trauma-surgery",
      image: "/images/nalvin-hospital-logo.png",
    },
    {
      id: "knee-arthroscopic-surgery",
      name: "Knee Arthroscopic Surgery",
      tagline: "Minimally Invasive Knee Care",
      shortDesc: "Arthroscopic evaluation and surgical care for knee joint conditions.",
      href: "/services#knee-arthroscopic-surgery",
      image: "/images/nalvin-hospital-logo.png",
    },
    {
      id: "shoulder-arthroscopic-surgery",
      name: "Shoulder Arthroscopic Surgery",
      tagline: "Minimally Invasive Shoulder Care",
      shortDesc: "Arthroscopic evaluation and surgical care for shoulder joint conditions.",
      href: "/services#shoulder-arthroscopic-surgery",
      image: "/images/nalvin-hospital-logo.png",
    },
    {
      id: "hip-replacement-surgery",
      name: "Hip Replacement Surgery",
      tagline: "Hip Joint Reconstruction",
      shortDesc: "Surgical hip replacement care focused on mobility and joint function.",
      href: "/services#hip-replacement-surgery",
      image: "/images/nalvin-hospital-logo.png",
    },
    {
      id: "knee-replacement-surgery",
      name: "Knee Replacement Surgery",
      tagline: "Knee Joint Reconstruction",
      shortDesc: "Surgical knee replacement care focused on pain relief and mobility.",
      href: "/services#knee-replacement-surgery",
      image: "/images/nalvin-hospital-logo.png",
    },
  ],
};

export const hospitalContact = {
  phone: "",
  phoneDisplay: "",
  whatsapp: "",
  whatsappDisplay: "",
  whatsappRaw: "",
  whatsappUrl: "",
} as const;

export function getOfficialWhatsAppUrl(rawNumber?: string, customMessage?: string): string {
  const digits = (rawNumber || "").replace(/\D/g, "");
  if (!digits) return "";
  const base = `https://wa.me/${digits}`;
  if (customMessage && customMessage.trim()) {
    return `${base}?text=${encodeURIComponent(customMessage.trim())}`;
  }
  return base;
}

export function sanitizeWhatsAppRaw(raw?: string): string {
  if (!raw) return "";
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 10 ? digits : "";
}
