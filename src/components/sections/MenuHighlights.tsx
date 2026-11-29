"use client";

import Image from "next/image";
import Link from "next/link";
import { MENU_CARDS, CONTACT } from "@/lib/data";

/*
 * Menu card descriptions use ONLY public information listed in ReadMe.md.
 * No dish names, prices, dietary claims, or availability claims are made —
 * these must be confirmed with the café before publication.
 */

export default function MenuHighlights() {
  return (
    <section id="menu" className="section relative" aria-labelledby="menu-heading">
      {/* Background accent */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-honey/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-sage/10 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="section-header">
          <p className="section-header-eyecatch">Menu highlights</p>
          <h2 id="menu-heading" className="section-heading">
            Today&rsquo;s favourites
          </h2>
          <p className="section-lede">
            Coffee, all-day breakfast, sandwiches, paninis, toasties and
            homemade cakes &mdash; call the café to confirm today&rsquo;s
            options.
          </p>
        </div>

        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 list-none"
          role="list"
        >
          {MENU_CARDS.map((card, index) => (
            <li
              key={card.id}
              className="card flex flex-col group bg-gradient-card"
            >
              <div className="relative aspect-[4/3] image-placeholder overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-espresso/5 to-espresso/10 opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-slow ease-out"
                  loading={index < 4 ? "eager" : "lazy"}
                />
                {/* Category badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-sans font-semibold text-espresso uppercase tracking-wider shadow-soft">
                    {card.title}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal flex items-end p-4">
                  <div className="w-full text-white text-sm font-sans leading-relaxed">
                    Tap to explore
                  </div>
                </div>
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow">
                <h3 className="font-serif text-xl md:text-2xl font-bold text-espresso mb-2 group-hover:text-terracotta transition-colors duration-normal">
                  {card.title}
                </h3>
                <p className="font-sans text-sm md:text-base text-espresso/75 leading-relaxed flex-grow">
                  {card.description}
                </p>
                <div className="mt-4 pt-4 border-t border-espresso/10">
                  <span className="inline-flex items-center gap-1.5 text-sm font-sans font-medium text-sage hover:text-terracotta transition-colors duration-fast group-hover:translate-x-1">
                    View details
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 md:mt-14 text-center reveal-up animate-fade-in-up">
          <Link
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-2 btn btn-outline text-base md:text-lg px-8 py-4"
            aria-label="Call Café Dales for today&rsquo;s menu options"
          >
            Call for today&rsquo;s options
            <span aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}