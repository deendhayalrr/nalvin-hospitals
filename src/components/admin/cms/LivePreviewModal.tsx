"use client";

import { X, ExternalLink, Sparkles, AlertCircle } from "lucide-react";
import SafeImage from "@/components/SafeImage";

interface LivePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  sectionTitle: string;
  previewData: any;
  onPublishDirectly?: () => void;
}

export default function LivePreviewModal({
  isOpen,
  onClose,
  sectionTitle,
  previewData,
  onPublishDirectly,
}: LivePreviewModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#147D85]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col max-h-[92vh] max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E2E8F0] bg-[#F8FDFF]">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#42B89A]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#147D85]">
                Draft Preview (Not Published)
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-[#102344] mt-0.5">{sectionTitle}</h3>
          </div>

          <div className="flex items-center gap-3">
            {onPublishDirectly && (
              <button
                type="button"
                onClick={() => {
                  onPublishDirectly();
                  onClose();
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#147D85] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F646B] transition shadow-xs"
              >
                <Sparkles size={13} className="text-[#42B89A]" />
                <span>Publish Now</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full p-2 text-[#64748B] hover:bg-slate-100 hover:text-[#102344] transition"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Notice */}
        <div className="bg-amber-50 px-5 py-2.5 border-b border-amber-200 flex items-center gap-2 text-xs text-amber-900">
          <AlertCircle size={14} className="text-amber-700 shrink-0" />
          <span>
            This is an interactive simulation of your edited content. Click <strong>Publish to Live Site</strong> when you are ready to make these changes visible to public visitors.
          </span>
        </div>

        {/* Content Viewer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Social Media Draft Preview */}
          {Array.isArray(previewData?.links) && (
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                Social Media Draft Preview
              </span>
              {previewData.links.length === 0 ? (
                <p className="text-xs text-[#64748B]">No social links configured.</p>
              ) : (
                <div className="space-y-2">
                  {previewData.links.map((l: { id: string; label?: string; platform?: string; url?: string; isActive?: boolean }) => (
                    <div
                      key={l.id}
                      className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs"
                    >
                      <span className="font-bold text-[#101E3A]">{l.label || l.platform}</span>
                      <span className="font-mono text-[11px] text-[#147D85] truncate max-w-xs">
                        {l.isActive ? l.url || "No URL" : "Disabled"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SEO Metadata Draft Preview */}
          {previewData?.siteTitle && previewData?.defaultDescription !== undefined && (
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                Search Engine (SEO) Draft Preview
              </span>
              <p className="text-base font-bold text-[#1a0dab]">{previewData.siteTitle}</p>
              <p className="text-xs text-[#006621] font-mono">
                {previewData.canonicalBase || "http://localhost:3000"}
              </p>
              <p className="text-xs text-[#475569] leading-relaxed">
                {previewData.defaultDescription}
              </p>
            </div>
          )}

          {/* Contact Info Draft Preview */}
          {previewData?.hospitalName && (
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                Contact Information Preview
              </span>
              <h3 className="text-xl font-bold text-[#101E3A]">{previewData.hospitalName}</h3>
              {previewData.address && (
                <p className="text-xs text-[#475569]">{previewData.address}</p>
              )}
              {Array.isArray(previewData.phoneNumbers) && previewData.phoneNumbers.length > 0 && (
                <div className="text-xs text-[#147D85] font-semibold">
                  {previewData.phoneNumbers
                    .filter((p: { isActive?: boolean; number?: string }) => p.isActive && p.number)
                    .map((p: { number: string }) => p.number)
                    .join(" • ")}
                </div>
              )}
              {Array.isArray(previewData.emails) && previewData.emails.length > 0 && (
                <div className="text-xs text-[#475569]">
                  {previewData.emails
                    .filter((e: { isActive?: boolean; email?: string }) => e.isActive && e.email)
                    .map((e: { email: string }) => e.email)
                    .join(" • ")}
                </div>
              )}
            </div>
          )}

          {/* Google Maps Draft Preview */}
          {previewData?.mapTitle !== undefined && previewData?.isMapEnabled !== undefined && (
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-5 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                Google Maps Preview ({previewData.isMapEnabled ? "Enabled" : "Disabled"})
              </span>
              <h3 className="text-lg font-bold text-[#101E3A]">{previewData.mapTitle}</h3>
              {previewData.mapDescription && (
                <p className="text-xs text-[#475569]">{previewData.mapDescription}</p>
              )}
              {previewData.shareUrl && (
                <p className="text-[11px] font-mono text-[#147D85] break-all">
                  Directions: {previewData.shareUrl}
                </p>
              )}
            </div>
          )}

          {/* About Page Draft Preview */}
          {previewData?.aboutHero && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 space-y-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                  About Hero Draft Preview
                </span>
                {previewData.aboutHero.eyebrow && (
                  <p className="text-xs font-bold uppercase tracking-wider text-[#147D85]">
                    {previewData.aboutHero.eyebrow}
                  </p>
                )}
                <h2 className="text-2xl font-bold text-[#101E3A]">
                  {previewData.aboutHero.heading}
                </h2>
                {previewData.aboutHero.description && (
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {previewData.aboutHero.description}
                  </p>
                )}
              </div>

              {previewData?.aboutStory && (
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                    Hospital Introduction Preview
                  </span>
                  <h3 className="text-lg font-bold text-[#101E3A]">
                    {previewData.aboutStory.sectionTitle}
                  </h3>
                  {Array.isArray(previewData.aboutStory.paragraphs) &&
                    previewData.aboutStory.paragraphs[0] && (
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {previewData.aboutStory.paragraphs[0]}
                      </p>
                    )}
                </div>
              )}

              {previewData?.philosophy && (
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-5 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                    Clinical Focus Preview
                  </span>
                  <h3 className="text-lg font-bold text-[#101E3A]">
                    {previewData.philosophy.heading}
                  </h3>
                  <p className="text-xs text-[#475569]">{previewData.philosophy.description}</p>
                </div>
              )}
            </div>
          )}

          {/* Homepage Draft Preview */}
          {previewData?.hero && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                  Hero Draft Preview
                </span>
                {previewData.hero.badgeTitle && (
                  <p className="text-xs font-bold uppercase tracking-wider text-[#147D85]">
                    {previewData.hero.badgeTitle}
                  </p>
                )}
                <h2 className="text-2xl font-bold text-[#101E3A]">
                  {previewData.hero.heading}
                </h2>
                {previewData.hero.description && (
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {previewData.hero.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 pt-1 text-xs">
                  {previewData.hero.primaryBtnText && (
                    <span className="rounded-md bg-[#147D85] px-3 py-1.5 font-semibold text-white">
                      {previewData.hero.primaryBtnText} → {previewData.hero.primaryBtnHref}
                    </span>
                  )}
                  {previewData.hero.secondaryBtnText && (
                    <span className="rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 font-semibold text-[#101E3A]">
                      {previewData.hero.secondaryBtnText} → {previewData.hero.secondaryBtnHref}
                    </span>
                  )}
                </div>
              </div>

              {previewData?.layout?.sections && (
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                    Homepage Section Order &amp; Visibility
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {previewData.layout.sections.map((sec: { key: string; label: string; visible: boolean }, idx: number) => (
                      <div
                        key={sec.key}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                          sec.visible !== false
                            ? "border-[#E5E7EB] bg-[#F5FAFA] text-[#101E3A]"
                            : "border-slate-200 bg-slate-50 text-slate-400 line-through"
                        }`}
                      >
                        <span className="font-semibold">
                          0{idx + 1}. {sec.label}
                        </span>
                        <span className="font-bold">
                          {sec.visible !== false ? "Visible" : "Hidden"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {previewData?.cta && (
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-5 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                    Contact CTA Preview
                  </span>
                  <h3 className="text-lg font-bold text-[#101E3A]">{previewData.cta.heading}</h3>
                  <p className="text-xs text-[#475569]">{previewData.cta.description}</p>
                </div>
              )}
            </div>
          )}

          {/* Card Presentation of Key Preview Fields */}
          <div className="space-y-4">
            {previewData?.heading && (
              <div>
                <span className="text-[10px] font-bold uppercase text-[#147D85]">Headline</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102344] mt-0.5">
                  {previewData.heading}
                </h2>
              </div>
            )}

            {previewData?.eyebrow && (
              <div className="inline-block bg-[#EFF8F8] text-[#102344] px-3 py-1 rounded-full text-xs font-bold border border-[#E2E8F0]">
                {previewData.eyebrow}
              </div>
            )}

            {previewData?.description && (
              <div>
                <span className="text-[10px] font-bold uppercase text-[#147D85]">Description</span>
                <p className="text-sm text-[#64748B] leading-relaxed mt-0.5">
                  {previewData.description}
                </p>
              </div>
            )}

            {/* If a logo exists (e.g. Footer Settings) */}
            {previewData?.logoUrl && (
              <div>
                <span className="text-[10px] font-bold uppercase text-[#147D85]">Footer Brand Logo</span>
                <div className="mt-1.5 p-6 rounded-2xl bg-[#147D85] border border-[#147D85]/30 max-w-sm">
                  <div className="inline-flex items-center justify-center rounded-2xl bg-white p-3.5 shadow-md">
                    <div className="relative h-12 w-44">
                      <SafeImage
                        src={previewData.logoUrl}
                        alt={previewData?.logoAlt || "Footer Logo Preview"}
                        fill
                        className="object-contain"
                        sizes="176px"
                        fallbackSrc="/images/nalvin-hospital-logo.png"
                      />
                    </div>
                  </div>
                  {previewData?.caption && (
                    <p className="text-xs text-white/70 mt-3 font-medium">{previewData.caption}</p>
                  )}
                </div>
              </div>
            )}

            {/* If Founder Profile exists (e.g. About Page Preview) */}
            {previewData?.aboutFounder && (
              <div className="rounded-2xl border border-blue-200 bg-[#F8FDFF] p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#42B89A]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D85]">
                    Founder Profile Section ({previewData.aboutFounder.enabled ? "Active" : "Disabled"})
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#102344]">
                    {previewData.aboutFounder.founderName}
                  </h3>
                  <p className="text-xs font-semibold text-[#147D85]">
                    {previewData.aboutFounder.founderDesignation} • NALVIN HOSPITAL
                  </p>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-xs text-[#14234B] italic leading-relaxed">
                  &ldquo;{previewData.aboutFounder.founderStatement}&rdquo;
                </div>
                {previewData.aboutFounder.photoUrl && (
                  <div className="relative aspect-[3/4] w-36 rounded-xl overflow-hidden border border-[#E2E8F0]">
                    <SafeImage
                      src={previewData.aboutFounder.photoUrl}
                      alt={previewData.aboutFounder.photoAlt || "Founder Portrait"}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                {previewData.aboutFounder.qualifications && previewData.aboutFounder.qualifications.length > 0 && (
                  <div className="pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#102344] block mb-1.5">
                      Educational Qualifications
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {previewData.aboutFounder.qualifications.map((q: string, idx: number) => (
                        <span key={idx} className="px-2 py-0.5 rounded-md bg-[#E8F3FA] text-[#147D85] text-[11px] font-semibold border border-blue-200">
                          {q}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {previewData.aboutFounder.specialisations && previewData.aboutFounder.specialisations.length > 0 && (
                  <div className="pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#102344] block mb-1.5">
                      Professional Specialisations
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {previewData.aboutFounder.specialisations.map((s: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 p-1.5 rounded-lg bg-white border border-[#E2E8F0] text-xs font-medium text-[#14234B]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#42B89A]" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* If an image exists */}
            {(previewData?.clinicImage || previewData?.image || previewData?.departmentImage) && (
              <div>
                <span className="text-[10px] font-bold uppercase text-[#147D85]">Section Image</span>
                <div className="relative aspect-[16/9] max-w-lg mt-1 rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md bg-slate-100">
                  <SafeImage
                    src={
                      previewData?.clinicImage ||
                      previewData?.image ||
                      previewData?.departmentImage
                    }
                    alt="Preview Image"
                    fill
                    className="object-cover"
                    sizes="600px"
                  />
                </div>
              </div>
            )}

            {/* JSON Schema Inspector for Full Fidelity */}
            <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#102344] block mb-2">
                Structured Content Payload (JSON)
              </span>
              <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs font-mono overflow-x-auto max-h-60 leading-relaxed">
                {JSON.stringify(previewData, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

