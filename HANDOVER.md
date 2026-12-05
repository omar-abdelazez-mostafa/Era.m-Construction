# Mo.Co Construction — Website Handover & Management Guide

This is a **100% frontend-only** static web application (React + TypeScript + Vite) with **zero backend dependencies**. You can host it on any static hosting provider (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or cPanel).

---

## 1. Running Locally

```bash
npm install
npm run dev
```

To create a production build in `dist/`:

```bash
npm run build
```

---

## 2. Updating Company & Contact Information

Edit [`src/data/siteConfig.ts`](src/data/siteConfig.ts):
- `contact.phoneDisplay` / `contact.phoneHref`
- `contact.whatsappNumberIntl`
- `contact.email` / `contact.emailHref`
- `contact.linkedinUrl`
- `contact.location` (`ar` and `en`)

---

## 3. Replacing the Logo

The current logo is stored at `public/images/logo.jpg` and wired via `src/data/siteConfig.ts`:

```ts
customLogoSrc: '/images/logo.jpg',
```

To replace it later, overwrite `public/images/logo.jpg` (or add a new file in `public/images/` and update `customLogoSrc`).

---

## 4. Uploading Company Project Photos & Names

1. Place your project photos (`4:3` aspect ratio recommended, `.webp` or `.jpg`) inside:
   **`public/images/projects/`**
2. Open [`src/data/projectsData.ts`](src/data/projectsData.ts) and update each project entry:
   - Set `image: '/images/projects/your-photo.jpg'`
   - Set `isPlaceholder: false`
   - Update `title`, `location`, `category`, and `description` in both `ar` and `en`.

---

## 5. Updating Service Descriptions

Edit [`src/data/servicesData.ts`](src/data/servicesData.ts) to update titles, summaries, descriptions, deliverables, or client benefits in Arabic and English.

---

## 6. Contact Form (Frontend-Only Mode)

Because this is a **frontend-only** website, the contact form validates all fields and prepares a formatted inquiry that the visitor can send in one click via **WhatsApp** or **Email (`mailto:`)** — no backend server is required.

*(Optional)* If you later want automated email delivery without a custom backend, you can connect a free Formspree endpoint by creating a `.env` file with:
```env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

---

## 7. Deploying (Frontend-Only Hosting)

1. Run `npm run build` — this generates the `dist/` folder.
2. Upload `dist/` to **Netlify**, **Vercel**, or **Cloudflare Pages** (SPA routing rules are already included in `public/_redirects` and `vercel.json`).
