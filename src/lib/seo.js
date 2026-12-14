/**
 * One place for the site's public address, so every canonical link, sitemap
 * entry and structured-data reference points at the same host. The preview and
 * platform addresses are never treated as canonical.
 */
export const SITE_URL = "https://avtstudy.co.uk";

export const SITE_NAME = "AVT Study";

export const SITE_DESCRIPTION =
  "Specification-aligned revision for post-16 students in England. T Level Management and Administration is open in controlled beta, with free topic previews for Accounting and the Digital T Levels. A Levels, BTEC and V Levels are coming soon.";

/**
 * Pages that render the same content at a second address. The alias keeps
 * working for existing links, but only one address is ever indexed.
 */
const ALIASES = {
  "/info/about": "/info/mission",
  "/info/parents": "/info/safety",
  "/info/help": "/info/contact",
};

export function canonicalUrl(pathname) {
  if (!pathname || pathname === "/") return `${SITE_URL}/`;
  const clean =
    pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return `${SITE_URL}${ALIASES[clean] || clean}`;
}