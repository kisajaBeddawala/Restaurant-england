"use client";

import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, CONTACT, SITE, MAPS_QUERY } from "@/lib/data";

export default function Footer() {
  const currentYear = 2026;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`;

  return (
    <footer className="relative overflow-hidden bg-espresso text-cream" aria-labelledby="footer-heading">
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/interior.jpg"
          fill
          sizes="100vw"
          className="object-cover opacity-10"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/90 to-espresso/80" />
      </div>

      {/* Decorative glow orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-honey/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-56 h-56 rounded-full bg-terracotta/10 blur-3xl" />
      </div>

      <div className="container py-12 md:py-16">
        <h2 id="footer-heading" className="sr-only">Footer</h2>

        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand + description */}
          <div className="md:col-span-5 reveal-up animate-fade-in-up">
            <Link
              href="#"
              className="inline-flex items-center gap-2 font-serif text-2xl font-bold text-cream tracking-tight no-underline hover:text-honey transition-colors mb-4"
              aria-label="Café Dales home"
            >
              <span className="text-3xl" aria-hidden="true">☕</span>
              Café Dales
            </Link>
            <p className="font-sans text-sm text-cream/60 leading-relaxed max-w-sm mb-5">
              Independent café on Leicester Road in Narborough. Good coffee, homemade cakes and all-day breakfast served with care.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-honey text-espresso font-semibold text-sm no-underline hover:bg-honey-light transition-colors focus-ring"
                aria-label={CONTACT.phoneLabel}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {CONTACT.phone}
              </a>
              <Link
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-cream/20 text-cream/80 font-medium text-sm no-underline hover:bg-cream/10 hover:border-cream/40 transition-colors focus-ring"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Directions
              </Link>
            </div>
          </div>

          {/* Quick links */}
          <nav className="md:col-span-3 md:col-start-7 reveal-up delay-1 animate-fade-in-up" aria-label="Footer navigation">
            <h3 className="font-sans text-xs font-semibold text-honey uppercase tracking-wider mb-4">Explore</h3>
            <ul className="list-none space-y-2.5 font-sans text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-cream/70 no-underline hover:text-honey transition-colors focus-ring rounded group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-terracotta group-hover:bg-honey transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit info */}
          <div className="md:col-span-3 reveal-up delay-2 animate-fade-in-up">
            <h3 className="font-sans text-xs font-semibold text-honey uppercase tracking-wider mb-4">Visit us</h3>
            <address className="font-sans text-sm text-cream/70 not-italic leading-relaxed mb-4">
              {CONTACT.addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-terracotta/20 border border-terracotta/30 text-terracotta-light text-[11px] font-sans font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse-soft" aria-hidden="true" />
              Call to confirm hours
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-2 reveal-up delay-3 animate-fade-in-up">
          <p className="text-[12px] text-center md:text-left text-cream/40 font-sans">
            &copy; {currentYear} {SITE.title.split(" — ")[0]}. All rights reserved.
          </p>
          <p className="text-[12px] text-center md:text-right text-cream/40 font-sans">
            Made with care in Narborough
          </p>
        </div>
      </div>
    </footer>
  );
}