// Explicit extensions so the manifest also loads under plain Node, not only Vite.
import { CORE_CRITERIA_SECTION_1 } from "./criteria-core-1.js";
import { CORE_CRITERIA_SECTIONS_2_3 } from "./criteria-core-2-3.js";
import { CORE_CRITERIA_SECTIONS_4_5 } from "./criteria-core-4-5.js";
import { CORE_CRITERIA_SECTIONS_6_7 } from "./criteria-core-6-7.js";

/**
 * The authoritative core criteria and the teaching-location mappings.
 *
 * `coreCriteria` holds all 38 official Core Content criteria, transcribed
 * verbatim from the City & Guilds v1.5 specification (printed pages 48-76) and
 * checked against the source page by page. The transcription lives in four
 * per-section modules beside this file, in printed order; this module adds the
 * source metadata so every entry is stamped identically.
 *
 * `coverageMappings` currently contains the first evidence-reviewed batch:
 * Business Behaviours criteria 7.1–7.4, each mapped to its dedicated lesson.
 * The remaining criteria are deliberately unmapped until their live teaching
 * has been inspected requirement by requirement; absence means missing, not
 * assumed coverage.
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
 *     source_page: "48-49",
 *     spec_version: "v1.5",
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
  last_verified: "2026-12-18",
  url: "https://www.cityandguilds.com/-/media/productdocuments/business_skills/business_admin_and_public_services/8715/centre_documents/t-level-technical-qualification-in-management-and-administration-specification-v1-5-pdf.pdf",
};

/** The 38 official core criteria, in printed order. */
export const coreCriteria = [
  ...CORE_CRITERIA_SECTION_1,
  ...CORE_CRITERIA_SECTIONS_2_3,
  ...CORE_CRITERIA_SECTIONS_4_5,
  ...CORE_CRITERIA_SECTIONS_6_7,
].map((criterion, index) => ({
  ...criterion,
  requirement_type: "core_criterion",
  spec_version: SOURCE.version,
  source_url: SOURCE.url,
  verification_status: "verified",
  last_verified: SOURCE.last_verified,
  sort_order: index + 1,
}));

/** One entry per inspected teaching location per criterion; unmapped criteria remain missing. */
export const coverageMappings = [
  {
    criterion_ref: "7.1",
    topic_ref: "Business Behaviours",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches verbal, non-verbal, written and visual communication; interpersonal and active-listening skills; audience, purpose and medium adaptation; professional versus personal communication; house style and procedures; and online/offline, attraction, push and pull marketing.",
    activity: "practise",
    range_covered: [
      "Communication types – Verbal (speaking, asking questions), non-verbal (eye contact, body language, active listening, self-awareness), written (email, memo, report, forms, online content, social media posts, contract), visual (infographics, presentations, interactive content, motion graphics, images).",
      "Social communication styles - Merging verbal and non-verbal skills, interpersonal skills.",
      "Audience – Managers, peers, customers, suppliers, colleagues."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "7.2",
    topic_ref: "Business Behaviours",
    lesson_key: "l2",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches resilience, time management and punctuality, CPD and development tracking, learning preferences with an evidence caveat, objectives and contingency planning, adaptability, emotional intelligence, unconscious bias, prioritisation, accountability, decision-making, escalation, and giving and receiving feedback.",
    activity: "practise",
    range_covered: [
      "Approaches - Resilience, time-management and punctuality, self-development including understanding of own learning style, emotional intelligence and unconscious bias, meeting objectives, adaptability and flexibility, prioritisation, accountability, decision-making and escalation, giving and receiving feedback."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "7.3",
    topic_ref: "Business Behaviours",
    lesson_key: "l3",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches HR, communication, behaviour and operational policies; codes of conduct and ethics; adapting behaviour through self-reflection and 360-degree feedback; all specified behaviour-change methods; and the organisational impact of ignoring or failing to change poor behaviour.",
    activity: "practise",
    range_covered: [
      "Methods of promoting behaviour change - policies, procedures, leading by example, effective communications, recognition and reward, training, creating collective goals."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "7.4",
    topic_ref: "Business Behaviours",
    lesson_key: "l4",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches why integrity matters to business, practical workplace behaviours that demonstrate integrity, know/like/trust, communication that maintains trust, rapport with colleagues and stakeholders, and how to repair damaged trust through honest corrective action and follow-through.",
    activity: "practise",
    range_covered: [
      "Integrity – Being dependable, honesty, strong moral principles, showing commitment.",
      "Building trust – Through openness, honest communication, being reliable."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  }
];