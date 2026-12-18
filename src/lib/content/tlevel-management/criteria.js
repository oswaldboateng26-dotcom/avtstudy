/**
 * The authoritative core criteria and the teaching-location mappings.
 *
 * Both arrays are deliberately empty. The 38 core criteria have been transcribed
 * from the official City & Guilds v1.5 specification (printed pages 48-76) and
 * character-verified against the source, but seeding awaits separate approval:
 * nothing is written here until that is granted, because a paraphrased Range or
 * learning requirement would make every later completeness claim unsound.
 *
 * Each entry takes the shape below and the coverage module fills in the
 * mappings. Nothing else in the measurement foundation needs to change.
 *
 * coreCriteria entry:
 *   {
 *     ref: "1.2",
 *     section: 1,
 *     section_name: "Business Context",
 *     title: "<official title, verbatim>",
 *     has_explicit_range: true,
 *     range: ["<official range entry>", ...],
 *     learning_requirements: ["<official 'What do learners need to learn?' item>", ...],
 *     spec_version: "v1.5",
 *     source_page: "48-76",
 *     source_url: "...",
 *     requirement_type: "core_criterion",
 *     verification_status: "verified",
 *     last_verified: "2026-12-18",
 *   }
 *
 * Criteria 3.3 and 5.1 print no Range statement. They carry
 * has_explicit_range: false and the `range` property is omitted entirely — never
 * null, never an empty array — so the two states ("no Range printed" and "Range
 * not yet transcribed") stay distinguishable. Their learning requirements become
 * the coverage target set in place of a Range.
 *
 * Three verified source readings must survive transcription exactly: 1.1 reads
 * "not-for-profit/voluntary" with ordinary hyphens (correct as printed); 3.1
 * lists "documentaries" among quality-assurance evidence; and 4.5 prints
 * "se1ng spending limits". The last two are defects in the official document and
 * are never silently corrected, because coverage is matched against this text.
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