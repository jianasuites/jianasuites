"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { galleryPhotos } from "@/lib/gallery";
import { pages } from "@/lib/pages";

const galleryImages = galleryPhotos.filter((photo) => photo.slider);

export function GallerySlider() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimerRef = useRef<NodeJS.Timeout | null>(null);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const handleScroll = () => {
      const scrollPos = el.scrollLeft;
      const firstChild = el.firstElementChild as HTMLElement | null;
      const itemWidth = firstChild ? firstChild.offsetWidth + 24 : 350;
      const idx = Math.round(scrollPos / itemWidth);
      setActiveIndex(Math.max(0, Math.min(galleryImages.length - 1, idx)));
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToItem = (idx: number) => {
    if (sliderRef.current) {
      const firstChild = sliderRef.current.firstElementChild as HTMLElement | null;
      const itemWidth = firstChild ? firstChild.offsetWidth + 24 : 350;
      sliderRef.current.scrollTo({ left: idx * itemWidth, behavior: "smooth" });
      setActiveIndex(idx);
    }
  };

  const handleManualAction = (action: () => void) => {
    action();
    // Temporarily pause to reset auto-play cadence after a manual click
    setIsPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 2200);
  };

  const scrollLeft = () => {
    const prev = (activeIndexRef.current - 1 + galleryImages.length) % galleryImages.length;
    handleManualAction(() => scrollToItem(prev));
  };

  const scrollRight = () => {
    const next = (activeIndexRef.current + 1) % galleryImages.length;
    handleManualAction(() => scrollToItem(next));
  };

  const handleDotClick = (idx: number) => {
    handleManualAction(() => scrollToItem(idx));
  };

  // Continuous auto-play advancing every 2.2s for faster, continuous-feeling cycling
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const nextIndex = (activeIndexRef.current + 1) % galleryImages.length;
      scrollToItem(nextIndex);
    }, 2200);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Clean up pause timer on unmount
  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, []);

  return (
    <section className="bg-hotel-cream py-20 md:py-28 border-t border-charcoal/10" id="gallery">
      <div className="section-shell">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-sage text-[0.7rem] md:text-[0.75rem] font-semibold tracking-[0.2em] uppercase leading-none">
              Gallery
            </p>
            <h2 className="mt-4 font-display text-[2rem] md:text-[3rem] font-normal leading-[1.15] text-sage">
              Photos of Jiana Suites and Arekere Lake
            </h2>
            <p className="mt-4 font-body text-[1rem] md:text-[1.125rem] font-normal leading-[1.65] text-charcoal max-w-xl">
              The building, the rooms and the lake across the road.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollLeft}
              aria-label="Scroll left in gallery"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 bg-white text-sage transition hover:bg-sage hover:text-white shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={scrollRight}
              aria-label="Scroll right in gallery"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 bg-white text-sage transition hover:bg-sage hover:text-white shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal Slider */}
        <div
          ref={sliderRef}
          onMouseEnter={() => {
            if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
            setIsPaused(true);
          }}
          onMouseLeave={() => {
            if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
            setIsPaused(false);
          }}
          onTouchStart={() => {
            if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
            setIsPaused(true);
          }}
          onTouchEnd={() => {
            if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
            pauseTimerRef.current = setTimeout(() => setIsPaused(false), 2500);
          }}
          className="mt-12 flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {galleryImages.map((item, idx) => (
            <article
              key={idx}
              className="snap-start shrink-0 w-[85vw] sm:w-[380px] md:w-[440px] bg-white border border-charcoal/15 rounded-sm overflow-hidden shadow-sm flex flex-col justify-between transition hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-charcoal/5">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 768px) 490px, (min-width: 640px) 423px, 95vw"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-[1.35rem] md:text-[1.5rem] font-normal leading-[1.25] text-sage">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-[0.95rem] leading-[1.55] text-charcoal/90">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Position Indicators */}
        <div className="mt-6 flex justify-center items-center gap-2" aria-label="Gallery slide indicators">
          {galleryImages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleDotClick(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="h-11 min-h-[44px] min-w-[28px] px-1 flex items-center justify-center cursor-pointer focus:outline-none"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex
                    ? "w-8 bg-sage"
                    : "w-2 bg-charcoal/25 hover:bg-charcoal/45"
                  }`}
              />
            </button>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link href={pages.gallery.href} className="font-nav text-[0.85rem] font-semibold text-sage underline underline-offset-4 inline-flex min-h-[44px] items-center">
            See all photos
          </Link>
        </div>
      </div>
    </section>
  );
}
