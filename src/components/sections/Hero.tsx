"use client";

import Image from "next/image";
import Link from "next/link";
import { CONTACT } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Full-screen background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/outdoor-seating.jpg"
          fill
          sizes="100vw"
          className="object-cover"
          priority
          alt=""
        />
      </div>

      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/80 via-espresso/50 to-espresso/30" />

      {/* Animated background elements — matching color theme */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Honey glow orb — top left */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-honey/20 blur-3xl animate-float" />
        {/* Sage glow orb — bottom right */}
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-sage/15 blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        {/* Terracotta glow orb — center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-terracotta/10 blur-3xl animate-pulse-soft" />
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-honey/40 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-sage-light/50 animate-float" style={{ animationDelay: '2.5s' }} />
        <div className="absolute bottom-1/3 left-1/4 w-2.5 h-2.5 rounded-full bg-terracotta-light/30 animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 rounded-full bg-honey-light/40 animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 right-1/5 w-2 h-2 rounded-full bg-sage/30 animate-float" style={{ animationDelay: '3.5s' }} />
      </div>

      {/* Content */}
      <div className="container relative z-10 w-full pt-24 pb-20 md:pt-28 md:pb-28">
        <div className="max-w-3xl mx-auto text-center">

          {/* Main heading */}
          <h1 id="hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight text-white mb-6 reveal-up delay-1 animate-fade-in-up">
            Good coffee, homemade cakes &amp; all-day breakfast.
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl font-sans text-white/80 max-w-2xl mx-auto mb-8 reveal-up delay-2 animate-fade-in-up">
            Find your café favourites, from breakfast and paninis to coffee and homemade treats.
          </p>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-3 mb-10 reveal-up delay-3 animate-fade-in-up">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <span className="w-3 h-3 rounded-full bg-terracotta" />
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center reveal-up delay-4 animate-fade-in-up">
            <Link
              href="#visit"
              className="btn btn-primary text-base md:text-lg px-8 py-4 group"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Find us
            </Link>
            <Link
              href={CONTACT.phoneHref}
              className="btn text-base md:text-lg px-8 py-4 group bg-white/15 backdrop-blur-md border-white/25 text-white hover:bg-white/25 hover:border-white/40"
              aria-label={CONTACT.phoneLabel}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-1" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call the café
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 reveal-up delay-5 animate-fade-in-up">
            <div className="flex flex-col items-center gap-2 text-white/50 text-sm font-sans">
              <span className="uppercase tracking-wider">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-float" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}