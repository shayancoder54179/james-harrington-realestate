# James Harrington | Luxury Real Estate Broker Dubai

A luxury real estate broker personal website built with **Next.js 16**, **Tailwind CSS**, **shadcn/ui**, and **Framer Motion**.

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **shadcn/ui** (accordion, button, input, label, textarea)
- **Framer Motion** (animations)
- **react-intersection-observer** (scroll-triggered animations)

## Design System

- **Background:** `#F5F2EC` (warm off-white)
- **Primary text:** `#0A0A0A`
- **Secondary text:** `#6B6B6B`
- **Accent/buttons:** `#1A1A1A`
- **Fonts:** Playfair Display (headings), Inter (body) via Google Fonts
- **Border radius:** `rounded-2xl` (cards), `rounded-full` (buttons/chips)
- **Max width:** 1280px

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- `src/app/` — App Router (layout, page, globals)
- `src/components/` — Section components (Navbar, Hero, StatsBar, FeaturedListings, About, PropertyTypes, Testimonials, Partners, FAQ, Contact, Footer)
- `src/components/ui/` — shadcn/ui components

## Build

```bash
npm run build
npm start
```

## Customization

- **Broker photo:** Replace the Hero image URL in `src/components/Hero.tsx` or add `/public/broker-placeholder.jpg`.
- **WhatsApp:** Update `WHATSAPP_LINK` in `Navbar.tsx`, `Contact.tsx`, and `Footer.tsx` (e.g. `https://wa.me/971501234567`).
- **Email:** Update `EMAIL` in `src/components/Contact.tsx`.
