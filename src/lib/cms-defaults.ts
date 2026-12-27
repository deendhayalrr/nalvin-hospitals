/**
 * NALVIN HOSPITAL CMS Default Content
 *
 * Provides verified fallback content for website sections using
 * NALVIN HOSPITAL branding (CARE • COMPASSION • CURE) and
 * Dr. M. Venkatesh (MS Ortho) orthopaedic specialities.
 * Unconfirmed contact details are intentionally left empty until configured in CMS.
 */

import {
  HomepageHeroContent,
  HomepageSpecialtiesContent,
  HomepageAboutContent,
  HomepageWhyNalvinContent,
  HomepageFacilitiesContent,
  HomepageJourneyContent,
  HomepageCTAContent,
  HomepageLayoutContent,
  AboutHeroContent,
  AboutFounderContent,
  AboutStoryContent,
  VisionMissionContent,
  AboutPhilosophyContent,
  AboutCoreValuesContent,
  AboutClinicalStandardsContent,
  AboutFacilitiesContent,
  ServicesHeroContent,
  SpecialtyServicesContent,
  ServicesApproachContent,
  ContactInfoContent,
  LocationMapsContent,
  SocialMediaContent,
  SEOMetadataContent,
  LegalIdentityContent,
  FooterSettingsContent,
} from "@/types/cms";

export const DEFAULT_HOMEPAGE_HERO: HomepageHeroContent = {
  eyebrow: "CARE • COMPASSION • CURE • NALVIN HOSPITAL",
  heading: "Dedicated Orthopaedic & Trauma Care",
  headingHighlight: "Orthopaedic & Trauma",
  subtitle: "Clinical Precision & Patient-Centred Recovery",
  description:
    "NALVIN HOSPITAL provides focused orthopaedic trauma, arthroscopic, and joint replacement surgical care led by Dr. M. Venkatesh (MS Ortho).",
  primaryBtnText: "Explore Specialities",
  primaryBtnHref: "/services",
  secondaryBtnText: "Contact Hospital",
  secondaryBtnHref: "/contact",
  clinicImage: "/images/hero-clinic.jpg",
  clinicImageAlt: "NALVIN HOSPITAL Clinical Care",
  badgeTitle: "NALVIN HOSPITAL",
  badgeSubtitle: "CARE • COMPASSION • CURE",
  timingBadge: "Orthopaedic & Trauma Care",
};

export const DEFAULT_HOMEPAGE_SPECIALTIES: HomepageSpecialtiesContent = {
  eyebrow: "Orthopaedic Specialities",
  heading: "Confirmed Surgical & Clinical Specialities",
  description:
    "Focused orthopaedic care covering trauma surgery, knee and shoulder arthroscopy, and hip and knee joint replacement.",
  items: [
    {
      id: "orthopaedic-trauma-surgery",
      title: "Orthopaedic Trauma Surgery",
      tagline: "Trauma & Fracture Management",
      desc: "Comprehensive surgical and clinical evaluation for orthopaedic trauma and bone injuries.",
      image: "/images/nalvin-hospital-logo.png",
      imageAlt: "Orthopaedic Trauma Surgery at NALVIN HOSPITAL",
      features: ["Fracture Care", "Trauma Stabilization", "Post-Operative Follow-up"],
      buttonText: "View Specialities",
      buttonHref: "/services",
    },
    {
      id: "knee-arthroscopic-surgery",
      title: "Knee Arthroscopic Surgery",
      tagline: "Minimally Invasive Knee Procedures",
      desc: "Targeted arthroscopic diagnosis and surgical care for knee joint and ligament conditions.",
      image: "/images/nalvin-hospital-logo.png",
      imageAlt: "Knee Arthroscopic Surgery at NALVIN HOSPITAL",
      features: ["Keyhole Assessment", "Joint Preservation", "Structured Recovery"],
      buttonText: "View Specialities",
      buttonHref: "/services",
    },
    {
      id: "shoulder-arthroscopic-surgery",
      title: "Shoulder Arthroscopic Surgery",
      tagline: "Minimally Invasive Shoulder Procedures",
      desc: "Arthroscopic evaluation and surgical management for shoulder joint mobility and stability.",
      image: "/images/nalvin-hospital-logo.png",
      imageAlt: "Shoulder Arthroscopic Surgery at NALVIN HOSPITAL",
      features: ["Keyhole Surgery", "Mobility Restoration", "Clinical Follow-up"],
      buttonText: "View Specialities",
      buttonHref: "/services",
    },
  ],
};

export const DEFAULT_HOMEPAGE_ABOUT: HomepageAboutContent = {
  eyebrow: "About NALVIN HOSPITAL",
  heading: "Care, Compassion & Cure in Orthopaedic Healthcare",
  paragraphs: [
    "NALVIN HOSPITAL is built around a clear commitment: CARE • COMPASSION • CURE. Every patient interaction is guided by transparent communication, clinical safety, and evidence-based orthopaedic care.",
    "Our orthopaedic services are led by Dr. M. Venkatesh (MS Ortho), focusing on trauma surgery, knee and shoulder arthroscopy, and hip and knee replacement surgery.",
  ],
  image: "/images/hospital-building.jpg",
  imageAlt: "NALVIN HOSPITAL Facility",
  buttonText: "About Our Hospital",
  buttonHref: "/about",
  highlights: [
    "Led by Dr. M. Venkatesh (MS Ortho)",
    "Orthopaedic Trauma & Joint Replacement",
    "Knee & Shoulder Arthroscopic Surgery",
    "Transparent Patient Communication",
  ],
};

export const DEFAULT_HOMEPAGE_WHY_NALVIN: HomepageWhyNalvinContent = {
  eyebrow: "Why NALVIN HOSPITAL",
  heading: "Patient-First Orthopaedic Standards",
  description:
    "Clinical discipline, transparent surgical guidance, and attentive post-operative care.",
  advantages: [
    {
      id: "adv-1",
      title: "Specialist Orthopaedic Care",
      desc: "Focused expertise in trauma, arthroscopy, and joint replacement surgery.",
      icon: "Stethoscope",
    },
    {
      id: "adv-2",
      title: "Ethical & Clear Guidance",
      desc: "Honest clinical evaluations and clear explanations of treatment options.",
      icon: "ShieldCheck",
    },
    {
      id: "adv-3",
      title: "Compassionate Support",
      desc: "Respectful care for patients and families at every stage of recovery.",
      icon: "HeartHandshake",
    },
    {
      id: "adv-4",
      title: "Structured Clinical Environment",
      desc: "Organized hospital protocols designed for safety and patient comfort.",
      icon: "Building2",
    },
  ],
};

export const DEFAULT_HOMEPAGE_FACILITIES: HomepageFacilitiesContent = {
  eyebrow: "Hospital Infrastructure",
  heading: "Clinical Facilities Designed for Safety",
  description:
    "Clean, organized consultation, diagnostic, and surgical environments supporting orthopaedic care.",
  buttonText: "Explore Gallery",
  buttonHref: "/gallery",
  items: [
    {
      id: "fac-1",
      title: "Reception & Waiting Area",
      category: "Patient Comfort",
      desc: "Welcoming, organized reception and waiting spaces for patients and attendants.",
      image: "/images/infrastructure-reception.jpg",
      imageAlt: "NALVIN HOSPITAL Reception Area",
    },
    {
      id: "fac-2",
      title: "Sterile Clinical Protocols",
      category: "Clinical Safety",
      desc: "Strict hygiene and sterilization workflows supporting safe surgical care.",
      image: "/images/infrastructure-sterilization.jpg",
      imageAlt: "Sterile Clinical Environment",
    },
    {
      id: "fac-3",
      title: "Orthopaedic Consultation",
      category: "Clinical Care",
      desc: "Dedicated consultation spaces for thorough orthopaedic evaluation.",
      image: "/images/doctor-consultation.jpg",
      imageAlt: "Orthopaedic Consultation",
    },
  ],
};

export const DEFAULT_HOMEPAGE_JOURNEY: HomepageJourneyContent = {
  eyebrow: "Patient Journey",
  heading: "Clear Steps From Evaluation to Recovery",
  description:
    "A structured, supportive pathway for every orthopaedic consultation and procedure.",
  steps: [
    {
      id: "step-1",
      stepNumber: "01",
      title: "Clinical Evaluation",
      desc: "Thorough assessment of symptoms, mobility, and medical history.",
      icon: "Search",
    },
    {
      id: "step-2",
      stepNumber: "02",
      title: "Clear Care Plan",
      desc: "Transparent discussion of conservative or surgical treatment options.",
      icon: "FileText",
    },
    {
      id: "step-3",
      stepNumber: "03",
      title: "Focused Treatment",
      desc: "Evidence-based orthopaedic or arthroscopic care with safety protocols.",
      icon: "Stethoscope",
    },
    {
      id: "step-4",
      stepNumber: "04",
      title: "Recovery & Follow-Up",
      desc: "Guided rehabilitation and follow-up support for lasting mobility.",
      icon: "HeartHandshake",
    },
  ],
};

export const DEFAULT_HOMEPAGE_CTA: HomepageCTAContent = {
  eyebrow: "Get in Touch",
  heading: "Have an Orthopaedic Enquiry?",
  description:
    "Reach out to NALVIN HOSPITAL through our online enquiry form for general information and department guidance.",
  primaryBtnText: "Send an Enquiry",
  primaryBtnHref: "/contact",
  secondaryBtnText: "View Specialities",
  secondaryBtnHref: "/treatments",
};

export const DEFAULT_HOMEPAGE_LAYOUT: HomepageLayoutContent = {
  sections: [
    { key: "hero", label: "Hero Banner", visible: true },
    { key: "doctor_spotlight", label: "Dr. M. Venkatesh Spotlight", visible: true },
    { key: "about", label: "Hospital Introduction", visible: true },
    { key: "specialties", label: "Orthopaedic Specialities", visible: true },
    { key: "treatments", label: "Treatment Highlights", visible: true },
    { key: "facilities", label: "Facilities Preview", visible: true },
    { key: "why_nalvin", label: "Why Choose NALVIN HOSPITAL", visible: true },
    { key: "gallery", label: "Hospital Gallery Preview", visible: true },
    { key: "cta", label: "Contact & Enquiry CTA", visible: true },
  ],
};

export const DEFAULT_ABOUT_HERO: AboutHeroContent = {
  eyebrow: "About NALVIN HOSPITAL",
  heading: "CARE • COMPASSION • CURE",
  subtitle: "Orthopaedic & Trauma Care",
  description:
    "NALVIN HOSPITAL is committed to delivering ethical, attentive, and specialized orthopaedic healthcare.",
  image: "/images/hospital-building.jpg",
  imageAlt: "NALVIN HOSPITAL",
};

export const DEFAULT_ABOUT_FOUNDER: AboutFounderContent = {
  enabled: true,
  sectionEyebrow: "Medical Leadership",
  sectionHeading: "Lead Orthopaedic Surgeon",
  sectionSubheading: "Confirmed Medical Leadership",
  founderName: "Dr. M. Venkatesh",
  founderDesignation: "MS Ortho",
  founderStatement:
    "Dr. M. Venkatesh (MS Ortho) leads orthopaedic care at NALVIN HOSPITAL across trauma surgery, knee and shoulder arthroscopy, and hip and knee replacement surgery.",
  photoUrl: "/images/nalvin-hospital-logo.png",
  photoAlt: "Dr. M. Venkatesh, MS Ortho - NALVIN HOSPITAL",
  photoAlignment: "left",
  hidePhotoIfEmpty: false,
  displayOrder: 1,
  qualifications: ["MS Ortho"],
  specialisations: [
    "Orthopaedic Trauma Surgery",
    "Knee Arthroscopic Surgery",
    "Shoulder Arthroscopic Surgery",
    "Hip Replacement Surgery",
    "Knee Replacement Surgery",
  ],
};

export const DEFAULT_ABOUT_STORY: AboutStoryContent = {
  sectionTitle: "Rooted in Care, Compassion, and Cure",
  eyebrow: "Our Identity",
  paragraphs: [
    "NALVIN HOSPITAL was established with a patient-centred mission: to deliver dependable orthopaedic care grounded in clinical integrity and compassion.",
    "Led by Dr. M. Venkatesh (MS Ortho), our clinical focus spans orthopaedic trauma surgery, arthroscopic procedures for knee and shoulder joints, and hip and knee replacement surgery.",
  ],
  image: "/images/hospital-building.jpg",
  imageAlt: "NALVIN HOSPITAL",
  stats: [
    { label: "Core Motto", value: "Care • Compassion • Cure" },
    { label: "Lead Qualification", value: "MS Ortho" },
  ],
};

export const DEFAULT_VISION_MISSION: VisionMissionContent = {
  visionHeading: "Our Vision",
  visionText:
    "To provide accessible, trustworthy, and patient-first orthopaedic healthcare guided by clinical excellence.",
  missionHeading: "Our Mission",
  missionText:
    "To deliver ethical orthopaedic trauma, arthroscopic, and joint replacement care with compassion and transparency.",
};

export const DEFAULT_ABOUT_PHILOSOPHY: AboutPhilosophyContent = {
  eyebrow: "Care Philosophy",
  heading: "Patient-Centred Orthopaedic Care",
  description:
    "Every patient receives clear explanations, respectful communication, and evidence-based clinical guidance.",
  points: [
    {
      id: "phil-1",
      title: "Evidence-Based Practice",
      desc: "Clinical decisions grounded in established orthopaedic standards.",
      icon: "Stethoscope",
    },
    {
      id: "phil-2",
      title: "Clear Communication",
      desc: "Patients and families are kept informed at every step of care.",
      icon: "HeartHandshake",
    },
    {
      id: "phil-3",
      title: "Safety & Hygiene",
      desc: "Strict adherence to sterilization and hospital infection-control protocols.",
      icon: "ShieldCheck",
    },
  ],
};

export const DEFAULT_ABOUT_VALUES: AboutCoreValuesContent = {
  eyebrow: "Core Values",
  heading: "What Guides Us",
  description: "The principles behind every consultation and procedure at NALVIN HOSPITAL.",
  values: [
    {
      id: "val-1",
      title: "Care",
      desc: "Attentive, respectful support for every patient.",
      icon: "HeartHandshake",
    },
    {
      id: "val-2",
      title: "Compassion",
      desc: "Empathy and dignity throughout diagnosis and recovery.",
      icon: "ShieldCheck",
    },
    {
      id: "val-3",
      title: "Cure",
      desc: "Focused orthopaedic precision aimed at restoring mobility.",
      icon: "Stethoscope",
    },
  ],
};

export const DEFAULT_ABOUT_CLINICAL_STANDARDS: AboutClinicalStandardsContent = {
  eyebrow: "Clinical Standards",
  heading: "Commitment to Safe Surgical & Clinical Care",
  description:
    "Structured protocols supporting orthopaedic trauma, arthroscopy, and joint replacement.",
  image: "/images/infrastructure-sterilization.jpg",
  imageAlt: "NALVIN HOSPITAL Clinical Standards",
  standards: [
    {
      id: "std-1",
      title: "Pre-Operative Assessment",
      desc: "Thorough clinical evaluation prior to any surgical intervention.",
    },
    {
      id: "std-2",
      title: "Sterile Protocols",
      desc: "Disciplined hygiene and instrument sterilization practices.",
    },
    {
      id: "std-3",
      title: "Post-Operative Follow-Up",
      desc: "Structured monitoring and rehabilitation guidance.",
    },
  ],
};

export const DEFAULT_ABOUT_FACILITIES: AboutFacilitiesContent = {
  eyebrow: "Hospital Environment",
  heading: "Infrastructure Supporting Orthopaedic Care",
  description: "Designed for patient comfort, safety, and organized clinical workflows.",
  items: [
    {
      id: "af-1",
      title: "Reception & Waiting Area",
      desc: "Comfortable and organized spaces for patients and visitors.",
      image: "/images/infrastructure-reception.jpg",
      imageAlt: "Reception and Waiting Area",
    },
    {
      id: "af-2",
      title: "Clinical & Sterilization Zone",
      desc: "Dedicated hygiene and sterilization standards.",
      image: "/images/infrastructure-sterilization.jpg",
      imageAlt: "Clinical Sterilization",
    },
  ],
};

export const DEFAULT_SERVICES_HERO: ServicesHeroContent = {
  eyebrow: "Orthopaedic Specialities",
  heading: "Specialized Orthopaedic & Trauma Care",
  subtitle: "CARE • COMPASSION • CURE",
  description:
    "Explore the confirmed orthopaedic specialities at NALVIN HOSPITAL led by Dr. M. Venkatesh (MS Ortho).",
  image: "/images/hero-clinic.jpg",
  imageAlt: "NALVIN HOSPITAL Orthopaedic Specialities",
};

export const DEFAULT_SERVICES_DENTAL: SpecialtyServicesContent = {
  departmentHeading: "Orthopaedic Trauma & Arthroscopy",
  tagline: "Trauma, Knee & Shoulder Arthroscopic Surgery",
  description: "Confirmed orthopaedic trauma and arthroscopic surgical care.",
  departmentImage: "/images/nalvin-hospital-logo.png",
  departmentImageAlt: "Orthopaedic Trauma & Arthroscopy at NALVIN HOSPITAL",
  services: [
    {
      id: "ortho-trauma",
      title: "Orthopaedic Trauma Surgery",
      slug: "orthopaedic-trauma-surgery",
      desc: "Surgical and clinical management for orthopaedic trauma and fractures.",
      image: "/images/nalvin-hospital-logo.png",
      imageAlt: "Orthopaedic Trauma Surgery",
      is_published: true,
      display_order: 1,
    },
    {
      id: "knee-arthroscopy",
      title: "Knee Arthroscopic Surgery",
      slug: "knee-arthroscopic-surgery",
      desc: "Minimally invasive arthroscopic surgical care for knee joint conditions.",
      image: "/images/nalvin-hospital-logo.png",
      imageAlt: "Knee Arthroscopic Surgery",
      is_published: true,
      display_order: 2,
    },
    {
      id: "shoulder-arthroscopy",
      title: "Shoulder Arthroscopic Surgery",
      slug: "shoulder-arthroscopic-surgery",
      desc: "Minimally invasive arthroscopic surgical care for shoulder joint conditions.",
      image: "/images/nalvin-hospital-logo.png",
      imageAlt: "Shoulder Arthroscopic Surgery",
      is_published: true,
      display_order: 3,
    },
  ],
};

export const DEFAULT_SERVICES_SKIN: SpecialtyServicesContent = {
  departmentHeading: "Joint Replacement Surgery",
  tagline: "Hip & Knee Replacement Care",
  description: "Surgical joint reconstruction focused on restoring mobility and comfort.",
  departmentImage: "/images/nalvin-hospital-logo.png",
  departmentImageAlt: "Joint Replacement Surgery at NALVIN HOSPITAL",
  services: [
    {
      id: "hip-replacement",
      title: "Hip Replacement Surgery",
      slug: "hip-replacement-surgery",
      desc: "Hip joint replacement surgery focused on mobility and pain relief.",
      image: "/images/nalvin-hospital-logo.png",
      imageAlt: "Hip Replacement Surgery",
      is_published: true,
      display_order: 1,
    },
    {
      id: "knee-replacement",
      title: "Knee Replacement Surgery",
      slug: "knee-replacement-surgery",
      desc: "Knee joint replacement surgery focused on joint function and stability.",
      image: "/images/nalvin-hospital-logo.png",
      imageAlt: "Knee Replacement Surgery",
      is_published: true,
      display_order: 2,
    },
  ],
};

export const DEFAULT_SERVICES_HAIR: SpecialtyServicesContent = {
  departmentHeading: "Patient Care & Follow-up",
  tagline: "Structured Orthopaedic Recovery",
  description: "Supportive post-operative guidance and clinical follow-up.",
  departmentImage: "/images/nalvin-hospital-logo.png",
  departmentImageAlt: "Patient Care at NALVIN HOSPITAL",
  services: [],
};

export const DEFAULT_SERVICES_APPROACH: ServicesApproachContent = {
  eyebrow: "Clinical Approach",
  heading: "How We Care for Every Patient",
  description: "A structured, transparent approach from initial consultation through recovery.",
  steps: [
    {
      id: "sa-1",
      stepNumber: "01",
      title: "Detailed Assessment",
      desc: "Careful clinical examination and review of diagnostic findings.",
      icon: "Search",
    },
    {
      id: "sa-2",
      stepNumber: "02",
      title: "Personalized Plan",
      desc: "Clear explanation of surgical or non-surgical options.",
      icon: "FileText",
    },
    {
      id: "sa-3",
      stepNumber: "03",
      title: "Focused Procedure",
      desc: "Evidence-based surgical care under strict sterile protocols.",
      icon: "Stethoscope",
    },
    {
      id: "sa-4",
      stepNumber: "04",
      title: "Guided Recovery",
      desc: "Attentive follow-up to support safe mobility restoration.",
      icon: "HeartHandshake",
    },
  ],
};

export const DEFAULT_CONTACT_INFO: ContactInfoContent = {
  hospitalName: "NALVIN HOSPITAL",
  tagline: "CARE • COMPASSION • CURE",
  address: "",
  locality: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
  googleMapsUrl: "",
  phoneNumbers: [],
  whatsapp: {
    number: "",
    raw: "",
    defaultMessage: "Hello NALVIN HOSPITAL, I would like to submit an enquiry.",
    buttonText: "Enquire on WhatsApp",
    isEnabled: false,
  },
  emails: [],
  operatingHours: [],
  visitingInfo: {
    walkInInfo: "Please use the enquiry form or official hospital contact channels once published.",
    visitingInstructions: "Contact details will be updated by hospital administration.",
    accessibilityInfo: "Patient-friendly access.",
  },
};

export const DEFAULT_LOCATION_MAPS: LocationMapsContent = {
  mapTitle: "NALVIN HOSPITAL Location",
  mapDescription: "Hospital location details managed via Admin CMS.",
  embedUrl: "",
  shareUrl: "",
  directionsButtonText: "Open in Google Maps",
  isMapEnabled: false,
  latitude: "",
  longitude: "",
};

export const DEFAULT_SOCIAL_MEDIA: SocialMediaContent = {
  links: [],
};

export const DEFAULT_SEO_METADATA: SEOMetadataContent = {
  siteTitle: "NALVIN HOSPITAL | CARE • COMPASSION • CURE",
  titleTemplate: "%s | NALVIN HOSPITAL",
  defaultDescription:
    "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic and trauma care led by Dr. M. Venkatesh (MS Ortho).",
  keywords: [
    "NALVIN HOSPITAL",
    "Dr. M. Venkatesh",
    "MS Ortho",
    "Orthopaedic Trauma Surgery",
    "Knee Arthroscopic Surgery",
    "Shoulder Arthroscopic Surgery",
    "Hip Replacement Surgery",
    "Knee Replacement Surgery",
  ],
  canonicalBase: "http://localhost:3000",
  ogImageUrl: "/images/nalvin-hospital-logo.png",
  organizationName: "NALVIN HOSPITAL",
  legalName: "NALVIN HOSPITAL",
};

export const DEFAULT_LEGAL_IDENTITY: LegalIdentityContent = {
  publicBrandName: "NALVIN HOSPITAL",
  registeredCompanyName: "NALVIN HOSPITAL",
  legalDescription: "NALVIN HOSPITAL — CARE • COMPASSION • CURE.",
  showInFooter: true,
  showOnAboutPage: true,
  seoLegalName: "NALVIN HOSPITAL",
};

export const DEFAULT_FOOTER_SETTINGS: FooterSettingsContent = {
  enabled: true,
  logoUrl: "/images/nalvin-hospital-logo.png",
  logoAlt: "NALVIN HOSPITAL – CARE • COMPASSION • CURE",
  caption: "NALVIN HOSPITAL – CARE • COMPASSION • CURE",
  brand: {
    logoVisible: true,
    logoUrl: "/images/nalvin-hospital-logo.png",
    logoAlt: "NALVIN HOSPITAL – CARE • COMPASSION • CURE",
    logoWidth: 208,
    logoHeight: 52,
    logoAlignment: "left",
    logoBgColor: "#FFFFFF",
    caption: "NALVIN HOSPITAL – CARE • COMPASSION • CURE",
    tagline: "CARE • COMPASSION • CURE",
    taglineVisible: true,
    taglineColor: "#10C6C1",
    taglineSize: "xs",
    taglineWeight: "bold",
  },
  description: {
    heading: "About NALVIN HOSPITAL",
    headingVisible: false,
    mainText:
      "NALVIN HOSPITAL — CARE • COMPASSION • CURE. Dedicated orthopaedic trauma, arthroscopic, and joint replacement care led by Dr. M. Venkatesh (MS Ortho).",
    supportingText: "",
    textAlign: "left",
    maxWidth: "sm",
    fontSize: "sm",
    textColor: "#EAF8FF",
    visible: true,
  },
  navigation: {
    heading: "Quick Links",
    visible: true,
    links: [
      { id: "fn-1", label: "Home", url: "/", isExternal: false, openInNewTab: false, isActive: true, order: 1 },
      { id: "fn-2", label: "About Hospital", url: "/about", isExternal: false, openInNewTab: false, isActive: true, order: 2 },
      { id: "fn-3", label: "Specialities", url: "/services", isExternal: false, openInNewTab: false, isActive: true, order: 3 },
      { id: "fn-4", label: "Gallery", url: "/gallery", isExternal: false, openInNewTab: false, isActive: true, order: 4 },
      { id: "fn-5", label: "Contact Us", url: "/contact", isExternal: false, openInNewTab: false, isActive: true, order: 5 },
    ],
  },
  specialties: {
    heading: "Orthopaedic Specialities",
    visible: true,
    items: [
      { id: "fs-1", title: "Orthopaedic Trauma Surgery", description: "Trauma & fracture care", icon: "Stethoscope", url: "/services", order: 1, isActive: true },
      { id: "fs-2", title: "Knee Arthroscopic Surgery", description: "Minimally invasive knee care", icon: "Activity", url: "/services", order: 2, isActive: true },
      { id: "fs-3", title: "Shoulder Arthroscopic Surgery", description: "Minimally invasive shoulder care", icon: "Activity", url: "/services", order: 3, isActive: true },
      { id: "fs-4", title: "Hip Replacement Surgery", description: "Hip joint reconstruction", icon: "Shield", url: "/services", order: 4, isActive: true },
      { id: "fs-5", title: "Knee Replacement Surgery", description: "Knee joint reconstruction", icon: "Shield", url: "/services", order: 5, isActive: true },
    ],
  },
  contact: {
    heading: "Hospital Contact",
    visible: true,
    useHospitalInfo: false,
    addressVisible: false,
    addressLine1: "NALVIN HOSPITAL",
    addressLine2: "",
    street: "",
    landmark: "",
    city: "",
    district: "",
    state: "",
    pincode: "",
    country: "India",
    googleMapsUrl: "",
    addressFormat: "multi",
    phoneVisible: false,
    primaryPhone: "",
    primaryPhoneRaw: "",
    secondaryPhone: "",
    secondaryPhoneRaw: "",
    phoneLabel: "Hospital Helpline",
    clickToCall: true,
    emailVisible: false,
    officialEmail: "",
    emailLabel: "Enquiries",
    mailtoToggle: true,
    whatsappVisible: false,
    whatsappNumber: "",
    whatsappRaw: "",
    whatsappButtonText: "Enquire on WhatsApp",
    whatsappMessage: "Hello NALVIN HOSPITAL, I would like to submit an enquiry.",
    buttons: [],
  },
  businessHours: {
    heading: "Consultation Hours",
    visible: false,
    timeFormat: "12h",
    timezone: "IST",
    generalAdvisory: "Hours will be updated by hospital administration.",
    holidayAdvisory: "",
    days: [],
  },
  socialLinks: {
    heading: "Follow NALVIN HOSPITAL",
    supportingLabel: "Official Channels",
    visible: false,
    iconStyle: "circle",
    iconSize: "md",
    alignment: "left",
    links: [],
  },
  trustStatements: {
    visible: true,
    alignment: "left",
    statements: [
      {
        id: "ts-1",
        text: "CARE • COMPASSION • CURE",
        icon: "ShieldCheck",
        textColor: "#EAF8FF",
        iconColor: "#10C6C1",
        fontSize: "xs",
        visible: true,
      },
    ],
  },
  copyright: {
    visible: true,
    prefix: "©",
    hospitalName: "NALVIN HOSPITAL",
    useDynamicYear: true,
    manualYear: "2026",
    tagline: "CARE • COMPASSION • CURE",
    suffix: "All rights reserved.",
    useCustomFullText: false,
    locationLabel: "",
    locationVisible: false,
    separator: "bullet",
    links: [
      { id: "bl-1", label: "Contact Us", url: "/contact", openInNewTab: false, visible: true, order: 1 },
    ],
  },
  appearance: {
    bgColor: "#071B68",
    bottomBarBgColor: "#05144f",
    isGradient: false,
    gradientStart: "#071B68",
    gradientEnd: "#05144f",
    headingColor: "#FFFFFF",
    bodyTextColor: "#EAF8FF",
    mutedTextColor: "#99C7FF",
    accentColor: "#10C6C1",
    linkHoverColor: "#10C6C1",
    topPadding: "py-14",
    containerMaxWidth: "container",
    showTopDivider: true,
    dividerColor: "rgba(255,255,255,0.1)",
  },
  visibility: {
    showBrandColumn: true,
    showNavigationColumn: true,
    showSpecialtiesColumn: true,
    showContactColumn: true,
    showSocialIcons: false,
    showTrustStatement: true,
    showBusinessHours: false,
    showContactButtons: false,
    showCopyrightBar: true,
  },
  responsiveLayout: {
    desktopColumns: "4-2-3-3",
    mobileAlignment: "left",
    mobileStackOrder: "brand-first",
    mobileSpacing: "normal",
  },
};
