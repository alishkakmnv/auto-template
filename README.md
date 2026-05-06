# АвтоПремиум — Landing Page Template

Premium landing page for auto dealerships and car service centers, built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Dual mode**: Toggle between "Автосалон" (Dealership) and "Автосервис" (Service Center) — all content changes dynamically
- **Premium animations**: Custom cursor, magnetic buttons, 3D card tilt, typewriter text, parallax hero, scroll-triggered reveals, counter animations, flip cards
- **Sections**: Hero, Services, Catalog/Pricing, About + Timeline, Why Us, Multi-step Lead Form, Contacts, Footer
- **Dark theme**: `#0A0A0A` background, `#FF6B35` orange accent, glassmorphism cards
- **Fonts**: Inter (body) + Space Grotesk (headings) via Google Fonts
- **Fully responsive**: mobile-first
- **SEO ready**: meta tags, OpenGraph
- **TypeScript strict mode**

## Tech Stack

| Package | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework |
| TypeScript (strict) | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | All animations |
| React Hook Form | Form validation |
| React Icons | Icon library |

## Project Structure

```
src/
├── app/              # Next.js App Router (layout, page, globals.css)
├── components/
│   ├── ui/           # Reusable: CustomCursor, MagneticButton, GlassCard, SectionTitle
│   ├── Navigation/
│   ├── Hero/         # Hero, ModeToggle, TypewriterText
│   ├── Services/     # Services, ServiceCard
│   ├── Catalog/      # Catalog, CarCarousel, PricingTable
│   ├── About/        # About, StatsCounter, Timeline
│   ├── WhyUs/
│   ├── LeadForm/     # Multi-step form with confetti
│   ├── Contacts/     # Flip cards + map placeholder
│   └── Footer/       # Multi-column + scroll-to-top with progress ring
├── context/
│   └── ModeContext.tsx  # Global dealership/service toggle state
├── constants/
│   └── content.ts    # All text, dummy data — edit here to customize
├── hooks/
│   ├── useMode.ts
│   ├── useMagneticButton.ts
│   └── useScrollAnimation.ts
└── types/
    └── index.ts
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

All content (Russian text, car data, pricing, contact info) lives in:

```
src/constants/content.ts
```

Edit `HERO_CONTENT`, `CARS`, `PRICING`, `CONTACT_INFO`, etc. to replace placeholder data.

For the map: replace the placeholder div in `src/components/Contacts/Contacts.tsx` with a real Google Maps or 2GIS embed iframe.

## Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Or connect the repo to [vercel.com](https://vercel.com) for automatic deploys on push.

## Environment Variables

No environment variables required for the base template.

To add form submission (email or CRM), create `.env.local`:

```
NEXT_PUBLIC_FORM_ENDPOINT=https://your-form-service.com/submit
```

Then update `src/components/LeadForm/LeadForm.tsx` `onSubmit` to POST to that endpoint.
