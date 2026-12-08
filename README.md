# Ocean Moon General Trading — Website

A modern, fully responsive **static** B2B website for Ocean Moon General Trading —
international supplier of quarry, mining and construction machinery spare parts.
No WordPress, no build step, no analytics/tracking. Just open `index.html`.

## Tech
- Plain **HTML + CSS + vanilla JS** — hosts anywhere (any static host, or double-click to open).
- SEO-ready: unique meta titles/descriptions, canonical tags, Open Graph, JSON-LD schema,
  semantic headings, descriptive `alt` text.
- Fast loading: no frameworks; SVG illustrations; one small JS file.
- Brand colours from the logo: navy `#00293B`, coral `#FF5A5F`.
- Fonts: Archivo + Inter (Google Fonts).

## Pages
`index` · `about` · `products` · `product-detail` (Woven Wire Screen template) ·
`industries` · `aggregates` · `manufactured-sand` · `recycling` ·
`services` · `brands` · `projects` · `resources` · `contact`

## Features
- Sticky header, desktop mega-menus, mobile slide-in nav.
- **Request-a-Quote** modal (global) + inline quote forms — collect Name, Company, Email,
  Country, Phone, Machine Model, Message (no "Buy Now").
- WhatsApp float button + QR code (footer, contact & product pages).
- Scroll-reveal animations, animated stat counters, FAQ accordions, spec tables.

## Before going live — replace these placeholders
1. **Contact details** — currently `+971 50 000 0000`, `sales@oceanmoontrading.com`,
   "Dubai, UAE". Search & replace across all `.html` files (and the WhatsApp `wa.me/971500000000` links).
2. **Photos** — the SVG files in `assets/img/` (`hero.svg`, `sys-*.svg`, `ind-*.svg`,
   `prod-mesh.svg`) are branded technical placeholders. Swap for real machinery / project
   photography when available (keep the same filenames to avoid editing HTML).
3. **Google Map** — the Contact page iframe points to a generic Dubai map
   (`contact.html`). Replace the `src` with your exact "Embed a map" link from Google Maps.
4. **Forms** — forms are front-end only (show a success message). Connect the `<form>`
   `action` to your email service / endpoint (e.g. Formspree, or your own handler) to receive submissions.
5. **Domain** — update `canonical` / `og:` URLs (currently `www.oceanmoontrading.com`).

## Assets provided
- `logo-mark.png` — coral logo mark on transparent background (works on any colour).
- `logo-full.png` — full logo on navy (for social sharing / OG image).
- `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png` — favicons.
- `qr.jpeg` — the supplied QR code.
