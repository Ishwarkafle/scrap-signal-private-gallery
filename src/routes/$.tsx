import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

// Keeps the original site's .html addresses working with permanent redirects.
const LEGACY: Record<string, string> = {
  "index.html": "/",
  "services.html": "/services",
  "how-it-works.html": "/how-it-works",
  "service-areas.html": "/service-areas",
  "contact.html": "/contact",
  "scrap-car-removal.html": "/scrap-car-removal",
  "privacy.html": "/privacy",
  "terms.html": "/terms",
  "quote.html": "/quote",
  "thank-you.html": "/thank-you",
  "admin": "/admin",
  "admin/": "/admin",
  "admin/index.html": "/admin",
};

export const Route = createFileRoute("/$")({
  beforeLoad: ({ params, location }) => {
    const target = LEGACY[params._splat ?? ""];
    if (target) throw redirect({ href: target + (location.searchStr ?? ""), statusCode: 301 });
    throw notFound();
  },
});
