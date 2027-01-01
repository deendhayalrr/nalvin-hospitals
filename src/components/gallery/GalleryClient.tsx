"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SafeImage from "@/components/SafeImage";
import AnimatedSection from "@/components/AnimatedSection";
import { AboutScrollProgress, PerspectiveImageFrame } from "@/components/AboutMotion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Camera,
  ArrowRight,
  Filter,
  Loader2,
} from "lucide-react";
import { GalleryImage } from "@/types/gallery";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

interface GalleryClientProps {
  initialImages?: GalleryImage[];
  introDescription?: string;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function GalleryClient({
  initialImages = [],
  introDescription,
}: GalleryClientProps) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All Images");
  const [images, setImages] = useState<GalleryImage[]>(initialImages);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxLoading, setLightboxLoading] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase
      .from("gallery_images")
      .select("*")
      .eq("is_published", true)
      .order("is_featured", { ascending: false })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setImages(data as GalleryImage[]);
      });
  }, []);

  // Deduplicate by id & public_url defensively so no image is ever repeated
  const uniqueImages = images.filter(
    (img, idx, arr) =>
      arr.findIndex((other) => other.id === img.id || other.public_url === img.public_url) === idx
  );

  // Derive categories and counts strictly from actual published CMS records
  const categoryCounts = uniqueImages.reduce<Record<string, number>>((acc, img) => {
    if (img.category) {
      acc[img.category] = (acc[img.category] || 0) + 1;
    }
    return acc;
  }, {});
  const presentCategories = Object.keys(categoryCounts);
  const categories = presentCategories.length > 0 ? ["All Images", ...presentCategories] : [];

  const effectiveCategory =
    selectedCategory === "All Images" ||
    presentCategories.includes(selectedCategory as GalleryImage["category"])
      ? selectedCategory
      : "All Images";

  const filteredImages =
    effectiveCategory === "All Images"
      ? uniqueImages
      : uniqueImages.filter((img) => img.category === effectiveCategory);

  // Featured Photography section: only shown on "All Images" when >= 3 published images exist,
  // and those featured IDs are excluded from the main grid so no image appears twice.
  const explicitFeatured = uniqueImages.filter((img) => img.is_featured);
  const featuredImages =
    effectiveCategory === "All Images" && uniqueImages.length >= 3
      ? (explicitFeatured.length > 0 ? explicitFeatured : uniqueImages).slice(0, 3)
      : [];
  const featuredIds = new Set(featuredImages.map((img) => img.id));
  const mainGridImages =
    featuredImages.length > 0
      ? filteredImages.filter((img) => !featuredIds.has(img.id))
      : filteredImages;

  const openLightboxById = (id: string) => {
    const idx = filteredImages.findIndex((img) => img.id === id);
    if (idx >= 0) {
      setLightboxLoading(true);
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setLightboxLoading(false);
  }, []);

  const handleNext = useCallback(() => {
    setLightboxLoading(true);
    setLightboxIndex((prev) =>
      prev === null || filteredImages.length === 0
        ? null
        : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  const handlePrev = useCallback(() => {
    setLightboxLoading(true);
    setLightboxIndex((prev) =>
      prev === null || filteredImages.length === 0
        ? null
        : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, handleNext, handlePrev, closeLightbox]);

  const activeImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  // Editorial masonry pattern for desktop 12-col grid (zero awkward gaps)
  const getMasonryLayoutClass = (index: number, total: number) => {
    if (total === 1) return "col-span-2 lg:col-span-12 aspect-[16/9]";
    if (total === 2) return "col-span-1 lg:col-span-6 aspect-[16/10]";
    const mod = index % 5;
    if (mod === 0) return "col-span-2 lg:col-span-7 aspect-[16/10]";
    if (mod === 1) return "col-span-1 lg:col-span-5 aspect-[4/3] lg:aspect-[16/11]";
    if (mod === 2) return "col-span-1 lg:col-span-4 aspect-[4/3]";
    if (mod === 3) return "col-span-2 sm:col-span-1 lg:col-span-4 aspect-[4/3]";
    return "col-span-2 lg:col-span-4 aspect-[4/3]";
  };

  return (
    <div className="bg-white text-[#102344] overflow-x-clip">
      <AboutScrollProgress />

      {/* 1. EDITORIAL GALLERY HERO */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-9 sm:py-12 lg:py-14">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#087F83] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#102344] font-semibold">Gallery</span>
            </nav>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <AnimatedSection immediate delay={0.04}>
                <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                  Visual Archive • NALVIN HOSPITAL
                </span>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.08}>
                <h1 className="text-[2.125rem] sm:text-[2.85rem] lg:text-[3.25rem] font-bold tracking-tight text-[#102344] leading-[1.08] text-balance">
                  Hospital Gallery
                </h1>
              </AnimatedSection>
              <AnimatedSection immediate delay={0.14}>
                <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.7] max-w-[56ch]">
                  {introDescription ||
                    "Explore Nalvin Hospital's environment, reception areas, facilities, and clinical spaces through our curated hospital photography archive."}
                </p>
              </AnimatedSection>
            </div>

            {/* Right: CMS-driven Photo Composition or Clean Archive Summary */}
            <div className="lg:col-span-5">
              {uniqueImages.length > 0 ? (
                <PerspectiveImageFrame immediate delay={0.1} maxTilt={2.6}>
                  <button
                    type="button"
                    onClick={() => openLightboxById(uniqueImages[0].id)}
                    aria-label={`Open ${uniqueImages[0].title}`}
                    className="group relative w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F9FA] p-2.5 shadow-sm text-left"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                      <SafeImage
                        src={uniqueImages[0].public_url}
                        alt={uniqueImages[0].alt_text || uniqueImages[0].title}
                        fill
                        priority
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </div>
                  </button>
                </PerspectiveImageFrame>
              ) : (
                <AnimatedSection immediate delay={0.12}>
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9FA] p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                        Curated Photography
                      </span>
                      <Camera size={18} className="text-[#087F83]" />
                    </div>
                    <p className="text-base font-bold text-[#102344]">
                      Nalvin Hospital Spaces &amp; Clinical Environment
                    </p>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      Published hospital photographs managed via the Admin Gallery appear here
                      with interactive category filtering and full-screen lightbox viewing.
                    </p>
                  </div>
                </AnimatedSection>
              )}
            </div>
          </div>

          {/* Dynamic Category Filter Bar */}
          {categories.length > 0 && (
            <AnimatedSection immediate delay={0.18}>
              <div className="mt-8 pt-5 border-t border-[#E2E8F0] max-w-full min-w-0">
                <div
                  role="group"
                  aria-label="Gallery category filters"
                  className="flex items-center gap-2.5 overflow-x-auto max-w-full pb-2 md:flex-wrap md:overflow-visible md:pb-0"
                >
                  <div className="inline-flex items-center gap-2 shrink-0 text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B] pr-1">
                    <Filter size={14} className="text-[#087F83]" />
                    <span className="whitespace-nowrap">Category:</span>
                  </div>

                  {categories.map((category) => {
                    const active = effectiveCategory === category;
                    const count =
                      category === "All Images"
                        ? uniqueImages.length
                        : categoryCounts[category] || 0;

                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedCategory(category);
                          setLightboxIndex(null);
                        }}
                        className={`relative inline-flex items-center gap-2 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-colors duration-200 border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] ${
                          active
                            ? "text-white border-[#102344]"
                            : "bg-[#F7F9FA] text-[#102344] border-[#E2E8F0] hover:border-[#087F83] hover:bg-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId={prefersReduced ? undefined : "gallery-filter-pill"}
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[#102344]"
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                        <span
                          className={`relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-white text-[#087F83] border border-[#E2E8F0]"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

      {/* 2. FEATURED PHOTOGRAPHY SECTION (WHEN >= 3 IMAGES & "ALL IMAGES" SELECTED) */}
      {featuredImages.length > 0 && (
        <section className="bg-[#F7F9FA] border-b border-[#E2E8F0]">
          <div className="container-editorial py-10 sm:py-14 space-y-6">
            <AnimatedSection className="space-y-1.5">
              <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                Featured Photography
              </span>
              <h2 className="text-[1.625rem] sm:text-[2rem] font-bold tracking-tight text-[#102344]">
                Highlighted Hospital Spaces
              </h2>
            </AnimatedSection>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
              {/* Primary Large Featured Photo */}
              <div className="lg:col-span-7">
                <PerspectiveImageFrame delay={0.05} maxTilt={2.2}>
                  <button
                    type="button"
                    onClick={() => openLightboxById(featuredImages[0].id)}
                    aria-label={`View ${featuredImages[0].title}`}
                    className="group relative w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white text-left shadow-xs hover:shadow-md transition-all duration-300"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F9FA]">
                      <SafeImage
                        src={featuredImages[0].public_url}
                        alt={featuredImages[0].alt_text || featuredImages[0].title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                      />
                      <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[#E2E8F0] px-3 py-1.5 text-[11px] font-bold text-[#102344] opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                        <Maximize2 size={12} className="text-[#087F83]" />
                        <span>View Photo</span>
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 space-y-1">
                      {featuredImages[0].category && (
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          {featuredImages[0].category}
                        </span>
                      )}
                      <h3 className="text-lg font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                        {featuredImages[0].title}
                      </h3>
                      {featuredImages[0].caption && (
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {featuredImages[0].caption}
                        </p>
                      )}
                    </div>
                  </button>
                </PerspectiveImageFrame>
              </div>

              {/* Supporting Featured Photos */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
                {featuredImages.slice(1, 3).map((img) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => openLightboxById(img.id)}
                    aria-label={`View ${img.title}`}
                    className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-left flex flex-col sm:flex-col lg:flex-row hover:border-[#087F83] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                  >
                    <div className="relative aspect-[16/10] lg:w-44 shrink-0 bg-[#F7F9FA] overflow-hidden">
                      <SafeImage
                        src={img.public_url}
                        alt={img.alt_text || img.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        sizes="(max-width: 1024px) 100vw, 176px"
                      />
                    </div>
                    <div className="p-4 flex flex-col justify-center space-y-1">
                      {img.category && (
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                          {img.category}
                        </span>
                      )}
                      <h3 className="text-base font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                        {img.title}
                      </h3>
                      {img.caption && (
                        <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                          {img.caption}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. EDITORIAL MASONRY IMAGE COLLECTION */}
      <section className="bg-[#F7F9FA] border-b border-[#E2E8F0]">
        <div className="container-editorial py-10 sm:py-14 lg:py-16">
          {filteredImages.length === 0 ? (
            <AnimatedSection>
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 sm:p-12 text-center max-w-xl mx-auto shadow-xs">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7F9FA] border border-[#E2E8F0] text-[#087F83]">
                  <Camera size={22} />
                </div>
                <h2 className="text-xl font-bold text-[#102344]">
                  No Published Photographs Yet
                </h2>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {effectiveCategory === "All Images"
                    ? "Published hospital photographs uploaded through the Admin Gallery will appear here automatically."
                    : `No published photographs in "${effectiveCategory}" yet.`}
                </p>
              </div>
            </AnimatedSection>
          ) : mainGridImages.length > 0 ? (
            <div className="space-y-6">
              {featuredImages.length > 0 && (
                <AnimatedSection className="space-y-1">
                  <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                    Complete Archive
                  </span>
                  <h2 className="text-[1.625rem] sm:text-[2rem] font-bold tracking-tight text-[#102344]">
                    All Hospital Photographs
                  </h2>
                </AnimatedSection>
              )}

              <motion.div
                layout={!prefersReduced}
                className="grid grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-5"
              >
                <AnimatePresence mode="popLayout">
                  {mainGridImages.map((img, index) => (
                    <motion.button
                      key={img.id}
                      type="button"
                      layout={!prefersReduced}
                      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                      transition={{
                        duration: 0.4,
                        delay: prefersReduced ? 0 : Math.min(index * 0.04, 0.25),
                        ease: EASE_EDITORIAL,
                      }}
                      onClick={() => openLightboxById(img.id)}
                      aria-label={`View ${img.title}`}
                      className={`group overflow-hidden rounded-xl sm:rounded-2xl border border-[#E2E8F0] bg-white text-left flex flex-col justify-between hover:border-[#087F83] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F83] ${getMasonryLayoutClass(
                        index,
                        mainGridImages.length
                      )}`}
                    >
                      <div className="relative w-full flex-1 min-h-[160px] sm:min-h-[220px] bg-[#F7F9FA] overflow-hidden border-b border-[#E2E8F0]">
                        <SafeImage
                          src={img.public_url}
                          alt={img.alt_text || img.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          sizes="(max-width: 768px) 50vw, 40vw"
                        />
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-bold text-[#102344] opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                          <Maximize2 size={12} className="text-[#087F83]" />
                          <span className="hidden sm:inline">View</span>
                        </span>
                      </div>
                      <div className="p-3.5 sm:p-5 space-y-1">
                        {img.category && (
                          <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F83]">
                            {img.category}
                          </span>
                        )}
                        <h3 className="text-[15px] sm:text-lg font-bold text-[#102344] group-hover:text-[#087F83] transition-colors leading-snug">
                          {img.title}
                        </h3>
                        {img.caption && (
                          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2">
                            {img.caption}
                          </p>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          ) : null}
        </div>
      </section>

      {/* 4. GALLERY CLOSING ENQUIRY SECTION */}
      <section className="bg-white">
        <div className="container-editorial py-10 sm:py-14">
          <AnimatedSection>
            <div className="rounded-2xl bg-[#102344] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <span className="inline-block text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#42B89A]">
                  Hospital Guidance
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold !text-white">
                  Interested in Visiting Nalvin Hospital?
                </h2>
                <p className="text-sm sm:text-base text-white/85 leading-[1.7]">
                  Contact our team for hospital location directions, consultation enquiries, or
                  department guidance.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#087F83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06696C] transition-colors min-h-[44px] w-full sm:w-auto group"
                >
                  <span>Contact Hospital</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/departments"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors min-h-[44px] w-full sm:w-auto"
                >
                  <span>Explore Departments</span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 5. PREMIUM LIGHTBOX */}
      <AnimatePresence>
        {activeImage && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B172A]/92 p-3 sm:p-6 backdrop-blur-xs"
            onClick={closeLightbox}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="relative w-full max-w-5xl rounded-2xl bg-white overflow-hidden border border-[#E2E8F0] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || filteredImages.length <= 1) return;
                const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                if (Math.abs(deltaX) > 48) {
                  if (deltaX < 0) handleNext();
                  else handlePrev();
                }
                touchStartX.current = null;
              }}
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E2E8F0] bg-[#F7F9FA]">
                <div className="min-w-0">
                  {activeImage.category && (
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#087F83]">
                      {activeImage.category}
                    </span>
                  )}
                  <h3 className="text-sm sm:text-base font-bold text-[#102344] truncate">
                    {activeImage.title}
                  </h3>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-semibold text-[#64748B]">
                    {lightboxIndex + 1} / {filteredImages.length}
                  </span>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#102344] hover:border-[#087F83] hover:text-[#087F83] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83]"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Stage */}
              <div className="relative aspect-[16/10] w-full bg-[#0B172A]">
                {lightboxLoading && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center text-white/70">
                    <Loader2 size={26} className="animate-spin" />
                  </div>
                )}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage.id}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="relative h-full w-full"
                  >
                    <SafeImage
                      src={activeImage.public_url}
                      alt={activeImage.alt_text || activeImage.title}
                      fill
                      onLoad={() => setLightboxLoading(false)}
                      className="object-contain"
                      sizes="100vw"
                    />
                  </motion.div>
                </AnimatePresence>

                {filteredImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/95 border border-[#E2E8F0] p-2.5 sm:p-3 text-[#102344] shadow-md hover:bg-white hover:text-[#087F83] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83]"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/95 border border-[#E2E8F0] p-2.5 sm:p-3 text-[#102344] shadow-md hover:bg-white hover:text-[#087F83] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83]"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Caption (only if available) */}
              {activeImage.caption && (
                <div className="px-5 py-3.5 text-sm text-[#475569] border-t border-[#E2E8F0] bg-white">
                  {activeImage.caption}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
