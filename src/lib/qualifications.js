/**
 * Qualification visibility on the student-facing site.
 *
 * BTEC is hidden while we decide whether to take it on. Nothing has been
 * deleted: the Subject and Specification records, the course content and any
 * student progress are untouched. The app itself never offered BTEC as a
 * qualification type (onboarding lists A Levels and T Levels only, and the
 * availability model opens just T Level Management and Administration), so no
 * student could enrol in a BTEC course either way.
 *
 * Setting this back to true restores the catalogue page, the homepage card, the
 * footer link, the catalogue counts and the sitemap entry. Prose is the one part
 * a flag cannot restore by itself — these sentences were edited, and each
 * mention belonged where it is noted:
 *
 *   src/routes/_site/index.jsx                  hero, qualifications lede, mixed routes
 *   src/routes/_site/qualifications.index.jsx   page title, description, structure list
 *   src/routes/_site/how-it-works.jsx           step 1
 *   src/routes/_site/for-schools.jsx            mixed cohorts
 *   src/components/site/SiteHeader.jsx          beta banner
 *   src/components/site/SiteFooter.jsx          about line
 *   src/components/site/QuickAnswers.jsx        first answer
 *   src/lib/seo.js                              site description
 *   src/lib/siteContent.js                      mission, who it is for, beta status
 */
export const BTEC_ENABLED = false;

/** Drops the BTEC catalogue entry from a list of course links while it is hidden. */
export function withoutHiddenQualifications(items) {
  return BTEC_ENABLED ? items : items.filter((item) => item.to !== "/qualifications/btec");
}