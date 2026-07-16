import type { APIRoute } from "astro";

const pages = ["/", "/thank-you/"];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL("https://smartsewing.shop");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((page) => {
    const url = new URL(page, baseUrl).toString();
    return `  <url>
    <loc>${url}</loc>
    <changefreq>monthly</changefreq>
    <priority>${page === "/" ? "1.0" : "0.3"}</priority>
  </url>`;
  })
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8"
    }
  });
};
