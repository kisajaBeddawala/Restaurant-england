import type { Metadata } from "next";

/**
 * JSON-LD LocalBusiness (CafeOrCoffeeShop) structured data.
 *
 * Only verified details are included:
 * - business name
 * - postal address (verified: 5 Leicester Road, Narborough, Leicester LE19 2HL)
 * - telephone (verified public number: 07496 989443)
 *
 * Deliberately omitted until the café confirms them:
 * - opening hours (no verified hours; do not invent Sunday hours, etc.)
 * - price range
 * - menu items, prices, or dietary claims
 * - aggregate rating / review count
 * - sameAs social profiles (no approved social accounts)
 * - image (no owner-approved photo yet)
 */
export const cafeStructuredData = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "name": "Café Dales",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "5 Leicester Road",
    "addressLocality": "Narborough",
    "addressRegion": "Leicester",
    "postalCode": "LE19 2HL",
    "addressCountry": "GB",
  },
  "telephone": "07496 989443",
} as const;

export function jsonLdScript() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeStructuredData) }}
      key="cafe-dales-ld-json"
    />
  );
}

export const pageMetadata: Metadata = {
  title: {
    absolute: "Café Dales — Independent café in Narborough, Leicester",
    template: "%s | Café Dales",
  },
  description:
    "Good coffee, homemade cakes and all-day breakfast in Narborough. Café Dales, 5 Leicester Road, Narborough, Leicester LE19 2HL. Call 07496 989443.",
  authors: [{ name: "Café Dales" }],
  creator: "Café Dales",
  publisher: "Café Dales",
  metadataBase: new URL("https://cafedales.example.com"),
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Café Dales — Independent café in Narborough",
    description:
      "Good coffee, homemade cakes and all-day breakfast in Narborough. Find your café favourites, from breakfast and paninis to coffee and homemade treats.",
    type: "website",
    locale: "en_GB",
    siteName: "Café Dales",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Café Dales wordmark and Narborough, Leicester",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Café Dales — Independent café in Narborough",
    description:
      "Good coffee, homemade cakes and all-day breakfast in Narborough.",
    images: ["/images/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};