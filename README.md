# Fly – Luxury Jet Flights

Marketing site for a private jet charter company in Pakistan, built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
cp .env.example .env.local   # then edit the values
npm run dev                  # http://localhost:3000
```

| Script              | What it does                           |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Start the dev server                   |
| `npm run build`     | Production build                       |
| `npm run start`     | Serve the production build             |
| `npm run lint`      | ESLint                                 |
| `npm run typecheck` | TypeScript check                       |
| `npm run format`    | Prettier (with Tailwind class sorting) |

## Environment variables

| Variable                   | Purpose                                                                 |
| -------------------------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | Public site address for canonical URLs, sitemap, robots and share cards |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console verification token (optional until you verify)    |

## Project structure

```
public/
├── icons/                        192px and 512px app icons (used by the manifest)
├── images/                       Site artwork
└── og-image.png                  1200x630 social share image
src/
├── app/
│   ├── book/ contact/ faq/ fleet/ flights/ news/ terms/   Pages
│   ├── apple-icon.png favicon.ico icon.svg                Favicons
│   ├── error.tsx global-error.tsx loading.tsx not-found.tsx
│   ├── globals.css               Design tokens, base styles, custom utilities
│   ├── layout.tsx                Root layout, skip link, fonts, default metadata
│   ├── manifest.ts robots.ts sitemap.ts
│   └── page.tsx                  Home page
├── components/
│   ├── flights/                  FlightCard
│   ├── forms/                    NewsletterForm, ContactForm, BookingForm
│   ├── faq/                      FaqItem (opens when the address points to it)
│   ├── layout/                   Header, NavLinks, SearchOverlay, Footer, BackToTop
│   ├── motion/                   MotionProvider, Reveal (scroll animations)
│   ├── sections/                 Home page sections
│   └── ui/                       Button, Container, Field, JsonLd, Logo, PageHeader, Section*
├── data/                         Airports, flights, fleet, news, FAQ content
├── hooks/                        useScrolledPast, useScrollLatch, useBodyScrollLock, useFocusTrap, useInert, useActiveSection
└── lib/                          Site config, metadata, structured data, schemas, search, formatting
```

## Notes

- **Content lives in `src/data` and `src/lib/site.ts`.** Flight cards, the flights page, the search dialog, the booking form and the structured data all read the same flight list, so a price or route changes everywhere at once. The first two flights are the ones shown on the home page.
- **Forms are demos.** They validate with `react-hook-form` + `zod` and simulate a successful send (`src/lib/demo.ts`). Replace `simulateSubmit` with a real request when you connect a backend.
- **SEO:** page titles use the template in `layout.tsx`; each page sets its own description and canonical URL through `createMetadata`. Structured data (business, flight prices, articles) is built from the data files in `src/lib/structured-data.ts`.
- **Contact details** (phone, email, address, social links) are placeholders in `src/lib/site.ts`. Replace them with your own before launch, because they feed the structured data.
- **Header and search:** the nav highlights the current page, and on the home page the section being viewed. Search is a full-screen native `<dialog>` that finds destinations, aircraft and FAQs. It opens from the header icon, `/` or Ctrl/Cmd+K, and its index is built from `src/data`, so new routes, aircraft and FAQs appear automatically.
- **Accessibility:** skip link, a mobile menu that traps focus, makes the page behind it inert and returns focus on close, native `<dialog>` for search, and form errors linked to their inputs. Small text on the gold background uses dark green for contrast.
- **Motion:** `<Reveal>` animates content on first scroll into view. It honors the system "reduce motion" setting and is skipped when JavaScript is off.
- **Home hero:** its spacing, headline size and airplane size come from CSS variables in `globals.css` ("Home hero geometry"), so the buttons, the airplane and the green/gold seam always fit the visible screen. `Hero.tsx` and `Service.tsx` read the same values, so change sizes there, not in the components. The four service cards read `src/data/services.ts`.
- **Sample flight dates update themselves.** `src/data/flights.ts` stores a weekday and a week offset for each route, and `getFlightDate` in `src/lib/flight-dates.ts` turns that into the next upcoming date (at least three days ahead, in Pakistan time). The Home and Flights pages regenerate every hour (`revalidate`), so no redeploy is needed.
- **Contact topics.** The contact form has a topic field (`src/data/contact.ts`). A link such as `/contact?topic=careers` pre-selects it; the options are `general`, `card`, `careers` and `press`.
- **Anchor links.** `HashScroll` (in the layout) jumps to the `#anchor` of a direct link once the page has settled, because browsers don't always do it.
- **Social links.** Add the company's real profiles to `socials` in `src/lib/site.ts` (Instagram, Facebook, LinkedIn, X or WhatsApp). The footer icons and the `sameAs` entry in the structured data appear automatically; while the list is empty, neither is shown.
- **Nav highlight.** On the home page the active link is the last section that has passed a line 40% down the screen (`useActiveSection`), so it never depends on scroll direction.
- **Header and menu motion:** interface motion is kept at 300ms or less with ease-out. The drawer opens in 300ms and closes in 200ms, search fades in 150ms and out 100ms, hover colors take 150ms, and buttons shrink 3% while pressed (`press` utility in `globals.css`). Hover effects only apply on devices with a real pointer. The solid header appears after 100px of scrolling and fades back to transparent only when you return to the very top. On desktop one gold underline glides between the nav links (it follows the current page or section, previews the hovered or focused link and returns afterwards). In the mobile drawer the links fade in one after another, and the search suggestions fade in when the overlay opens.
- **Design tokens** live in `src/app/globals.css` under `@theme`. The site uses `html { font-size: 10px }`, so `1rem = 10px`.
