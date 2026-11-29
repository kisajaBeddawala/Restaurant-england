"use client";

import Image from "next/image";
import { useState } from "react";

/*
 * Photo gallery — every image below is a neutral placeholder. Replace each
 * src with an owner-approved photo before publication. Expected filenames
 * (place in public/images/):
 *   exterior-cafe-dales.jpg
 *   interior-cafe-dales.jpg
 *   cake-cafe-dales.jpg
 *   hot-drink-cafe-dales.jpg
 *   outdoor-seating-cafe-dales.jpg (only if outdoor seating is currently open)
 */

const photos = [
  {
    src: "/images/exterior.jpg",
    alt: "Exterior of Cafe Dales on Leicester Road, Narborough",
    caption: "Our café on Leicester Road",
    note: "Find us on the high street in Narborough.",
    category: "Exterior",
  },
  {
    src: "/images/interior.jpg",
    alt: "Warm interior of Cafe Dales with wooden furniture and soft lighting",
    caption: "Café interior — warm and welcoming",
    note: "Cosy seating and a relaxed atmosphere.",
    category: "Interior",
  },
  {
    src: "/images/cake.jpg",
    alt: "Selection of homemade cakes and pastries at Cafe Dales",
    caption: "Cakes & bakes — made fresh daily",
    note: "A selection of our homemade cakes and buns.",
    category: "Food",
  },
  {
    src: "/images/coffee.jpg",
    alt: "Freshly made coffee with latte art served at Cafe Dales",
    caption: "Coffee & tea — freshly brewed",
    note: "Coffee, tea and other hot drinks.",
    category: "Drinks",
  },
  {
    src: "/images/outdoor-seating.jpg",
    alt: "Outdoor seating area at Cafe Dales",
    caption: "Outdoor seating — enjoy the fresh air",
    note: "Outdoor seating available (weather permitting).",
    category: "Seating",
  },
] as const;

const categoryColors: Record<string, string> = {
  Exterior: "bg-sage/20 text-sage",
  Interior: "bg-honey/20 text-honey-dark",
  Food: "bg-terracotta/20 text-terracotta",
  Drinks: "bg-sage/20 text-sage-dark",
  Seating: "bg-honey/20 text-honey-dark",
};

export default function PhotoGallery() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="photos" className="section relative" aria-labelledby="photos-heading">
      {/* Background accents */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-terracotta/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-honey/5 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="section-header">
          <p className="section-header-eyecatch">Café atmosphere</p>
          <h2 id="photos-heading" className="section-heading">
            See Cafe Dales
          </h2>
          <p className="section-lede">
            Photos of Cafe Dales — our café in Narborough, Leicester.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          role="list"
        >
          {photos.map((photo, i) => (
            <figure
              key={i}
              className="card flex flex-col overflow-hidden group relative"
              onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
              role="listitem"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setExpandedIndex(expandedIndex === i ? null : i);
                }
              }}
            >
              <div className="relative aspect-square image-placeholder overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-espresso/5 to-espresso/10 opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-slow ease-out"
                  loading={i < 3 ? "eager" : "lazy"}
                />
                {/* Category badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans font-semibold uppercase tracking-wider shadow-soft ${categoryColors[photo.category]}`}>
                    {photo.category}
                  </span>
                </div>

                {/* Expand overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent flex items-center justify-center transition-all duration-250 ${
                  expandedIndex === i ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}>
                  <div className={`text-center px-6 transform transition-transform duration-250 ${
                    expandedIndex === i ? "scale-100" : "scale-95"
                  }`}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 text-white/90" aria-hidden="true">
                      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                    </svg>
                    <p className="font-sans text-sm font-medium text-white">Click to expand</p>
                    <p className="text-[12px] text-white/70 mt-1">{photo.caption}</p>
                  </div>
                </div>
              </div>
              <figcaption className="p-4 md:p-5 flex flex-col flex-grow">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="font-sans text-sm font-semibold text-espresso flex-grow">
                    {photo.caption}
                  </p>
                  {expandedIndex === i && (
                    <button
                      onClick={(e) => { e.stopPropagation(); setExpandedIndex(null); }}
                      className="p-1.5 rounded-lg text-espresso/50 hover:text-terracotta hover:bg-espresso/10 transition-colors focus-ring"
                      aria-label="Close expanded view"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  )}
                </div>
                <p className="text-[13px] text-espresso/60 leading-relaxed flex-grow">
                  {photo.note}
                </p>
                {/* Expand hint when not expanded */}
                {!expandedIndex && (
                  <div className="mt-3 pt-3 border-t border-espresso/10 flex items-center gap-2 text-[12px] text-espresso/40 font-sans opacity-0 group-hover:opacity-100 transition-opacity duration-normal">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                    </svg>
                    <span>Click to view details</span>
                  </div>
                )}
              </figcaption>
            </figure>
          ))}
        </div>


      </div>
    </section>
  );
}