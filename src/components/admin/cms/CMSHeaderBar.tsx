"use client";

import { Eye, EyeOff, Save, CheckCircle2, RotateCcw, Sparkles, Loader2 } from "lucide-react";

interface CMSHeaderBarProps {
  title: string;
  category: string;
  isPublished: boolean;
  hasDraft: boolean;
  updatedAt?: string;
  savingDraft: boolean;
  publishing: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
  onDiscardDraft?: () => void;
  onTogglePublish?: () => void;
  onOpenPreview: () => void;
}

export default function CMSHeaderBar({
  title,
  category,
  isPublished,
  hasDraft,
  updatedAt,
  savingDraft,
  publishing,
  onSaveDraft,
  onPublish,
  onDiscardDraft,
  onTogglePublish,
  onOpenPreview,
}: CMSHeaderBarProps) {
  return (
    <div className="rounded-xl p-5 sm:p-6 border border-[#E2E8F0] bg-white shadow-2xs mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Title & Status */}
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#147D85] bg-[#EFF8F8] px-2.5 py-0.5 rounded-full border border-[#E2E8F0]">
              {category}
            </span>

            {isPublished ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#15803D] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full border border-[#15803D]/20">
                <span className="h-1.5 w-1.5 rounded-full bg-[#15803D] animate-pulse" />
                Live on Website
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#64748B] bg-[#F1F5F9] px-2.5 py-0.5 rounded-full border border-[#E2E8F0]">
                <EyeOff size={11} />
                Hidden / Unpublished
              </span>
            )}

            {hasDraft && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B45309] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full border border-[#B45309]/20">
                Draft Changes Pending
              </span>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[#102344]">{title}</h2>
          {updatedAt && (
            <p className="text-[11px] text-[#64748B] mt-1">
              Last saved: {new Date(updatedAt).toLocaleString()}
            </p>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPreview}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold text-[#17243B] hover:bg-[#EFF8F8] hover:border-[#147D85] hover:text-[#147D85] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
          >
            <Eye size={14} className="text-[#147D85]" />
            <span>Preview</span>
          </button>

          {hasDraft && onDiscardDraft && (
            <button
              type="button"
              onClick={onDiscardDraft}
              title="Discard draft changes and revert to live version"
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#17243B] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
            >
              <RotateCcw size={13} />
              <span>Discard Draft</span>
            </button>
          )}

          <button
            type="button"
            disabled={savingDraft || publishing}
            onClick={onSaveDraft}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#147D85] bg-white px-4 py-2 text-xs font-bold text-[#147D85] hover:bg-[#EFF8F8] transition disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
          >
            {savingDraft ? (
              <Loader2 size={13} className="animate-spin text-[#147D85]" />
            ) : (
              <Save size={13} />
            )}
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            disabled={publishing || savingDraft}
            onClick={onPublish}
            className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-[#147D85] px-5 py-2 text-xs font-bold text-white hover:bg-[#0F646B] transition disabled:opacity-50 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]/40"
          >
            {publishing ? (
              <>
                <Loader2 size={13} className="animate-spin text-[#42B89A]" />
                <span>Publishing...</span>
              </>
            ) : (
              <>
                <Sparkles size={13} className="text-[#42B89A]" />
                <span>Publish</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

