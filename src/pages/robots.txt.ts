import type { APIRoute } from "astro";

// Allows all search engines and AI crawlers (GPTBot, PerplexityBot, Google-Extended…)
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site).href}\n`, {
    headers: { "Content-Type": "text/plain" },
  });
