"use client";

import Image from "next/image";
import { CONTACT } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section relative bg-white" aria-labelledby="about-heading">
      {/* Background accents */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-sage/8 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-honey/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-terracotta/3 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left column - Text content */}
          <div className="lg:col-span-7 reveal-up animate-fade-in-up">
            <div className="section-header">
              <p className="section-header-eyecatch">About Café Dales</p>
              <h2 id="about-heading" className="section-heading">
                An independent café in Narborough
              </h2>
            </div>

            <div className="space-y-5 md:space-y-6">
              <p className="font-sans text-base md:text-lg text-espresso/80 leading-relaxed max-w-xl">
                Café Dales is an independent café on Leicester Road in Narborough,
                Leicester. We&rsquo;re a friendly local spot for coffee and tea,
                homemade cakes and buns, all-day breakfast, and hot and cold
                sandwiches, paninis and toasties.
              </p>

              <p className="font-sans text-base text-espresso/75 leading-relaxed max-w-xl border-l-4 border-honey pl-4 md:pl-6 italic">
                &ldquo;Everything is made fresh daily. We believe good food
                doesn&rsquo;t need to be complicated — just honest ingredients
                and a little care.&rdquo;
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 btn btn-primary text-sm md:text-base"
                  aria-label={CONTACT.phoneLabel}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Call to ask about today&rsquo;s offers
                </a>
                <a
                  href="#visit"
                  className="inline-flex items-center justify-center gap-2 btn btn-soft text-sm md:text-base"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Find us
                </a>
              </div>
            </div>

            {/* Features grid */}
            <div className="mt-10 md:mt-14 grid grid-cols-2 gap-4 reveal-up delay-2 animate-fade-in-up">
              {[
                { icon: "☕", label: "Specialty Coffee", desc: "Locally roasted beans" },
                { icon: "🍰", label: "Homemade Cakes", desc: "Fresh daily" },
                { icon: "🍳", label: "All-Day Breakfast", desc: "Served until close" },
                { icon: "🥪", label: "Paninis & Toasties", desc: "Hot & cold options" },
              ].map((feature, i) => (
                <div
                  key={feature.label}
                  className="p-4 md:p-5 rounded-xl bg-cream/50 border border-espresso/10 hover:border-honey/30 transition-all duration-normal group"
                >
                  <div className="text-2xl md:text-3xl mb-2 animate-float" style={{ animationDelay: `${i * 0.5}s` }} aria-hidden="true">
                    {feature.icon}
                  </div>
                  <h4 className="font-serif text-base md:text-lg font-bold text-espresso mb-1">
                    {feature.label}
                  </h4>
                  <p className="font-sans text-sm text-espresso/65">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Image/Visual */}
          <div className="lg:col-span-5 reveal-up delay-1 animate-fade-in-up">
            <div className="relative">
              {/* Main image card */}
              <div className="card overflow-hidden aspect-[4/5] relative">
                <Image
                  src="/images/interior.jpg"
                  alt="Café Dales interior — warm lighting, wooden tables, and cozy seating"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                    <span className="w-2 h-2 rounded-full bg-sage-light animate-pulse-soft" aria-hidden="true" />
                    <span className="font-sans text-sm font-medium text-white">Open Daily</span>
                  </div>
                </div>

              </div>

              {/* Floating stats cards */}
              <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 flex flex-col gap-3" aria-hidden="true">
                <div className="card p-4 md:p-5 min-w-[180px] shadow-strong animate-float" style={{ animationDelay: '1s' }}>
                  <p className="font-serif text-3xl md:text-4xl font-bold text-terracotta">5+</p>
                  <p className="font-sans text-xs text-espresso/70 uppercase tracking-wider">Years Serving</p>
                </div>
                <div className="card p-4 md:p-5 min-w-[180px] shadow-strong animate-float" style={{ animationDelay: '2s' }}>
                  <p className="font-serif text-3xl md:text-4xl font-bold text-sage">100%</p>
                  <p className="font-sans text-xs text-espresso/70 uppercase tracking-wider">Homemade Daily</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-12 md:mt-16 text-center text-[13px] text-espresso/50 reveal-up delay-3 animate-fade-in-up">
          &ldquo;Homemade&rdquo; and other descriptions are used as the café
          presents them publicly; exact dishes and prices should be confirmed
          directly with Café Dales.
        </p>
      </div>
    </section>
  );
}