"use client";

import Image from "next/image";
import Link from "next/link";
import { CONTACT, MAPS_QUERY, OPENING_HOURS_NOTICE } from "@/lib/data";

export default function Visit() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`;

  return (
    <section id="visit" className="section relative overflow-hidden" aria-labelledby="visit-heading">
      {/* Background accents */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-honey/8 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-sage/8 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="section-header">
          <p className="section-header-eyecatch">Visit us</p>
          <h2 id="visit-heading" className="section-heading">
            Find Café Dales
          </h2>
          <p className="section-lede">
            5 Leicester Road, Narborough, Leicester LE19 2HL, United Kingdom.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left column — Info cards stacked vertically */}
          <div className="space-y-5 reveal-up animate-fade-in-up">
            {/* Address card */}
            <div className="card p-6 md:p-7 flex items-start gap-5 group hover:border-honey/30 transition-all duration-normal">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sage/20 text-sage group-hover:bg-sage/30 group-hover:scale-110 transition-all duration-normal flex-shrink-0" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="flex-grow">
                <p className="text-[11px] font-sans font-semibold text-espresso/50 uppercase tracking-wider mb-2">Address</p>
                <address className="font-sans text-base text-espresso/85 leading-relaxed not-italic">
                  {CONTACT.addressLines.map((line, i) => (
                    <span key={line} className="block">
                      {line}
                      {i < CONTACT.addressLines.length - 1 && <br />}
                    </span>
                  ))}
                </address>
              </div>
            </div>

            {/* Phone card */}
            <div className="card p-6 md:p-7 flex items-start gap-5 group hover:border-honey/30 transition-all duration-normal">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-honey/20 text-honey-dark group-hover:bg-honey/30 group-hover:scale-110 transition-all duration-normal flex-shrink-0" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div className="flex-grow">
                <p className="text-[11px] font-sans font-semibold text-espresso/50 uppercase tracking-wider mb-2">Call us</p>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 text-xl md:text-2xl font-serif font-bold text-terracotta hover:text-espresso transition-colors focus-ring rounded"
                  aria-label={CONTACT.phoneLabel}
                >
                  {CONTACT.phone}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <p className="mt-1 text-[13px] text-espresso/55 font-sans">Call to confirm today&rsquo;s menu & opening hours</p>
              </div>
            </div>

            {/* Opening hours card */}
            <div className="card p-6 md:p-7 flex items-start gap-5 group hover:border-terracotta/30 transition-all duration-normal">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-terracotta/20 text-terracotta group-hover:bg-terracotta/30 group-hover:scale-110 transition-all duration-normal flex-shrink-0" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <div className="flex-grow">
                <p className="text-[11px] font-sans font-semibold text-espresso/50 uppercase tracking-wider mb-2">Opening hours</p>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-terracotta/30 bg-terracotta/10 text-terracotta/80 text-[12px] font-sans font-medium mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse-soft" aria-hidden="true" />
                  Confirm current hours
                </span>
                <p className="text-[13px] text-espresso/60 font-sans">{OPENING_HOURS_NOTICE}</p>
              </div>
            </div>

            {/* Get directions button */}
            <div className="pt-2 reveal-up delay-2 animate-fade-in-up">
              <Link
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary text-base px-8 py-4 w-full sm:w-auto"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Get directions
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right column — Image */}
          <div className="reveal-up delay-1 animate-fade-in-up">
            <div className="relative">
              {/* Main image */}
              <div className="card overflow-hidden aspect-[4/3] relative group">
                <Image
                  src="/images/exterior.jpg"
                  alt="Café Dales exterior on Leicester Road, Narborough"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-slow ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/10 to-transparent" />
                {/* Image caption overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 mb-3">
                    <span className="w-2 h-2 rounded-full bg-sage-light animate-pulse-soft" aria-hidden="true" />
                    <span className="font-sans text-sm font-medium text-white">Find us on Leicester Road</span>
                  </div>
                  <p className="font-serif text-xl md:text-2xl font-bold text-white">
                    Your neighbourhood café in Narborough
                  </p>
                </div>
              </div>

              {/* Floating call card */}
              <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 animate-float" style={{ animationDelay: '1.5s' }}>
                <Link
                  href={CONTACT.phoneHref}
                  className="card p-4 md:p-5 flex items-center gap-3 shadow-strong hover:border-honey/40 transition-colors group"
                  aria-label={CONTACT.phoneLabel}
                >
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-honey/20 text-honey-dark group-hover:bg-honey/30 transition-colors" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-sans font-semibold text-espresso/50 uppercase tracking-wider">Call now</p>
                    <p className="font-serif text-lg font-bold text-espresso group-hover:text-terracotta transition-colors">{CONTACT.phone}</p>
                  </div>
                </Link>
              </div>

              {/* Decorative accent behind image */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-honey/20 blur-2xl -z-10" aria-hidden="true" />
              <div className="absolute -bottom-4 -right-8 w-32 h-32 rounded-full bg-sage/15 blur-3xl -z-10" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}