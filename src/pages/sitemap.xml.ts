import type { APIRoute } from "astro";

// One-page site, so the sitemap has a single address.
export const GET: APIRoute = ({ site }) => {
  const url = new URL("/", site).href;
  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}</loc><lastmod>${today}</lastmod></url>
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
