# ERA.M / Mo.Co Construction — Engineering & Consulting Website

A bilingual (**Arabic RTL default** / **English LTR**) corporate website for **Mo.Co Construction (ERA.M Engineering Services)** in Sohag, Egypt. Built as a **100% frontend-only** static React + TypeScript + Vite application ready for free hosting on Vercel, Netlify, or Cloudflare Pages.

## Features

- **Bilingual (AR / EN)**: Arabic (`dir="rtl"`) by default with instant switching to English (`dir="ltr"`) while preserving the active route.
- **Four Core Pages**:
  - **Home** (`/`): Architectural hero, 8/6/2 years experience ledger, 5 core engineering disciplines, verified values, and project portfolio.
  - **About Us** (`/about`): Office overview, mission & vision, consultant background, and core engineering values.
  - **Services** (`/services`): Detailed breakdown of all 5 engineering services with technical schematics and project portfolio.
  - **Contact** (`/contact`): Direct phone, WhatsApp, email, text-only location (Sohag, Egypt), LinkedIn, and a validated frontend-only consultation form with pre-filled WhatsApp & Email (`mailto:`) delivery.
- **Zero Backend Required**: Builds to static files in `dist/` with SPA routing rules included (`vercel.json` and `public/_redirects`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Managing Content

See [`HANDOVER.md`](HANDOVER.md) for instructions on updating company details, replacing the logo, adding project photos in `public/images/projects/`, and deploying.
