"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send, Clock } from "lucide-react";
import { submitEnquiryAction, ContactFormState } from "@/app/contact/actions";
import { useCMSSection } from "@/lib/useCMS";
import * as defaults from "@/lib/cms-defaults";
import { ContactInfoContent, LocationMapsContent } from "@/types/cms";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

export default function ContactClient() {
  const [state, formAction, isPending] = useActionState(submitEnquiryAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  const contact = useCMSSection<ContactInfoContent>("contact_info", defaults.DEFAULT_CONTACT_INFO);
  const maps = useCMSSection<LocationMapsContent>("contact_maps", defaults.DEFAULT_LOCATION_MAPS);

  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state.success]);

  const activePhones = (contact.phoneNumbers || []).filter((p) => p.isActive && p.number);
  const activeEmails = (contact.emails || []).filter((e) => e.isActive && e.email);
  const activeHours = (contact.operatingHours || []).filter((h) => h.isOpen);
  const hasAddress = Boolean(contact.address || contact.city || contact.state);

  return (
    <div className="bg-white text-[#101E3A]">
      {/* Editorial Header */}
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-16 lg:py-20">
          <span className="eyebrow">Contact Us</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
            Get in Touch with NALVIN HOSPITAL
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#26354A] max-w-2xl leading-relaxed">
            Submit an enquiry regarding our orthopaedic trauma, arthroscopic, or joint replacement services.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="section bg-white">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Verified Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#E8E5DC] bg-[#F7F5EF] p-7 space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#147D85]">
                  Hospital Details
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#101E3A]">
                  {contact.hospitalName || "NALVIN HOSPITAL"}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#26354A]">
                  {contact.tagline || "CARE • COMPASSION • CURE"}
                </p>
              </div>

              {hasAddress && (
                <div className="flex items-start gap-3 pt-4 border-t border-[#E8E5DC]">
                  <MapPin size={18} className="text-[#147D85] shrink-0 mt-0.5" />
                  <div className="text-sm text-[#26354A]">
                    <p className="font-bold text-[#101E3A]">Address</p>
                    <p className="mt-0.5 leading-relaxed">
                      {contact.address ||
                        [contact.locality, contact.city, contact.state, contact.pincode]
                          .filter(Boolean)
                          .join(", ")}
                    </p>
                  </div>
                </div>
              )}

              {activePhones.length > 0 && (
                <div className="flex items-start gap-3 pt-4 border-t border-[#E8E5DC]">
                  <Phone size={18} className="text-[#147D85] shrink-0 mt-0.5" />
                  <div className="text-sm text-[#26354A] space-y-1">
                    <p className="font-bold text-[#101E3A]">Telephone</p>
                    {activePhones.map((p) => (
                      <a
                        key={p.id}
                        href={`tel:${p.raw || p.number}`}
                        className="block font-semibold text-[#147D85] hover:text-[#101E3A]"
                      >
                        {p.label ? `${p.label}: ` : ""}
                        {p.number}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {activeEmails.length > 0 && (
                <div className="flex items-start gap-3 pt-4 border-t border-[#E8E5DC]">
                  <Mail size={18} className="text-[#147D85] shrink-0 mt-0.5" />
                  <div className="text-sm text-[#26354A] space-y-1">
                    <p className="font-bold text-[#101E3A]">Email</p>
                    {activeEmails.map((e) => (
                      <a
                        key={e.id}
                        href={`mailto:${e.email}`}
                        className="block font-semibold text-[#147D85] hover:text-[#101E3A]"
                      >
                        {e.email}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {activeHours.length > 0 && (
                <div className="flex items-start gap-3 pt-4 border-t border-[#E8E5DC]">
                  <Clock size={18} className="text-[#147D85] shrink-0 mt-0.5" />
                  <div className="text-sm text-[#26354A] space-y-1">
                    <p className="font-bold text-[#101E3A]">Operating Hours</p>
                    {activeHours.map((h) => (
                      <p key={h.day}>
                        {h.day}: {h.openTime} – {h.closeTime}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {!hasAddress && activePhones.length === 0 && activeEmails.length === 0 && (
                <div className="pt-4 border-t border-[#E8E5DC] text-sm text-[#26354A] leading-relaxed">
                  Hospital address, helpline numbers, and visiting hours can be published anytime from the Admin CMS Contact module.
                </div>
              )}
            </div>

            {maps.isMapEnabled && maps.embedUrl && (
              <div className="rounded-xl border border-[#E8E5DC] overflow-hidden bg-[#F7F5EF]">
                <iframe
                  title={maps.mapTitle || "NALVIN HOSPITAL Location"}
                  src={maps.embedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {/* Right: Functional Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E8E5DC] bg-white p-7 sm:p-10">
              <span className="eyebrow">Online Enquiry</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#101E3A]">
                Send an Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#26354A]">
                Please share your contact details and enquiry below.
              </p>

              {state.message && (
                <div
                  className={`mt-6 rounded-lg border p-4 text-sm flex items-start gap-3 ${
                    state.success
                      ? "border-[#42B89A]/40 bg-[#DCECE8]/50 text-[#101E3A]"
                      : "border-red-200 bg-red-50 text-red-900"
                  }`}
                >
                  {state.success && (
                    <CheckCircle2 size={18} className="text-[#147D85] shrink-0 mt-0.5" />
                  )}
                  <span>{state.message}</span>
                </div>
              )}

              <form ref={formRef} action={formAction} className="mt-6 space-y-5">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-wider text-[#101E3A] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full rounded-md border border-[#E8E5DC] px-3.5 py-2.5 text-sm focus:border-[#147D85] focus:outline-none"
                    />
                    {state.errors?.fullName && (
                      <p className="mt-1 text-xs text-red-600">{state.errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#101E3A] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="10-digit phone number"
                      className="w-full rounded-md border border-[#E8E5DC] px-3.5 py-2.5 text-sm focus:border-[#147D85] focus:outline-none"
                    />
                    {state.errors?.phone && (
                      <p className="mt-1 text-xs text-red-600">{state.errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#101E3A] mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-[#E8E5DC] px-3.5 py-2.5 text-sm focus:border-[#147D85] focus:outline-none"
                    />
                    {state.errors?.email && (
                      <p className="mt-1 text-xs text-red-600">{state.errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="department"
                      className="block text-xs font-bold uppercase tracking-wider text-[#101E3A] mb-1.5"
                    >
                      Speciality / Department *
                    </label>
                    <select
                      id="department"
                      name="department"
                      defaultValue="General Enquiry"
                      className="w-full rounded-md border border-[#E8E5DC] px-3.5 py-2.5 text-sm focus:border-[#147D85] focus:outline-none"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Orthopaedic Trauma Surgery">Orthopaedic Trauma Surgery</option>
                      <option value="Knee Arthroscopic Surgery">Knee Arthroscopic Surgery</option>
                      <option value="Shoulder Arthroscopic Surgery">Shoulder Arthroscopic Surgery</option>
                      <option value="Hip Replacement Surgery">Hip Replacement Surgery</option>
                      <option value="Knee Replacement Surgery">Knee Replacement Surgery</option>
                    </select>
                    {state.errors?.department && (
                      <p className="mt-1 text-xs text-red-600">{state.errors.department}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#101E3A] mb-1.5"
                  >
                    Enquiry Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="How can our team assist you?"
                    className="w-full rounded-md border border-[#E8E5DC] px-3.5 py-2.5 text-sm focus:border-[#147D85] focus:outline-none"
                  />
                  {state.errors?.message && (
                    <p className="mt-1 text-xs text-red-600">{state.errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="btn-primary w-full sm:w-auto disabled:opacity-60"
                >
                  <Send size={15} />
                  <span>{isPending ? "Submitting..." : "Submit Enquiry"}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
