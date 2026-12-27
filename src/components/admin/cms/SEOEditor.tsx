"use client";

import { useState } from "react";
import { SEOMetadataContent } from "@/types/cms";
import ImageUploader from "./ImageUploader";
import { Globe, Search, Building2, FileText, Share2, Layers, CheckCircle2 } from "lucide-react";

interface SEOEditorProps {
  seo: SEOMetadataContent;
  setSeo: React.Dispatch<React.SetStateAction<SEOMetadataContent>>;
  onOpenMediaLibrary: (category?: any) => void;
}

export default function SEOEditor({ seo, setSeo, onOpenMediaLibrary }: SEOEditorProps) {
  const [activeTab, setActiveTab] = useState<"global" | "brand" | "pages" | "preview">("global");

  const orgName = seo.organizationName || "NALVIN HOSPITAL";
  const legalName = seo.legalName || "NALVIN HOSPITAL";
  const alternateNamesStr = (seo.alternateNames || ["NALVIN HOSPITAL", "NALVIN HOSPITAL"]).join(", ");

  return (
    <div className="card p-6 border border-[#E2E8F0] bg-white space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <h3 className="text-lg font-bold text-[#102344] flex items-center gap-2">
            <Globe size={18} className="text-[#147D85]" />
            <span>Search Engine Optimization (SEO) & Brand Metadata Studio</span>
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Manage global search meta tags, registered corporate legal entity data, page-specific titles, and Search Console indexing settings.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-[#F8FDFF] border border-[#E2E8F0] rounded-xl self-start">
          <button
            type="button"
            onClick={() => setActiveTab("global")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "global"
                ? "bg-white text-[#147D85] shadow-2xs border border-[#E2E8F0]"
                : "text-[#64748B] hover:text-[#102344]"
            }`}
          >
            Global Meta
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("brand")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "brand"
                ? "bg-white text-[#147D85] shadow-2xs border border-[#E2E8F0]"
                : "text-[#64748B] hover:text-[#102344]"
            }`}
          >
            Brand & Legal Entity
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("pages")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "pages"
                ? "bg-white text-[#147D85] shadow-2xs border border-[#E2E8F0]"
                : "text-[#64748B] hover:text-[#102344]"
            }`}
          >
            Page-Specific SEO
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "preview"
                ? "bg-white text-[#147D85] shadow-2xs border border-[#E2E8F0]"
                : "text-[#64748B] hover:text-[#102344]"
            }`}
          >
            Search Preview
          </button>
        </div>
      </div>

      {/* TAB 1: GLOBAL META & KEYWORDS */}
      {activeTab === "global" && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Homepage Title</label>
              <input
                type="text"
                value={seo.siteTitle}
                onChange={(e) => setSeo({ ...seo, siteTitle: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                placeholder="NALVIN HOSPITAL | Dental, Skin & Hair Care"
              />
              <p className="text-[11px] text-[#64748B] mt-1">
                Length: {seo.siteTitle.length} chars (Recommended: 50–60 chars)
              </p>
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Title Template</label>
              <input
                type="text"
                value={seo.titleTemplate}
                onChange={(e) => setSeo({ ...seo, titleTemplate: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                placeholder="%s | NALVIN HOSPITAL"
              />
              <p className="text-[11px] text-[#64748B] mt-1">
                Used dynamically across subpages: e.g. "Services | NALVIN HOSPITAL"
              </p>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Default Meta Description</label>
            <textarea
              rows={3}
              value={seo.defaultDescription}
              onChange={(e) => setSeo({ ...seo, defaultDescription: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-xs text-[#102344] leading-relaxed"
            />
            <p className="text-[11px] text-[#64748B] mt-1">
              Length: {seo.defaultDescription.length} characters (Recommended: 140–160 chars)
            </p>
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Keywords (Comma Separated)</label>
            <input
              type="text"
              value={seo.keywords.join(", ")}
              onChange={(e) =>
                setSeo({
                  ...seo,
                  keywords: e.target.value
                    .split(",")
                    .map((k) => k.trim())
                    .filter(Boolean),
                })
              }
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Canonical Base URL</label>
              <input
                type="url"
                value={seo.canonicalBase}
                onChange={(e) => setSeo({ ...seo, canonicalBase: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344] font-mono text-[11px]"
                placeholder="https://nalvinhospital.com"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Google Search Console Verification Token</label>
              <input
                type="text"
                value={seo.googleSiteVerification || ""}
                onChange={(e) => setSeo({ ...seo, googleSiteVerification: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344] font-mono text-[11px]"
                placeholder="e.g. google-site-verification=abc123xyz"
              />
            </div>
          </div>

          <ImageUploader
            label="Social Media Share Image (Open Graph / Twitter Card)"
            imageSrc={seo.ogImageUrl}
            category="Other"
            presetKey="og-image"
            onImageChange={(url) => setSeo({ ...seo, ogImageUrl: url })}
            onOpenMediaLibrary={() => onOpenMediaLibrary("Other")}
            hint="Recommended: 1200x630px JPG or PNG image shown when sharing the NALVIN HOSPITAL website on WhatsApp, LinkedIn, or Twitter."
          />
        </div>
      )}

      {/* TAB 2: BRAND & CORPORATE LEGAL ENTITY */}
      {activeTab === "brand" && (
        <div className="space-y-5">
          <div className="rounded-xl bg-[#EFF8F8]/50 border border-[#E2E8F0] p-4 text-xs text-[#102344]">
            <p className="font-bold flex items-center gap-1.5">
              <Building2 size={16} className="text-[#147D85]" />
              <span>Search Engine Entity & Knowledge Graph Configuration</span>
            </p>
            <p className="text-[#64748B] mt-1 leading-relaxed">
              Google uses Organization & LocalBusiness schema to distinguish between your public brand identity and your registered corporate company name.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Public Healthcare Brand Name</label>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setSeo({ ...seo, organizationName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                placeholder="NALVIN HOSPITAL"
              />
              <p className="text-[11px] text-[#64748B] mt-1">
                Used in Google Search Site Name and public navigation.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-[#102344]">Registered Legal Company Name</label>
              <input
                type="text"
                value={legalName}
                onChange={(e) => setSeo({ ...seo, legalName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                placeholder="NALVIN HOSPITAL"
              />
              <p className="text-[11px] text-[#64748B] mt-1">
                Full legal name incorporated under the Companies Act in India.
              </p>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Alternative Brand Names (Comma Separated)</label>
            <input
              type="text"
              value={alternateNamesStr}
              onChange={(e) =>
                setSeo({
                  ...seo,
                  alternateNames: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              placeholder="NALVIN HOSPITAL, NALVIN HOSPITAL, டிஆர்கே மருத்துவமனை திருத்தணி"
            />
            <p className="text-[11px] text-[#64748B] mt-1">
              Common query variants that should resolve to NALVIN HOSPITAL in search.
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: PAGE-SPECIFIC SEO OVERRIDES */}
      {activeTab === "pages" && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#E2E8F0] p-4 bg-white space-y-3">
            <h4 className="text-xs font-bold text-[#102344] flex items-center gap-1.5">
              <FileText size={15} className="text-[#147D85]" />
              <span>About Us Page (/about)</span>
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold text-[#64748B]">Page Title</label>
                <input
                  type="text"
                  value={seo.aboutTitle || ""}
                  onChange={(e) => setSeo({ ...seo, aboutTitle: e.target.value })}
                  placeholder="About Us | NALVIN HOSPITAL – Care • Compassion • Cure"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#64748B]">Meta Description</label>
                <input
                  type="text"
                  value={seo.aboutDescription || ""}
                  onChange={(e) => setSeo({ ...seo, aboutDescription: e.target.value })}
                  placeholder="Learn about NALVIN HOSPITAL in NALVIN HOSPITAL and corporate entity NALVIN HOSPITAL."
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] p-4 bg-white space-y-3">
            <h4 className="text-xs font-bold text-[#102344] flex items-center gap-1.5">
              <FileText size={15} className="text-[#147D85]" />
              <span>Services Page (/services)</span>
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold text-[#64748B]">Page Title</label>
                <input
                  type="text"
                  value={seo.servicesTitle || ""}
                  onChange={(e) => setSeo({ ...seo, servicesTitle: e.target.value })}
                  placeholder="Services | NALVIN HOSPITAL – Dental, Skin & Hair Care"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#64748B]">Meta Description</label>
                <input
                  type="text"
                  value={seo.servicesDescription || ""}
                  onChange={(e) => setSeo({ ...seo, servicesDescription: e.target.value })}
                  placeholder="Explore NALVIN HOSPITAL' dedicated healthcare specialties in NALVIN HOSPITAL: Dental Care, Skin Care, and Hair Care."
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] p-4 bg-white space-y-3">
            <h4 className="text-xs font-bold text-[#102344] flex items-center gap-1.5">
              <FileText size={15} className="text-[#147D85]" />
              <span>Contact Page (/contact)</span>
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold text-[#64748B]">Page Title</label>
                <input
                  type="text"
                  value={seo.contactTitle || ""}
                  onChange={(e) => setSeo({ ...seo, contactTitle: e.target.value })}
                  placeholder="Contact Us | NALVIN HOSPITAL – Care • Compassion • Cure"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#64748B]">Meta Description</label>
                <input
                  type="text"
                  value={seo.contactDescription || ""}
                  onChange={(e) => setSeo({ ...seo, contactDescription: e.target.value })}
                  placeholder="Contact NALVIN HOSPITAL in NALVIN HOSPITAL. Access hospital address, phone, and visiting hours."
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: GOOGLE SEARCH SNIPPET PREVIEW */}
      {activeTab === "preview" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FDFF] p-5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#147D85] mb-3">
              <Search size={14} />
              <span>Live Google Search Result Preview</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-2xs max-w-xl">
              {/* Google Search Result Header */}
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-full bg-[#147D85] text-white flex items-center justify-center font-bold text-[10px]">
                  NALVIN
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-[#202124]">{orgName}</span>
                  <span className="text-[#5f6368] text-[11px] ml-1.5 font-mono">{seo.canonicalBase}</span>
                </div>
              </div>

              {/* Title */}
              <h4 className="text-base sm:text-lg text-[#1a0dab] font-medium hover:underline cursor-pointer leading-snug">
                {seo.siteTitle}
              </h4>

              {/* Description Snippet */}
              <p className="text-xs sm:text-sm text-[#4d5156] mt-1.5 leading-relaxed line-clamp-2">
                {seo.defaultDescription}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#64748B] space-y-1">
            <p className="font-semibold text-[#102344] flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#42B89A]" />
              <span>Site Name Structured Data Connected:</span>
            </p>
            <p>
              Preferred Name: <strong>{orgName}</strong> • URL: <code className="font-mono text-[11px]">{seo.canonicalBase}</code> • Legal Name: <strong>{legalName}</strong>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
