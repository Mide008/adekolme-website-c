// src/pages/sitemap.xml.ts
import type { APIRoute } from 'astro';
import { products } from '../data/products';

const pages = ['/', '/products/', '/sectors/', '/services/', '/about/', '/projects/', '/contact/', '/privacy/', '/terms/', ...products.map((p) => `/products/${p.slug}/`)];

export const GET: APIRoute = ({ site }) => {
  const base = site?.href.replace(/\/$/, '') ?? 'https://adekolme.com';
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
