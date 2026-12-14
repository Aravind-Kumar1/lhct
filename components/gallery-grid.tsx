"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/lib/trust-data";

type CategoryFilter = "all" | GalleryPhoto["category"];

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All Photos" },
  { value: "orphanage", label: "Orphanage & Children" },
  { value: "food-drive", label: "Food & Relief Drives" },
  { value: "community-aid", label: "Medical & Family Aid" },
  { value: "fellowship", label: "Events & Fellowship" },
];

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visiblePhotos =
    selectedCategory === "all"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const handleLightboxTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleLightboxTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartX.current;
    const end = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    if (start === null || end === null) return;
    const delta = start - end;
    if (Math.abs(delta) > 40) {
      if (delta > 0) showNext();
      else showPrev();
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.value;
          const count =
            cat.value === "all"
              ? GALLERY_PHOTOS.length
              : GALLERY_PHOTOS.filter((p) => p.category === cat.value).length;

          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.value);
                setLightboxIndex(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-emerald-brand text-white shadow-sm"
                  : "border border-border-pure bg-white text-slate-700 hover:bg-sage-mist hover:text-emerald-deep"
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-sage-mist text-emerald-brand"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Photo Grid (2-col on mobile, 3-col on desktop) */}
      <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3">
        {visiblePhotos.map((photo, index) => (
          <Reveal key={photo.id} delayMs={(index % 6) * 45} className="h-full">
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border-pure bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-brand/30 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-brand sm:rounded-3xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-sage-mist">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="photo-grade object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-2.5 top-2.5 hidden h-8 w-8 items-center justify-center rounded-full bg-white/95 text-emerald-deep opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100 sm:inline-flex sm:right-3.5 sm:top-3.5 sm:h-9 sm:w-9">
                  <Expand className="h-4 w-4" />
                </span>
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-brand shadow-2xs backdrop-blur-sm sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[10px]">
                  {photo.categoryLabel}
                </span>
              </div>
              <div className="p-3 sm:p-4">
                <p className="line-clamp-2 text-xs font-medium leading-snug text-emerald-deep sm:text-sm">
                  {photo.caption}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-deep/95 p-4 backdrop-blur-sm animate-hero-in"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-white p-3 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <span className="rounded-full bg-sage-mist px-3.5 py-1 text-xs font-bold text-emerald-brand">
                {activePhoto.categoryLabel} • {lightboxIndex + 1} /{" "}
                {visiblePhotos.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sage-mist text-emerald-deep transition hover:bg-sage-tint"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sage-mist sm:aspect-[16/10] touch-pan-y"
              onTouchStart={handleLightboxTouchStart}
              onTouchEnd={handleLightboxTouchEnd}
            >
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="photo-grade object-contain"
                priority
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-emerald-deep shadow-md transition hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-emerald-deep shadow-md transition hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 px-2 text-center text-sm font-medium text-emerald-deep">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
