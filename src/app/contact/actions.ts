"use server";

import { createClient } from "@supabase/supabase-js";

export interface ContactFormState {
  success: boolean;
  message: string;
  errors?: {
    fullName?: string;
    phone?: string;
    email?: string;
    department?: string;
    message?: string;
  };
}

export async function submitEnquiryAction(
  _prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  // Anti-spam honeypot check
  const honeypot = formData.get("website_url")?.toString();
  if (honeypot && honeypot.trim() !== "") {
    return {
      success: true,
      message: "Thank you for reaching out. We have received your submission.",
    };
  }

  const fullName = (formData.get("fullName")?.toString() || "").trim();
  const phone = (formData.get("phone")?.toString() || "").trim();
  const email = (formData.get("email")?.toString() || "").trim();
  const department = (formData.get("department")?.toString() || "").trim();
  const message = (formData.get("message")?.toString() || "").trim();

  const errors: ContactFormState["errors"] = {};

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name (minimum 2 characters).";
  } else if (fullName.length > 100) {
    errors.fullName = "Name cannot exceed 100 characters.";
  }

  const cleanPhone = phone.replace(/[\s\-().]/g, "");
  const phoneRegex = /^\+?[0-9]{10,14}$/;
  if (!phone || !phoneRegex.test(cleanPhone)) {
    errors.phone = "Please enter a valid contact phone number (10 to 14 digits).";
  }

  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email) || email.length > 120) {
      errors.email = "Please enter a valid email address.";
    }
  }

  const allowedDepartments = [
    "General Enquiry",
    "Orthopaedic Trauma Surgery",
    "Knee Arthroscopic Surgery",
    "Shoulder Arthroscopic Surgery",
    "Hip Replacement Surgery",
    "Knee Replacement Surgery",
  ];
  if (!department || !allowedDepartments.includes(department)) {
    errors.department = "Please select a valid hospital department.";
  }

  if (!message || message.length < 10) {
    errors.message = "Please provide enquiry details (minimum 10 characters).";
  } else if (message.length > 2000) {
    errors.message = "Enquiry message cannot exceed 2000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the highlighted form errors.",
      errors,
    };
  }

  // Persist to Supabase enquiries table when configured
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (
    supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes("your-nalvin-project") &&
    !supabaseUrl.includes("your-project")
  ) {
    try {
      const supabase = createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false },
      });
      await supabase.from("enquiries").insert([
        {
          full_name: fullName,
          phone: cleanPhone,
          email: email || null,
          department,
          message,
          status: "new",
        },
      ]);
    } catch (err) {
      console.error("[NALVIN HOSPITAL] Failed to store enquiry in Supabase:", err);
    }
  }

  return {
    success: true,
    message:
      "Thank you for contacting NALVIN HOSPITAL. Your enquiry has been received.",
  };
}
