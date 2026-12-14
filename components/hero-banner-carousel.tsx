"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const BANNER_SLIDES = [
  {
    id: "children-home",
    image: "/images/hero/hero-1.jpeg",
    tag: "LHCT Children's Home",
    title: "Nurturing Young Lives with Care & Dignity",
    href: "/activities/lhct-orphanage-home-care",
    imageClass: "object-[center_35%]",
  },
  {
    id: "orphanage-opening",
    image: "/images/hero/hero-3.jpeg",
    tag: "Milestone • 09 Mar 2025",
    title: "Orphanage Grand Opening in Film Nagar",
    href: "/about",
    // Trim the baked-in top text strip cleanly so only our crisp overlay badge & title appear
    imageClass: "object-bottom scale-[1.12] origin-bottom",
  },
  {
    id: "medical-aid",
    image: "/images/hero/hero-2.jpeg",
    tag: "Family & Medical Aid",
    title: "Standing Beside Families in Crisis",
    href: "/activities/medical-and-widow-relief-assistance",
    imageClass: "object-top",
  },
  {
    id: "food-drive",
    image: "/images/gallery/gallery-05.jpeg",
    tag: "Community Food Drive",
    title: "Daily Essentials & Meal Support",
    href: "/activities/community-food-support-drive",
    imageClass: "object-[center_30%]",
  },
];

export function HeroBannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-border-pure bg-sage-mist shadow-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Loving Hands Charitable Trust highlight banners"
    >
      {/* Horizontal Sliding Track */}
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {BANNER_SLIDES.map((slide, idx) => (
          <Link
            key={slide.id}
            href={slide.href}
            className="group relative block h-[320px] w-full shrink-0 overflow-hidden sm:h-[390px] lg:h-[420px]"
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`photo-grade object-cover transition-transform duration-700 group-hover:scale-[1.04] ${slide.imageClass}`}
            />
            {/* Clean bottom scrim for crisp white title contrast */}
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-emerald-deep/90 via-emerald-deep/45 to-transparent" />

            <div className="absolute inset-x-5 bottom-14 sm:inset-x-6 sm:bottom-16">
              <span className="inline-block rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-brand shadow-2xs">
                {slide.tag}
              </span>
              <h2 className="mt-2 font-serif-display text-lg font-bold text-white drop-shadow-sm sm:text-2xl">
                {slide.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Bar: Slide Dots Left + Sleek Prev/Counter/Next Controls Right */}
      <div className="absolute inset-x-5 bottom-4 z-20 flex items-center justify-between sm:inset-x-6">
        <div className="flex items-center gap-2">
          {BANNER_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show banner ${idx + 1}`}
              aria-current={idx === activeIndex}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-7 bg-white"
                  : "w-2 bg-white/45 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-emerald-deep/75 p-1 text-white backdrop-blur-md">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous banner"
            className="rounded-full p-1.5 transition hover:bg-white/20"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="px-1.5 text-[11px] font-semibold tabular-nums">
            {activeIndex + 1} / {BANNER_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next banner"
            className="rounded-full p-1.5 transition hover:bg-white/20"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
