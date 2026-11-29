"use client";

import { CONTACT } from "@/lib/data";

/*
 * Specials & group enquiries section.
 *
 * HIDDEN BY DEFAULT. Do not remove the `hidden` attribute until the cafÃ© has
 * confirmed which of the following it currently offers:
 *   - afternoon tea (publicly mentioned; unconfirmed)
 *   - iced matcha (publicly mentioned; unconfirmed)
 *   - catering / group bookings (unconfirmed)
 *
 * Do not imply that afternoon tea, catering, online ordering, or table
 * bookings are currently available. Encourage calling the cafÃ© to ask.
 */

export default function Specials() {
  return (
    <section
      id="specials"
      className="section"
      aria-labelledby="specials-heading"
      hidden
    >
      <div className="container">
        <div className="section-header">
          <p className="section-header-eyecatch">
            Specials &mdash; pending owner approval
          </p>
          <h2 id="specials-heading" className="section-heading">
            Ask about today&rsquo;s specials
          </h2>
          <p className="section-lede">
            Iced matcha, afternoon tea, catering and group enquiries have been
            mentioned publicly but are not confirmed. Please call the cafÃ©
            before assuming any of these are available.
          </p>
        </div>

        <div className="bg-terracotta/10 border border-terracotta/20 rounded-xl p-6 md:p-8">
          <p className="font-sans text-sm text-espresso/85 leading-relaxed">
            To ask about specials, group enquiries, or catering, call{" "}
            <a
              href={CONTACT.phoneHref}
              className="text-terracotta hover:text-espresso underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded inline-block"
              aria-label={CONTACT.phoneLabel}
            >
              {CONTACT.phone}
            </a>
            . Online ordering and table bookings are not offered through this
            site.
          </p>
        </div>

        <p className="mt-6 text-[12px] text-espresso/50">
          Owner action: confirm availability with the cafÃ©, copy approved
          details into this section, then remove the `hidden` attribute from
          src/components/sections/Specials.tsx.
        </p>
      </div>
    </section>
  );
}
