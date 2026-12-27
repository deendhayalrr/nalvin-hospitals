"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SafeImage from "@/components/SafeImage";
import AnimatedSection from "@/components/AnimatedSection";
import { X, ChevronLeft, ChevronRight, Maximize2, Camera, ArrowRight, Filter } from "lucide-react";
import { GalleryImage } from "@/types/gallery";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

interface GalleryClientProps {
  initialImages?: GalleryImage[];
  introDescription?: string;
}

export default function GalleryClient({
  initialImages = [],
  introDescription,
}: GalleryClientProps) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [images, setImages] = useState<GalleryImage[]>(initialImages);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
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

  // Derive categories and counts strictly from actual published CMS records
  const categoryCounts = images.reduce<Record<string, number>>((acc, img) => {
    if (img.category) {
      acc[img.category] = (acc[img.category] || 0) + 1;
    }
    return acc;
  }, {});
  const presentCategories = Object.keys(categoryCounts);
  const categories = presentCategories.length > 0 ? ["All", ...presentCategories] : [];

  const effectiveCategory =
    selectedCategory === "All" || presentCategories.includes(selectedCategory as GalleryImage["category"])
      ? selectedCategory
      : "All";

  const filteredImages =
    effectiveCategory === "All"
      ? images
      : images.filter((img) => img.category === effectiveCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || filteredImages.length === 0
        ? null
        : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  const handlePrev = useCallback(() => {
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

  return (
    <div className="bg-white text-[#101E3A]">
      {/* 1. GALLERY HERO */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="container-editorial py-12 lg:py-16">
          <AnimatedSection immediate delay={0}>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
            >
              <Link href="/" className="hover:text-[#147D85] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#101E3A] font-semibold">Gallery</span>
            </nav>
          </AnimatedSection>

          <div className="max-w-3xl space-y-5">
            <AnimatedSection immediate delay={0.04}>
              <span className="eyebrow">Visual Archive</span>
            </AnimatedSection>
            <AnimatedSection immediate delay={0.08}>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101E3A] leading-[1.1]">
                Our Hospital Gallery
              </h1>
            </AnimatedSection>
            <AnimatedSection immediate delay={0.14}>
              <p className="text-base sm:text-[1.0625rem] text-[#475569] leading-[1.75] max-w-[58ch]">
                {introDescription ||
                  "Explore moments, spaces and glimpses of care at Nalvin Hospital."}
              </p>
            </AnimatedSection>
          </div>

          {/* Dynamic Category Filter Bar (only when published images exist) */}
          {categories.length > 0 && (
            <AnimatedSection immediate delay={0.2}>
              <div className="mt-8 pt-6 border-t border-[#E5E7EB]">
                <div
                  role="group"
                  aria-label="Gallery category filters"
                  className="flex items-center gap-3 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible md:pb-0"
                >
                  <div className="inline-flex items-center gap-2 shrink-0 text-xs font-bold uppercase tracking-[0.1em] text-[#64748B] pr-1">
                    <Filter size={14} className="text-[#147D85]" />
                    <span className="whitespace-nowrap">Filter Category:</span>
                  </div>

                  {categories.map((category) => {
                    const active = effectiveCategory === category;
                    const count =
                      category === "All"
                        ? images.length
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
                        className={`inline-flex items-center gap-2 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 border ${
                          active
                            ? "bg-[#101E3A] text-white border-[#101E3A] shadow-xs"
                            : "bg-[#F5FAFA] text-[#101E3A] border-[#E5E7EB] hover:border-[#147D85] hover:bg-[#EAF5F5]"
                        }`}
                      >
                        <span>{category}</span>
                        <span
                          className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-white text-[#147D85] border border-[#E5E7EB]"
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

      {/* 2. GALLERY GRID */}
      <section className="section bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="container-editorial">
          {filteredImages.length === 0 ? (
            <AnimatedSection>
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-12 text-center max-w-xl mx-auto shadow-xs">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5FAFA] border border-[#E5E7EB] text-[#147D85]">
                  <Camera size={22} />
                </div>
                <h2 className="text-xl font-bold text-[#101E3A]">
                  No Published Photographs Yet
                </h2>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {effectiveCategory === "All"
                    ? "Gallery images will appear here once published through the admin CMS."
                    : `No published photographs in "${effectiveCategory}" yet.`}
                </p>
              </div>
            </AnimatedSection>
          ) : (
            <motion.div
              layout={!prefersReduced}
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((img, index) => (
                  <motion.button
                    key={img.id}
                    type="button"
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReduced ? 0 : Math.min(index * 0.05, 0.3),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => openLightbox(index)}
                    aria-label={`View ${img.title}`}
                    className="editorial-card group overflow-hidden text-left bg-white flex flex-col justify-between hover:shadow-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#147D85]"
                  >
                    <div className="relative w-full aspect-[4/3] bg-[#F5FAFA] overflow-hidden border-b border-[#E5E7EB]">
                      <SafeImage
                        src={img.public_url}
                        alt={img.alt_text || img.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 border border-[#E5E7EB] text-[#101E3A] opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                        <Maximize2 size={14} />
                      </span>
                    </div>
                    <div className="p-5 space-y-1.5">
                      {img.category && (
                        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                          {img.category}
                        </span>
                      )}
                      <h3 className="text-base font-bold text-[#101E3A] group-hover:text-[#147D85] transition-colors">
                        {img.title}
                      </h3>
                      {img.caption && (
                        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                          {img.caption}
                        </p>
                      )}
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="section bg-white">
        <div className="container-editorial">
          <AnimatedSection>
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5FAFA] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-2.5">
                <span className="eyebrow">Visit NALVIN HOSPITAL</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101E3A]">
                  Have a Question About Our Hospital?
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Reach out through our online enquiry form for hospital and consultation details.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0 group">
                <span>Contact Us</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. IMAGE LIGHTBOX */}
      <AnimatePresence>
        {activeImage && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101E3A]/90 p-3 sm:p-6 backdrop-blur-xs"
            onClick={closeLightbox}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl rounded-2xl bg-white overflow-hidden border border-[#E5E7EB] shadow-2xl"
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
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E5E7EB] bg-[#F8FAFC]">
                <div className="min-w-0">
                  {activeImage.category && (
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#147D85]">
                      {activeImage.category}
                    </span>
                  )}
                  <h3 className="text-sm sm:text-base font-bold text-[#101E3A] truncate">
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
                    className="rounded-lg border border-[#E5E7EB] bg-white p-2 text-[#101E3A] hover:border-[#147D85] hover:text-[#147D85] transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Stage */}
              <div className="relative aspect-[16/10] w-full bg-[#101E3A]">
                <SafeImage
                  src={activeImage.public_url}
                  alt={activeImage.alt_text || activeImage.title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
                {filteredImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 border border-[#E5E7EB] p-2.5 sm:p-3 text-[#101E3A] shadow-md hover:bg-white hover:text-[#147D85] transition-colors"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 border border-[#E5E7EB] p-2.5 sm:p-3 text-[#101E3A] shadow-md hover:bg-white hover:text-[#147D85] transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Caption */}
              {activeImage.caption && (
                <div className="px-5 py-3.5 text-sm text-[#475569] border-t border-[#E5E7EB] bg-white">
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
