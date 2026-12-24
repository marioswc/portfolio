import type { APIRoute } from "astro";

const pages = ["/", "/es/", "/links/", "/es/links/"];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL("https://www.mariosdev.me");
  const lastmod = new Date().toISOString().split("T")[0];

  const urls = pages
    .map(
      (path) => `  <url>
    <loc>${new URL(path, baseUrl).href}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
