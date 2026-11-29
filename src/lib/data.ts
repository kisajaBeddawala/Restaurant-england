export interface MenuCard {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

/* ------------------------------------------------------------------
   Content notes (owner confirmation required before launch):
   - Descriptions below use ONLY public information listed in ReadMe.md.
   - No dish names, prices, dietary claims, or opening hours are
     included because none have been verified with the café.
   - Replace placeholder images with owner-approved photos (see
     CONFIRMATION-NEEDED.md for the expected filenames).
   ------------------------------------------------------------------ */

export const MENU_CARDS: MenuCard[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    description:
      "All-day breakfast. Please call the café to confirm today's dishes.",
    image: "/images/breakfast.jpg",
    alt: "All-day breakfast with toast and coffee at Café Dales",
  },
  {
    id: "sandwiches",
    title: "Sandwiches & Toasties",
    description: "Hot and cold sandwiches, paninis and toasties.",
    image: "/images/sandwiches.jpg",
    alt: "Freshly made sandwiches and toasties at Café Dales",
  },
  {
    id: "cakes",
    title: "Cakes & Bakes",
    description: "Homemade cakes and buns, locally made.",
    image: "/images/cake.jpg",
    alt: "Homemade cakes and pastries on display at Café Dales",
  },
  {
    id: "coffee",
    title: "Coffee & Tea",
    description: "Coffee, tea and other hot drinks. Coffee also sold by the bag.",
    image: "/images/coffee.jpg",
    alt: "Freshly brewed coffee with latte art at Café Dales",
  },
];

export const CONTACT = {
  name: "Café Dales",
  address: "5 Leicester Road, Narborough, Leicester LE19 2HL, United Kingdom",
  addressLines: [
    "5 Leicester Road",
    "Narborough",
    "Leicester LE19 2HL",
    "United Kingdom",
  ],
  phone: "07496 989443",
  phoneHref: "tel:07496989443",
  phoneLabel: "Call 07496 989443",
} as const;

export const NAV_LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
  { href: "#visit", label: "Find Us" },
] as const;

export const SITE = {
  title: "Café Dales — Independent café in Narborough, Leicester",
  description:
    "Good coffee, homemade cakes and all-day breakfast in Narborough. Café Dales, 5 Leicester Road, Narborough, Leicester LE19 2HL. Call 07496 989443.",
  url: "https://cafedales.example.com", /* TODO: replace with the café's actual domain */
} as const;

export const MAPS_QUERY =
  "5 Leicester Road, Narborough, Leicester LE19 2HL, United Kingdom";

export const OPENING_HOURS_NOTICE =
  "Confirm current hours — please call the café before visiting.";
