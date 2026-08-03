"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
    );
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    closeButtonRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showPrev();
      if (e.key === "ArrowLeft") showNext();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const mainImage = GALLERY_IMAGES[0];
  const restImages = GALLERY_IMAGES.slice(1);

  return (
    <section id="gallery" className="border-t border-gold/10 bg-surface px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <SectionHeading eyebrow="גלריה" title="הצצה לווילה" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="relative col-span-1 aspect-[4/3] overflow-hidden rounded-2xl md:col-span-2 md:aspect-auto md:row-span-2"
            aria-label={`הצגת תמונה מוגדלת: ${mainImage.alt}`}
          >
            <Image
              src={mainImage.src}
              alt={mainImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              loading="lazy"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </button>

          {restImages.map((image, i) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(i + 1)}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl"
              aria-label={`הצגת תמונה מוגדלת: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                loading="lazy"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="תצוגת תמונה מוגדלת"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            aria-label="סגירת תצוגה מוגדלת"
            className="absolute top-6 left-6 text-3xl text-cream hover:text-gold"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="תמונה קודמת"
            className="absolute right-4 text-4xl text-cream hover:text-gold md:right-10"
          >
            ‹
          </button>

          <div className="relative aspect-[4/3] w-full max-w-4xl">
            <Image
              src={GALLERY_IMAGES[activeIndex].src}
              alt={GALLERY_IMAGES[activeIndex].alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="תמונה הבאה"
            className="absolute left-4 text-4xl text-cream hover:text-gold md:left-10"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
