# Cafe Dales — Content & photos to confirm before publication

This site is an **independent concept preview**, not an official Cafe Dales
website, and it was not commissioned by the café. Do not publish it until the
items below have been confirmed with Cafe Dales (5 Leicester Road, Narborough,
Leicester LE19 2HL; phone 07496 989443).

## Photos (replace all placeholders)

Every image in `public/images/placeholders/` is a neutral temporary placeholder
marked "PLACEHOLDER" and must be replaced with photos supplied or approved by
the café. Expected filenames (add to `public/images/`):

- `hero-cafe-dales.jpg` — breakfast or panini with coffee (hero background)
- `cake-cafe-dales.jpg` — close-up of a cake or bun currently sold
- `hot-drink-cafe-dales.jpg` — coffee or tea being served
- `interior-cafe-dales.jpg` — café interior
- `exterior-cafe-dales.jpg` — exterior, to help visitors recognise the café
- `outdoor-seating-cafe-dales.jpg` — outdoor seating, **only if currently
  available** (confirm first)

Update the matching `src` attributes in `src/components/sections/` and the alt
texts when swapping photos in.

## Content to confirm

- **Menu categories and dishes:** the four menu cards describe only public
  information (all-day breakfast; hot and cold sandwiches, paninis, toasties;
  homemade cakes and buns; coffee, tea and other hot drinks; coffee by the
  bag). Exact dishes, prices, and dietary claims are not included — confirm
  these with the café before adding them.
- **Opening hours:** shown as "Confirm current hours". No hours are published
  on the site until the café verifies them (including Sunday hours).
- **Iced matcha and afternoon tea:** mentioned publicly but unconfirmed. The
  specials section (`src/components/sections/Specials.tsx`) is hidden by
  default; remove its `hidden` attribute only after the café confirms what it
  offers.
- **Catering / group bookings / online ordering / reservations:** not offered
  through this site. Do not imply they are available.
- **Logo:** the name is shown as a text wordmark. Replace with an approved
  logo asset in `src/components/layout/Header.tsx` when provided.
- **Social links:** none are included (no approved accounts). Add any approved
  social links to the footer.
- **Domain:** `metadataBase` and the site URL in `src/lib/structured-data.ts`
  use a placeholder domain — replace with the café's actual domain. The
  structured data (JSON-LD LocalBusiness) publishes only verified details:
  name, address, telephone.

## How the site is built

Next.js 16 App Router, TypeScript, Tailwind CSS, `next/font/google`
(Merriweather headings, Inter body), `next/image` for all images. Run
`npm run dev` to preview, `npm run build` to build, `npm run lint` to lint.
