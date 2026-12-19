import { createFileRoute } from "@tanstack/react-router";

import { serviceDetails } from "@/lib/service-details";

const PATHS = ["/", "/services", "/scrap-car-removal", "/how-it-works", "/service-areas", "/contact", "/quote", "/privacy", "/terms", ...Object.keys(serviceDetails).map((slug) => `/services/${slug}`)];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PATHS.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n")}\n</urlset>\n`;
        return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
      },
    },
  },
});
