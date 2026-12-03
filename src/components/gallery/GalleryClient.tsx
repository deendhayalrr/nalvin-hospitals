"use client";

import { useState, useEffect, useCallback } from "react";
import SafeImage from "@/components/SafeImage";
import { X, ChevronLeft, ChevronRight, Maximize2, Camera } from "lucide-react";
import { GalleryCategory, GalleryImage, GALLERY_CATEGORIES } from "@/types/gallery";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

const categories: Array<"All" | GalleryCategory> = ["All", ...GALLERY_CATEGORIES];

export default function GalleryClient({
  initialImages = [],
}: {
  initialImages?: GalleryImage[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | GalleryCategory>("All");
  const [images, setImages] = useState<GalleryImage[]>(initialImages);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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

  const filteredImages =
    selectedCategory === "All"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  const activeImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <div className="bg-white text-[#101E3A]">
      {/* Editorial Header */}
      <section className="bg-[#F7F5EF] border-b border-[#E8E5DC]">
        <div className="container-editorial py-16 lg:py-20">
          <span className="eyebrow">Visual Archive</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#101E3A]">
            Hospital Gallery
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#26354A] max-w-2xl leading-relaxed">
            A curated photographic view of NALVIN HOSPITAL infrastructure, reception spaces, medical equipment, and clinical care environment.
          </p>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-md px-4 py-2 text-xs font-bold transition-colors border ${
                    active
                      ? "bg-[#101E3A] text-white border-[#101E3A]"
                      : "bg-white text-[#26354A] border-[#E8E5DC] hover:border-[#147D85] hover:text-[#101E3A]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Masonry-Style Gallery Grid */}
      <section className="section bg-white">
        <div className="container-editorial">
          {filteredImages.length === 0 ? (
            <div className="rounded-xl border border-[#E8E5DC] bg-[#F7F5EF] p-12 text-center max-w-xl mx-auto">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#DCECE8] text-[#147D85]">
                <Camera size={22} />
              </div>
              <h2 className="text-xl font-bold text-[#101E3A]">
                No Published Photographs Yet
              </h2>
              <p className="mt-2 text-sm text-[#26354A] leading-relaxed">
                {selectedCategory === "All"
                  ? "Hospital photographs published by administrators will appear here."
                  : `No published photographs in "${selectedCategory}" yet.`}
              </p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredImages.map((img, index) => (
                <div
                  key={img.id}
                  onClick={() => openLightbox(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") openLightbox(index);
                  }}
                  className="break-inside-avoid editorial-card overflow-hidden cursor-pointer group"
                >
                  <div className="relative w-full aspect-[4/3] bg-[#F7F5EF] overflow-hidden">
                    <SafeImage
                      src={img.public_url}
                      alt={img.alt_text || img.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-3 right-3 rounded-md bg-white/90 p-2 text-[#101E3A] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={14} />
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147D85]">
                      {img.category}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#101E3A]">{img.title}</h3>
                    {img.caption && (
                      <p className="mt-1.5 text-xs text-[#26354A] leading-relaxed">
                        {img.caption}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101E3A]/90 p-4 backdrop-blur-xs"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl rounded-xl bg-white overflow-hidden border border-[#E8E5DC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E8E5DC] bg-[#F7F5EF]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#147D85]">
                  {activeImage.category}
                </span>
                <h3 className="text-sm font-bold text-[#101E3A]">{activeImage.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="rounded-md p-1.5 text-[#26354A] hover:bg-white"
              >
                <X size={18} />
              </button>
            </div>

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
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-md bg-white/90 p-2 text-[#101E3A] hover:bg-white"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-white/90 p-2 text-[#101E3A] hover:bg-white"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {activeImage.caption && (
              <div className="px-5 py-3.5 text-sm text-[#26354A] border-t border-[#E8E5DC]">
                {activeImage.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
