import { createFileRoute } from "@tanstack/react-router";
import { services, absoluteUrl } from "@/lib/site";
import { SITE_LAST_MODIFIED } from "@/lib/seo";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  lastmod?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0", lastmod: SITE_LAST_MODIFIED },
          { path: "/about", changefreq: "monthly", priority: "0.7", lastmod: SITE_LAST_MODIFIED },
          { path: "/book", changefreq: "monthly", priority: "0.8", lastmod: SITE_LAST_MODIFIED },
          { path: "/contact", changefreq: "monthly", priority: "0.7", lastmod: SITE_LAST_MODIFIED },
          { path: "/faqs", changefreq: "monthly", priority: "0.6", lastmod: SITE_LAST_MODIFIED },
          {
            path: "/patient-journey",
            changefreq: "monthly",
            priority: "0.7",
            lastmod: SITE_LAST_MODIFIED,
          },
          {
            path: "/resources",
            changefreq: "weekly",
            priority: "0.6",
            lastmod: SITE_LAST_MODIFIED,
          },
          { path: "/stories", changefreq: "monthly", priority: "0.6", lastmod: SITE_LAST_MODIFIED },
          { path: "/services", changefreq: "weekly", priority: "0.8", lastmod: SITE_LAST_MODIFIED },
          ...services.map((service) => ({
            path: `/services/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7" as const,
            lastmod: SITE_LAST_MODIFIED,
          })),
          // /legal/* is deliberately noindexed, so it stays out of the sitemap too —
          // declaring both would send Google contradictory signals.
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${absoluteUrl(e.path)}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
