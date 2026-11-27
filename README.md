# Adekolme Nigeria Limited website

Astro 7, Tailwind 4, GSAP + ScrollTrigger, Lenis, Three.js (lazy hero), native dialogs for modals.

## Run
    npm install
    npm run dev       # http://localhost:4321 (dev shows draft tags)
    npm run build     # outputs ./dist
    npm run preview

## Deploy
Push to GitHub, import the repo in Vercel. Framework preset: Astro. No environment variables needed.
Change `SITE` in astro.config.mjs once the domain points at Vercel.

## Where to edit
- All copy, contact details and sector content: `src/data/site.ts`. Anything marked DRAFT needs client confirmation.
- Products: `src/data/products.ts` (26 items from the 2025 catalogue; photos in `public/products/`). Add a product by adding one object and one image; its page and the sitemap entry are generated.
- Zenith film: files in `public/media/` (full film, 9 second loop, poster). Swap the files, keep the names.
- Logo: `public/brand/adekolme-logo.png` (source) and `.webp` (used). Favicon, touch icon and manifest icons are generated from the lotus mark. The supplied SVG only wraps the PNG, so a true vector logo is still worth requesting.
- Catalogue download: `public/media/Adekolme-Product-Catalogue-2025.pdf`.
- Colours and theme tokens: top of `src/styles/global.css`.

## Contact
No forms and no WhatsApp, by decision. The site uses phone, email and address with copy buttons. If a form is added later, the Privacy page must be updated first.

## Motion and accessibility
Reduced motion users get no smooth scroll, no entrance animation and a static 3D frame. The 3D hero is decorative (aria-hidden), loads after first paint, pauses offscreen, caps pixel ratio and falls back to a CSS glow without WebGL. Light and dark themes follow the system and the toggle persists.
