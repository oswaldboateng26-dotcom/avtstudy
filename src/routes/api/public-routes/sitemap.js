import { createFileRoute } from "@tanstack/react-router";
import { INFO_PAGES } from "@/lib/siteContent";
import { buildPreviewIndex } from "@/lib/preview-fns";
import { BTEC_ENABLED } from "@/lib/qualifications";

/**
 * The public XML sitemap.
 *
 * Base44's generated /sitemap.xml only enumerates static route files, so the
 * 56 topic previews and the /info pages never appear in it. This endpoint is
 * separate on purpose: it never shadows the platform's file, it is referenced
 * from robots.txt, and it is generated from the same preview index the pages
 * themselves use, so a URL is listed only when its page actually exists.
 *
 * Public pages only. No auth routes, no redirects, no student or admin pages,
 * and no record ids — just canonical https URLs on the production domain.
 */
const ORIGIN = "https://avtstudy.co.uk";

const STATIC_PATHS = [
  "/",
  "/qualifications",
  "/qualifications/a-level",
  "/qualifications/t-level",
  ...(BTEC_ENABLED ? ["/qualifications/btec"] : []),
  "/qualifications/v-level",
  "/how-it-works",
  "/for-schools",
  "/topics",
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const Route = createFileRoute("/api/public-routes/sitemap")({
  server: {
    handlers: {
      GET: async ({ context }) => {
        const courses = await buildPreviewIndex(context.getBase44());

        // A Set guarantees each URL appears once: the Digital courses share
        // core topics, which the index already collapses to a single owner.
        const paths = new Set(STATIC_PATHS);
        for (const course of courses) {
          for (const topic of course.topics) paths.add(`/topics/${course.slug}/${topic.slug}`);
        }
        for (const key of Object.keys(INFO_PAGES)) paths.add(`/info/${key}`);

        const entries = [...paths]
          .sort()
          .map((path) => `  <url><loc>${escapeXml(ORIGIN + path)}</loc></url>`)
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            // The index costs two database reads; an hour at the edge is
            // plenty, and crawlers get a fast, stable file.
            "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        });
      },
    },
  },
});