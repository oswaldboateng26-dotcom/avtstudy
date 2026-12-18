/**
 * The authoritative core criteria and the teaching-location mappings.
 *
 * Both arrays are deliberately empty. Seeding them requires every criterion
 * reference, title and Range requirement to be transcribed verbatim from the
 * official City & Guilds v1.5 specification (printed pages 48-76) and checked
 * page by page. That text could not be retrieved in full for this phase, so
 * nothing has been seeded: inventing or paraphrasing a Range would make every
 * later completeness claim unsound.
 *
 * When the verbatim text is confirmed, each entry takes the shape below and the
 * coverage module fills in the mappings. Nothing else in the measurement
 * foundation needs to change.
 *
 * coreCriteria entry:
 *   {
 *     ref: "1.2",
 *     section: 1,
 *     section_name: "Business Context",
 *     title: "<official title, verbatim>",
 *     range: ["<official range entry>", ...],
 *     spec_version: "v1.5",
 *     source_page: "48-76",
 *     source_url: "...",
 *     requirement_type: "core_criterion",
 *     verification_status: "verified",
 *     last_verified: "2026-12-18",
 *   }
 *
 * coverageMappings entry:
 *   {
 *     criterion_ref: "1.2",
 *     topic_ref: "Business Context 1",
 *     lesson_key: "l2",
 *     qualification_scope: "core",
 *     content_origin: "official",
 *     evidence_section: "understand",
 *     evidence: "<what that part of the lesson actually teaches>",
 *     activity: "check",
 *     range_covered: ["<range entry>", ...],
 *     range_missing: [],
 *     spec_version: "v1.5",
 *     last_verified: "2026-12-18",
 *   }
 *
 * topic_id, topic_title, lesson_title, run_id and record_key are filled in by
 * the loader, which resolves the topic by spec_ref so a re-import cannot break
 * the link.
 */

export const SOURCE = {
  awarding_body: "City & Guilds",
  code: "8715",
  version: "v1.5",
  printed_pages: "48-76",
  url: "https://www.cityandguilds.com/-/media/productdocuments/business_skills/business_admin_and_public_services/8715/centre_documents/t-level-technical-qualification-in-management-and-administration-specification-v1-5-pdf.pdf",
};

/** The 38 official core criteria. Empty until the source text is verified. */
export const coreCriteria = [];

/** One entry per teaching location per criterion. Empty until the criteria exist. */
export const coverageMappings = [];