"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { NAV_LINKS, CONTACT } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-250 ${
          scrolled
            ? "border-b border-espresso/10 bg-cream/95 backdrop-blur-md supports-[backdrop-blur]:bg-cream/90 shadow-soft"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 py-3 md:py-4">
            {/* Wordmark — text only until an approved logo asset is provided */}
            <Link
              href="#"
              className={`flex items-center gap-2 font-serif text-2xl md:text-3xl font-bold tracking-tight no-underline transition-all duration-150 hover:scale-[1.02] focus-ring rounded-lg px-1 ${scrolled ? "text-espresso" : "text-white"}`}
              aria-label="Café Dales home"
            >
              <span className="inline-block transition-transform group-hover:rotate-3 duration-300" aria-hidden="true">☕</span>
              Café Dales
            </Link>

            <div className="flex w-full flex-col md:flex-row md:items-center justify-end gap-3 md:gap-4">
              <nav
                className={`hidden md:flex gap-6 md:gap-8 font-sans text-sm font-medium transition-all duration-250 ${open ? "opacity-0 pointer-events-none" : ""}`}
                aria-label="Main navigation"
              >
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative no-underline transition-colors duration-150 focus-ring px-2 py-2 after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-terracotta after:transition-all after:duration-250 hover:after:w-full focus:after:w-full ${scrolled ? "text-espresso/85 hover:text-terracotta" : "text-white/90 hover:text-white"}`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <Link
                href={CONTACT.phoneHref}
                className="btn btn-primary text-sm md:text-base hidden sm:inline-flex group"
                aria-label={CONTACT.phoneLabel}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-0.5" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call {CONTACT.phone}</span>
              </Link>

              <button
                className={`md:hidden flex items-center justify-center p-2 rounded-xl focus-ring transition-colors ${scrolled ? "text-espresso hover:bg-espresso/10" : "text-white hover:bg-white/10"}`}
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`transition-transform duration-300 ease-out ${open ? "rotate-90" : ""}`}
                >
                  {open ? (
                    <>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </>
                  ) : (
                    <path d="M3 6h18M3 12h18M3 18h18" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile menu panel */}
          {open && (
            <div
              id="mobile-menu"
              className="md:hidden flex flex-col gap-1 pb-4 pt-2 border-t border-espresso/10 animate-fade-in-up"
              role="menu"
            >
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="menu-link block px-4 py-3.5 text-espresso hover:bg-espresso/5 rounded-xl no-underline font-sans font-medium transition-all duration-150 group"
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-espresso/5 flex items-center justify-center transition-all duration-150 group-hover:bg-terracotta group-hover:text-white" aria-hidden="true">
                      {link.label === "Menu" && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="4" y1="12" x2="20" y2="12" />
                          <line x1="4" y1="6" x2="20" y2="6" />
                          <line x1="4" y1="18" x2="20" y2="18" />
                        </svg>
                      )}
                      {link.label === "About" && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 16v-4" />
                          <path d="M12 8h.01" />
                        </svg>
                      )}
                      {link.label === "Find Us" && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      )}
                    </span>
                    {link.label}
                  </span>
                </Link>
              ))}
              <div className="pt-2 border-t border-espresso/10">
                <Link
                  href={CONTACT.phoneHref}
                  className="block px-4 py-3.5 bg-honey text-espresso text-center font-semibold rounded-xl no-underline transition-all duration-150 hover:bg-honey-light hover:shadow-medium hover:shadow-glow-honey"
                  onClick={() => setOpen(false)}
                  aria-label={CONTACT.phoneLabel}
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    Call {CONTACT.phone}
                  </span>
                </Link>
              </div>
            </div>
          )}

          {/* Mobile CTA button - visible on small screens when menu closed */}
          <div className="md:hidden mt-3 pt-3 border-t border-espresso/10">
            <Link
              href={CONTACT.phoneHref}
              className="block w-full px-4 py-3 bg-honey text-espresso text-center font-semibold rounded-xl no-underline transition-all duration-150 hover:bg-honey-light hover:shadow-medium hover:shadow-glow-honey focus-ring"
              aria-label={CONTACT.phoneLabel}
            >
              <span className="flex items-center justify-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call {CONTACT.phone}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile menu backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-espresso/30 backdrop-blur-sm md:hidden animate-fade-in"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}