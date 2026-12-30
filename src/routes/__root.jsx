import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import CookieConsent from "@/components/site/CookieConsent";
import { AuthProvider } from "@/lib/AuthContext";
import { THEME_SCRIPT, ThemeProvider } from "@/lib/theme";
import { Base44Scripts } from "base44:document";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, canonicalUrl } from "@/lib/seo";
import appCss from "@/index.css?url";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: ({ matches }) => {
    // One canonical address per page on the real domain, so the preview host and
    // tracking query strings can never split one page into duplicates.
    const url = canonicalUrl(matches?.[matches.length - 1]?.pathname || "/");
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "AVT Study — Specification-aligned revision for post-16 students" },
        {
          name: "description",
          content: SITE_DESCRIPTION,
        },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "en_GB" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
      ],
      // No icon link: the platform adds the app's logo when serving.
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Geist:wght@300..700&display=swap",
        },
        { rel: "stylesheet", href: appCss },
        { rel: "canonical", href: url },
      ],
    };
  },
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <ThemeProvider>
      <AuthProvider>
        {/* reducedMotion="user": Framer Motion drops transform animation for
            anyone whose device asks for reduced motion, and keeps opacity. */}
        <MotionConfig reducedMotion="user">
          <Outlet />
          <Toaster />
          <CookieConsent />
        </MotionConfig>
      </AuthProvider>
    </ThemeProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {/* Structured data: who publishes the site. Nothing here is a claim about
            assessment content — that stays on the pages themselves. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "EducationalOrganization",
                  "@id": `${SITE_URL}/#organisation`,
                  name: SITE_NAME,
                  url: `${SITE_URL}/`,
                  description: SITE_DESCRIPTION,
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: SITE_NAME,
                  url: `${SITE_URL}/`,
                  inLanguage: "en-GB",
                  publisher: { "@id": `${SITE_URL}/#organisation` },
                },
              ],
            }),
          }}
        />
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}