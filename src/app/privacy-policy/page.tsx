import { Metadata } from "next";
import Link from "next/link";
import { getPublishedSection } from "@/lib/cms";
import * as defaults from "@/lib/cms-defaults";
import { LegalIdentityContent } from "@/types/cms";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy | NALVIN HOSPITAL",
  description: "Privacy Policy for the NALVIN HOSPITAL informational website and enquiry portal.",
  alternates: { canonical: `${siteUrl}/privacy-policy` },
};

export default async function PrivacyPolicyPage() {
  const legal = await getPublishedSection<LegalIdentityContent>(
    "legal_identity",
    defaults.DEFAULT_LEGAL_IDENTITY
  );
  const brandName = legal.publicBrandName || "NALVIN HOSPITAL";
  const companyName = legal.registeredCompanyName || brandName;

  return (
    <div className="bg-white text-[#17243B]">
      <section className="bg-[#F5FAFA] border-b border-[#E2E8F0]">
        <div className="container-editorial py-16">
          <span className="eyebrow">Legal &amp; Privacy</span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#102344]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[#64748B]">
            {brandName} — CARE • COMPASSION • CURE
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-editorial max-w-3xl space-y-8 text-sm sm:text-base text-[#26354A] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#101E3A]">1. Informational Website Scope</h2>
            <p>
              This website is an informational portal for {brandName}
              {companyName !== brandName ? ` (${companyName})` : ""}. It provides details about our orthopaedic specialities, doctors, facilities, and hospital contact information. It does not collect or store electronic medical records, prescriptions, or billing data.
            </p>
            {legal.legalDescription && (
              <p className="text-sm text-[#64748B]">{legal.legalDescription}</p>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#101E3A]">2. Information Submitted via Enquiries</h2>
            <p>
              When you submit the online enquiry form on our Contact page, we collect only the contact details and message you voluntarily provide (such as your name, phone number, optional email address, and department of interest) solely to respond to your enquiry.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#101E3A]">3. Data Security &amp; Access</h2>
            <p>
              Enquiry submissions are stored securely and are accessible only to authorized NALVIN HOSPITAL administrators for the purpose of responding to your request.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E8F0]">
            <Link href="/contact" className="font-bold text-[#147D85] hover:text-[#101E3A]">
              &larr; Return to Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
