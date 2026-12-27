"use client";

import { useState } from "react";
import ImageUploader from "./ImageUploader";
import {
  HomepageHeroContent,
  HomepageSpecialtiesContent,
  HomepageAboutContent,
  HomepageWhyNalvinContent,
  HomepageFacilitiesContent,
  HomepageJourneyContent,
  HomepageCTAContent,
  HomepageLayoutContent,
  WhyNalvinAdvantage,
  FacilityPreviewItem,
  CareJourneyStep,
} from "@/types/cms";
import { Plus, Trash2, ArrowUp, ArrowDown, Sparkles, Smile, Scissors } from "lucide-react";

interface HomepageEditorProps {
  hero: HomepageHeroContent;
  setHero: React.Dispatch<React.SetStateAction<HomepageHeroContent>>;
  specialties: HomepageSpecialtiesContent;
  setSpecialties: React.Dispatch<React.SetStateAction<HomepageSpecialtiesContent>>;
  about: HomepageAboutContent;
  setAbout: React.Dispatch<React.SetStateAction<HomepageAboutContent>>;
  whyNalvin: HomepageWhyNalvinContent;
  setWhyNalvin: React.Dispatch<React.SetStateAction<HomepageWhyNalvinContent>>;
  facilities: HomepageFacilitiesContent;
  setFacilities: React.Dispatch<React.SetStateAction<HomepageFacilitiesContent>>;
  journey: HomepageJourneyContent;
  setJourney: React.Dispatch<React.SetStateAction<HomepageJourneyContent>>;
  cta: HomepageCTAContent;
  setCta: React.Dispatch<React.SetStateAction<HomepageCTAContent>>;
  layout: HomepageLayoutContent;
  setLayout: React.Dispatch<React.SetStateAction<HomepageLayoutContent>>;
  onOpenMediaLibrary: (category?: any) => void;
}

export default function HomepageEditor({
  hero,
  setHero,
  specialties,
  setSpecialties,
  about,
  setAbout,
  whyNalvin,
  setWhyNalvin,
  facilities,
  setFacilities,
  journey,
  setJourney,
  cta,
  setCta,
  layout,
  setLayout,
  onOpenMediaLibrary,
}: HomepageEditorProps) {
  const [activeTab, setActiveTab] = useState<
    "hero" | "specialties" | "about" | "why" | "facilities" | "journey" | "cta" | "layout"
  >("hero");

  // Handlers for Why Nalvin Advantages
  const handleAddAdvantage = () => {
    const newItem: WhyNalvinAdvantage = {
      id: `why-${Date.now()}`,
      title: "New Hospital Advantage",
      desc: "Describe the clinical or patient care advantage here.",
      icon: "ShieldCheck",
    };
    setWhyNalvin((prev) => ({
      ...prev,
      advantages: [...prev.advantages, newItem],
    }));
  };

  const handleRemoveAdvantage = (id: string) => {
    setWhyNalvin((prev) => ({
      ...prev,
      advantages: prev.advantages.filter((a) => a.id !== id),
    }));
  };

  const handleMoveAdvantage = (index: number, direction: "up" | "down") => {
    const list = [...whyNalvin.advantages];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= list.length) return;
    const temp = list[index];
    list[index] = list[targetIndex];
    list[targetIndex] = temp;
    setWhyNalvin((prev) => ({ ...prev, advantages: list }));
  };

  // Handlers for Facility Preview Cards
  const handleAddFacility = () => {
    const newItem: FacilityPreviewItem = {
      id: `fac-${Date.now()}`,
      title: "New Clinical Suite",
      category: "Hospital Infrastructure",
      desc: "Description of modern clinical suite and equipment.",
      image: "/images/hero-clinic.jpg",
      imageAlt: "Clinical space at NALVIN HOSPITAL",
    };
    setFacilities((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };

  const handleRemoveFacility = (id: string) => {
    setFacilities((prev) => ({
      ...prev,
      items: prev.items.filter((f) => f.id !== id),
    }));
  };

  // Handlers for Care Journey Steps
  const handleAddStep = () => {
    const nextNum = (journey.steps.length + 1).toString().padStart(2, "0");
    const newItem: CareJourneyStep = {
      id: `step-${Date.now()}`,
      stepNumber: nextNum,
      title: "New Care Milestone",
      desc: "Step description explaining the clinical consultation or treatment phase.",
      icon: "CheckCircle2",
    };
    setJourney((prev) => ({
      ...prev,
      steps: [...prev.steps, newItem],
    }));
  };

  const handleRemoveStep = (id: string) => {
    setJourney((prev) => ({
      ...prev,
      steps: prev.steps.filter((s) => s.id !== id),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
        {[
          { id: "hero", label: "1. Main Hero" },
          { id: "specialties", label: "2. Orthopaedic Specialities" },
          { id: "about", label: "3. Hospital Intro" },
          { id: "why", label: "4. Why Nalvin" },
          { id: "facilities", label: "5. Hospital Facilities" },
          { id: "journey", label: "6. Patient Journey" },
          { id: "cta", label: "7. Homepage CTA" },
          { id: "layout", label: "8. Section Order & Visibility" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
              activeTab === tab.id
                ? "bg-[#147D85] text-white shadow-xs"
                : "bg-white text-[#64748B] hover:bg-[#EFF8F8] hover:text-[#102344] border border-[#E2E8F0]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* SECTION 1: MAIN HERO */}
      {activeTab === "hero" && (
        <div className="card p-6 border border-[#E2E8F0] bg-white space-y-5">
          <div>
            <h3 className="text-lg font-bold text-[#102344]">Homepage Main Hero Section</h3>
            <p className="text-xs text-[#64748B]">
              Configure the top headline, introduction, action buttons, badges, and primary clinic image.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Top Eyebrow Badge</label>
              <input
                type="text"
                value={hero.eyebrow}
                onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344] focus:border-[#147D85] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#102344]">Timing Badge (Top Right)</label>
              <input
                type="text"
                value={hero.timingBadge}
                onChange={(e) => setHero({ ...hero, timingBadge: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344] focus:border-[#147D85] focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Main Headline</label>
            <input
              type="text"
              value={hero.heading}
              onChange={(e) => setHero({ ...hero, heading: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm font-semibold text-[#102344] focus:border-[#147D85] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Headline Highlight Words (Blue Accent)</label>
            <input
              type="text"
              value={hero.headingHighlight}
              onChange={(e) => setHero({ ...hero, headingHighlight: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#147D85] focus:border-[#147D85] focus:outline-hidden"
              placeholder="e.g. Smile, Skin"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Supporting Description</label>
            <textarea
              rows={3}
              value={hero.description}
              onChange={(e) => setHero({ ...hero, description: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-3 text-xs text-[#102344] focus:border-[#147D85] focus:outline-hidden"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Primary Button Text</label>
              <input
                type="text"
                value={hero.primaryBtnText}
                onChange={(e) => setHero({ ...hero, primaryBtnText: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Primary Button Destination</label>
              <input
                type="text"
                value={hero.primaryBtnHref}
                onChange={(e) => setHero({ ...hero, primaryBtnHref: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Secondary Button Text</label>
              <input
                type="text"
                value={hero.secondaryBtnText}
                onChange={(e) => setHero({ ...hero, secondaryBtnText: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Secondary Button Destination</label>
              <input
                type="text"
                value={hero.secondaryBtnHref}
                onChange={(e) => setHero({ ...hero, secondaryBtnHref: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
          </div>

          {/* Hero Image Control */}
          <div className="pt-2">
            <ImageUploader
              label="Hero Clinic Photograph"
              imageSrc={hero.clinicImage}
              imageAlt={hero.clinicImageAlt}
              category="Homepage Hero"
              presetKey="homepage-hero-desktop"
              onImageChange={(url) => setHero({ ...hero, clinicImage: url })}
              onAltChange={(alt) => setHero({ ...hero, clinicImageAlt: alt })}
              onOpenMediaLibrary={() => onOpenMediaLibrary("Homepage Hero")}
              hint="Recommended: 1200x900px, under 2MB. Replaces the main clinic photograph in the hero frame."
            />
          </div>

          {/* Floating Badges */}
          <div className="grid gap-4 sm:grid-cols-2 pt-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Floating Badge Title</label>
              <input
                type="text"
                value={hero.badgeTitle}
                onChange={(e) => setHero({ ...hero, badgeTitle: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Floating Badge Subtitle</label>
              <input
                type="text"
                value={hero.badgeSubtitle}
                onChange={(e) => setHero({ ...hero, badgeSubtitle: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: SPECIALTIES */}
      {activeTab === "specialties" && (
        <div className="card p-6 border border-[#E2E8F0] bg-white space-y-6">
          <div>
            <h3 className="text-lg font-bold text-[#102344]">Specialized Care Across Three Key Areas</h3>
            <p className="text-xs text-[#64748B]">
              Manage the 3 core hospital discipline cards (Dental Care, Skin Care, Hair Care) and replace their clinical images.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Section Eyebrow</label>
              <input
                type="text"
                value={specialties.eyebrow}
                onChange={(e) => setSpecialties({ ...specialties, eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Section Heading</label>
              <input
                type="text"
                value={specialties.heading}
                onChange={(e) => setSpecialties({ ...specialties, heading: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
          </div>

          {specialties.items.map((item, idx) => (
            <div key={item.id} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FDFF] p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                <span className="font-extrabold text-sm text-[#102344]">
                  Specialty {idx + 1}: {item.title}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-[#102344]">Title</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const updated = [...specialties.items];
                      updated[idx].title = e.target.value;
                      setSpecialties({ ...specialties, items: updated });
                    }}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#102344]">Tagline</label>
                  <input
                    type="text"
                    value={item.tagline}
                    onChange={(e) => {
                      const updated = [...specialties.items];
                      updated[idx].tagline = e.target.value;
                      setSpecialties({ ...specialties, items: updated });
                    }}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#102344]">Description</label>
                <textarea
                  rows={2}
                  value={item.desc}
                  onChange={(e) => {
                    const updated = [...specialties.items];
                    updated[idx].desc = e.target.value;
                    setSpecialties({ ...specialties, items: updated });
                  }}
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-2 text-xs text-[#102344]"
                />
              </div>

              <ImageUploader
                label={`${item.title} Image`}
                imageSrc={item.image}
                imageAlt={item.imageAlt}
                category={
                  item.title.includes("Dental")
                    ? "Dental Care"
                    : item.title.includes("Skin")
                    ? "Skin Care"
                    : "Hair Care"
                }
                presetKey={
                  item.title.includes("Dental")
                    ? "dental-card"
                    : item.title.includes("Skin")
                    ? "skin-card"
                    : "hair-card"
                }
                onImageChange={(url) => {
                  const updated = [...specialties.items];
                  updated[idx].image = url;
                  setSpecialties({ ...specialties, items: updated });
                }}
                onAltChange={(alt) => {
                  const updated = [...specialties.items];
                  updated[idx].imageAlt = alt;
                  setSpecialties({ ...specialties, items: updated });
                }}
                onOpenMediaLibrary={() => onOpenMediaLibrary()}
              />
            </div>
          ))}
        </div>
      )}

      {/* SECTION 3: ABOUT PREVIEW */}
      {activeTab === "about" && (
        <div className="card p-6 border border-[#E2E8F0] bg-white space-y-5">
          <div>
            <h3 className="text-lg font-bold text-[#102344]">About NALVIN HOSPITAL – Homepage Preview</h3>
            <p className="text-xs text-[#64748B]">
              Update the hospital introduction section, story paragraphs, and featured building/clinic image.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Eyebrow Label</label>
              <input
                type="text"
                value={about.eyebrow}
                onChange={(e) => setAbout({ ...about, eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Section Title</label>
              <input
                type="text"
                value={about.heading}
                onChange={(e) => setAbout({ ...about, heading: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Story Paragraph 1</label>
            <textarea
              rows={2}
              value={about.paragraphs[0] || ""}
              onChange={(e) => {
                const p = [...about.paragraphs];
                p[0] = e.target.value;
                setAbout({ ...about, paragraphs: p });
              }}
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-2 text-xs text-[#102344]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Story Paragraph 2</label>
            <textarea
              rows={2}
              value={about.paragraphs[1] || ""}
              onChange={(e) => {
                const p = [...about.paragraphs];
                p[1] = e.target.value;
                setAbout({ ...about, paragraphs: p });
              }}
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-2 text-xs text-[#102344]"
            />
          </div>

          <ImageUploader
            label="About Hospital Image"
            imageSrc={about.image}
            imageAlt={about.imageAlt}
            category="About Hospital"
            presetKey="facility-image"
            onImageChange={(url) => setAbout({ ...about, image: url })}
            onAltChange={(alt) => setAbout({ ...about, imageAlt: alt })}
            onOpenMediaLibrary={() => onOpenMediaLibrary("About Hospital")}
          />
        </div>
      )}

      {/* SECTION 4: WHY NALVIN */}
      {activeTab === "why" && (
        <div className="card p-6 border border-[#E2E8F0] bg-white space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#102344]">Why Nalvin Advantages</h3>
              <p className="text-xs text-[#64748B]">
                Manage the clinical integrity pillars. Add, edit, remove, and reorder advantage cards.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddAdvantage}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#147D85] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0F646B] transition"
            >
              <Plus size={14} />
              <span>Add Advantage</span>
            </button>
          </div>

          <div className="grid gap-3">
            {whyNalvin.advantages.map((item, index) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FDFF]"
              >
                <div className="flex-1 space-y-2 w-full">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-[#147D85]">#{index + 1}</span>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const list = [...whyNalvin.advantages];
                        list[index].title = e.target.value;
                        setWhyNalvin({ ...whyNalvin, advantages: list });
                      }}
                      className="font-bold text-xs text-[#102344] rounded border border-[#E2E8F0] px-2 py-1 w-full max-w-sm bg-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={item.desc}
                    onChange={(e) => {
                      const list = [...whyNalvin.advantages];
                      list[index].desc = e.target.value;
                      setWhyNalvin({ ...whyNalvin, advantages: list });
                    }}
                    className="w-full text-xs text-[#64748B] rounded border border-[#E2E8F0] p-2 bg-white"
                  />
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => handleMoveAdvantage(index, "up")}
                    className="p-1 rounded text-slate-500 hover:bg-slate-200 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={index === whyNalvin.advantages.length - 1}
                    onClick={() => handleMoveAdvantage(index, "down")}
                    className="p-1 rounded text-slate-500 hover:bg-slate-200 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveAdvantage(item.id)}
                    className="p-1 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 5: HOSPITAL FACILITIES (FACILITIES) */}
      {activeTab === "facilities" && (
        <div className="card p-6 border border-[#E2E8F0] bg-white space-y-5">
          <div>
            <h3 className="text-lg font-bold text-[#102344]">Inside NALVIN HOSPITAL – Facilities Section</h3>
            <p className="text-xs text-[#64748B] mt-1">
              Edit the homepage Facilities section eyebrow, heading, and description here.
            </p>
          </div>

          <div className="rounded-xl border border-[#147D85]/25 bg-[#EFF8F8] p-4 text-xs text-[#17243B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-bold text-[#102344]">Single Source of Truth for Facility Cards</p>
              <p className="text-[#475569] mt-0.5">
                Facility cards displayed on the homepage are managed exclusively in <strong>Hospital Modules &rarr; Facilities</strong>. Existing CMS data is preserved without overwriting.
              </p>
            </div>
            <a
              href="/admin/dashboard/facilities"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#147D85] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0F646B] transition shrink-0"
            >
              <span>Manage Facility Cards</span>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Section Eyebrow</label>
              <input
                type="text"
                value={facilities.eyebrow}
                onChange={(e) => setFacilities({ ...facilities, eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#147D85]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Section Heading</label>
              <input
                type="text"
                value={facilities.heading}
                onChange={(e) => setFacilities({ ...facilities, heading: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-bold text-[#102344]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Section Description</label>
            <textarea
              rows={2}
              value={facilities.description}
              onChange={(e) => setFacilities({ ...facilities, description: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-xs text-[#475569]"
            />
          </div>
        </div>
      )}

      {/* SECTION 6: PATIENT JOURNEY */}
      {activeTab === "journey" && (
        <div className="card p-6 border border-[#E2E8F0] bg-white space-y-5">
          <div className="rounded-xl border border-[#B45309]/25 bg-[#FEF3C7]/60 p-4 text-xs text-[#17243B]">
            <p className="font-bold text-[#B45309]">Archived Section — Not Rendered on Public Homepage</p>
            <p className="mt-0.5 text-[#475569]">
              The approved 9-section homepage layout does not display Patient Care Journey. Any existing records remain safely preserved in Supabase.
            </p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#102344]">Patient Care Journey</h3>
              <p className="text-xs text-[#64748B]">
                Manage the clinical pathway steps from consultation to recovery.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddStep}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#147D85] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0F646B] transition"
            >
              <Plus size={14} />
              <span>Add Step</span>
            </button>
          </div>

          <div className="grid gap-3">
            {journey.steps.map((step, idx) => (
              <div
                key={step.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FDFF]"
              >
                <div className="flex-1 space-y-2 w-full">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#147D85] bg-white px-2 py-1 rounded border border-[#E2E8F0]">
                      {step.stepNumber}
                    </span>
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => {
                        const list = [...journey.steps];
                        list[idx].title = e.target.value;
                        setJourney({ ...journey, steps: list });
                      }}
                      className="font-bold text-xs text-[#102344] rounded border border-[#E2E8F0] px-2 py-1 w-full max-w-sm bg-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={step.desc}
                    onChange={(e) => {
                      const list = [...journey.steps];
                      list[idx].desc = e.target.value;
                      setJourney({ ...journey, steps: list });
                    }}
                    className="w-full text-xs text-[#64748B] rounded border border-[#E2E8F0] p-2 bg-white"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveStep(step.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 7: CTA */}
      {activeTab === "cta" && (
        <div className="card p-6 border border-[#E2E8F0] bg-white space-y-5">
          <div>
            <h3 className="text-lg font-bold text-[#102344]">Get in Touch – Homepage CTA</h3>
            <p className="text-xs text-[#64748B]">
              Update the footer-level call-to-action banner on the homepage.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#102344]">Eyebrow</label>
              <input
                type="text"
                value={cta.eyebrow}
                onChange={(e) => setCta({ ...cta, eyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Heading</label>
              <input
                type="text"
                value={cta.heading}
                onChange={(e) => setCta({ ...cta, heading: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#102344]">Description</label>
            <textarea
              rows={2}
              value={cta.description}
              onChange={(e) => setCta({ ...cta, description: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-2 text-xs text-[#102344]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#101E3A]">Primary Button Text</label>
              <input
                type="text"
                value={cta.primaryBtnText}
                onChange={(e) => setCta({ ...cta, primaryBtnText: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#101E3A]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#101E3A]">Primary Button Link</label>
              <input
                type="text"
                value={cta.primaryBtnHref}
                onChange={(e) => setCta({ ...cta, primaryBtnHref: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#101E3A]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#101E3A]">Secondary Button Text</label>
              <input
                type="text"
                value={cta.secondaryBtnText}
                onChange={(e) => setCta({ ...cta, secondaryBtnText: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#101E3A]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#101E3A]">Secondary Button Link</label>
              <input
                type="text"
                value={cta.secondaryBtnHref}
                onChange={(e) => setCta({ ...cta, secondaryBtnHref: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#101E3A]"
              />
            </div>
          </div>
        </div>
      )}

      {/* SECTION 8: LAYOUT & VISIBILITY */}
      {activeTab === "layout" && (
        <div className="card p-6 bg-white space-y-4">
          <div className="border-b border-[#E2E8F0] pb-3">
            <h3 className="text-lg font-bold text-[#101E3A]">Homepage Section Order &amp; Visibility</h3>
            <p className="text-xs text-[#26354A]">
              Reorder homepage sections or toggle their public visibility. Changes follow the Draft &rarr; Publish workflow.
            </p>
          </div>

          <div className="space-y-2.5">
            {layout.sections.map((sec, idx) => (
              <div
                key={sec.key}
                className="flex items-center justify-between gap-4 rounded-lg border border-[#E2E8F0] bg-[#F7FAFC]/60 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={sec.visible}
                    onChange={(e) => {
                      const next = [...layout.sections];
                      next[idx] = { ...sec, visible: e.target.checked };
                      setLayout({ ...layout, sections: next });
                    }}
                    className="h-4 w-4 accent-[#147D85]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#101E3A]">{sec.label}</p>
                    <p className="text-[11px] text-[#26354A]">Key: {sec.key}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => {
                      const next = [...layout.sections];
                      const tmp = next[idx - 1];
                      next[idx - 1] = next[idx];
                      next[idx] = tmp;
                      setLayout({ ...layout, sections: next });
                    }}
                    className="rounded border border-[#E2E8F0] bg-white p-1.5 text-[#101E3A] disabled:opacity-40"
                    aria-label={`Move ${sec.label} up`}
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === layout.sections.length - 1}
                    onClick={() => {
                      const next = [...layout.sections];
                      const tmp = next[idx + 1];
                      next[idx + 1] = next[idx];
                      next[idx] = tmp;
                      setLayout({ ...layout, sections: next });
                    }}
                    className="rounded border border-[#E2E8F0] bg-white p-1.5 text-[#101E3A] disabled:opacity-40"
                    aria-label={`Move ${sec.label} down`}
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* CMS-Controlled Headings for Treatments & Gallery Sections */}
          <div className="pt-5 border-t border-[#E2E8F0] space-y-4">
            <div>
              <h4 className="text-sm font-bold text-[#102344]">Section Headings (Treatments &amp; Gallery)</h4>
              <p className="text-xs text-[#64748B]">
                Customize the headings displayed above the Treatments and Gallery preview sections on the homepage.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-[#102344]">Treatments Section Eyebrow</label>
                <input
                  type="text"
                  value={layout.treatmentsEyebrow ?? ""}
                  onChange={(e) => setLayout({ ...layout, treatmentsEyebrow: e.target.value })}
                  placeholder="Confirmed Procedures"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#102344]">Treatments Section Heading</label>
                <input
                  type="text"
                  value={layout.treatmentsHeading ?? ""}
                  onChange={(e) => setLayout({ ...layout, treatmentsHeading: e.target.value })}
                  placeholder="Orthopaedic Treatments"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-bold text-[#102344]"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-[#102344]">Treatments Section Description</label>
              <textarea
                rows={2}
                value={layout.treatmentsDescription ?? ""}
                onChange={(e) => setLayout({ ...layout, treatmentsDescription: e.target.value })}
                placeholder="Evidence-based surgical and clinical care across our five confirmed orthopaedic specialities."
                className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-xs text-[#475569]"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-[#102344]">Gallery Section Eyebrow</label>
                <input
                  type="text"
                  value={layout.galleryEyebrow ?? ""}
                  onChange={(e) => setLayout({ ...layout, galleryEyebrow: e.target.value })}
                  placeholder="Visual Archive"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#102344]">Gallery Section Heading</label>
                <input
                  type="text"
                  value={layout.galleryHeading ?? ""}
                  onChange={(e) => setLayout({ ...layout, galleryHeading: e.target.value })}
                  placeholder="Hospital Gallery"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-bold text-[#102344]"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

