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
 * `coverageMappings` contains the evidence-reviewed rows to date:
 * Business Behaviours 7.1–7.4, plus partial evidence for 1.2, 1.10, 3.1
 * and 5.1. Partial rows explicitly name covered and missing official targets.
 * All other criteria remain unmapped until their teaching is inspected
 * requirement by requirement; absence means missing, not assumed coverage.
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
  },
  {
    criterion_ref: "1.2",
    topic_ref: "Business Context 1",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches private, public and third-sector organisations, all four specification size categories and how size changes structure and administration, plus vision, mission statement and values and how sector, size and purpose combine to shape organisational priorities. Learners classify organisations and explain management consequences.",
    activity: "practise",
    range_covered: [
      "Size - Micro businesses, small enterprises, medium enterprises, large enterprises.",
      "Purpose - Vision, mission statement, values.",
      "Sector - Private, public, non-profit/voluntary."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.10",
    topic_ref: "Business Context 1",
    lesson_key: "l2",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches culture through principles, core beliefs, stated and lived culture, vision and mission statements, and explains integrity and respect as observable organisational values. Learners compare stated values with actual workplace behaviour and apply them to a scenario.",
    activity: "practise",
    range_covered: [
      "Culture - Principles, core beliefs, mission statements, vision.",
      "Values - Integrity, respect."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "3.1",
    topic_ref: "Quality Compliance 1",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Defines quality assurance and maintenance activities, distinguishes assurance from control, teaches PDSA, process mapping, benchmarking, controlled testing and measurement, and explains why quality improvement supports efficiency, service access, customer experience, satisfaction and value for money in public and private sectors. Learners apply the improvement cycle to a measured workplace problem.",
    activity: "practise",
    range_covered: [
      "Quality assurance - Quality assurance processes, quality maintenance activities",
      "Quality improvement - PDSA (Plan, Do, Study, Act), map, benchmark, change, test, measure",
      "Reasons - increased efficiencies, improve services provided to end users, easy to contact the correct person/department, satisfaction with product/service, services provided to the customer, customer experience, value for money, customer satisfaction"
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "5.1",
    topic_ref: "Core — Policies and procedures",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Distinguishes policy, procedure, guidance and process; teaches document features, organisational purposes, policy differences across profit, not-for-profit, social enterprise and philanthropic organisations, consultation and approval processes, legal duties versus non-mandatory guidance, and how staff and organisational impacts are assessed. Learners classify documents and rewrite an unclear procedure step so it can be followed and audited.",
    activity: "practise",
    range_covered: [
      "The difference between an organisation’s policy (e.g., code of conduct, health and safety, diversity, and inclusion) and procedures (e.g., complaints, on-boarding, workplace safety).",
      "The features and characteristics of policies and procedures.",
      "The purpose of having policies and procedures for an organisation, to include: • Supporting consistent workflows. • Maintain equality. • Formalisation of processes. • Compliance with legal and regulatory obligations.",
      "The different types of policies and procedures developed by different organisation types (profit, not-for-profit, social enterprise, philanthropy), and the reason for these.",
      "The process organisations use to develop policies and procedures and the role of meetings, consultations with staff, consultations with unions (if applicable) and board feedback. How new policies or procedures are approved.",
      "The different policies and procedures that are required by law such as health and safety, and how these differ to non-mandatory policies and procedures that exist, such as guidelines.",
      "The potential impact policies and procedures have on staff and the organisation and how the impacts are assessed."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "2.1",
    topic_ref: "People 3",
    lesson_key: "l2",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches the difference between Acts and regulations, equality and diversity law, health and safety duties, employment rights, minimum wage, pensions, parental leave, duty of care and the employee lifecycle. It distinguishes current law from staged Employment Rights Act 2025 commencement dates and includes fair discipline and dismissal scenarios.",
    activity: "practise",
    range_covered: [
      "Legislation - Equality and diversity legislation, Health and safety at work legislation and regulations, Employment legislation and regulations for employers and employees, wages, pensions and parental leave legislation and regulations, Duty of care legislation."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "2.2",
    topic_ref: "People 3",
    lesson_key: "l3",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches how business aims drive workforce planning, capacity and succession; compares internal recruitment, employer websites, intranets, agencies, social platforms and events; provides a fair documented selection process; and distinguishes permanent, fixed-term, temporary, full-time, part-time, agency, outsourced, consultant, freelance, associate and self-employed arrangements, including employment status and the 12-week agency-worker rule.",
    activity: "practise",
    range_covered: [
      "Recruitment channels - Internal recruitment, employer website, intranet, external recruitment/employment agency, social media platforms, events",
      "Employment contracts - Permanent, fixed term/temporary, full-time, part-time, short-term, outsourced/agency, consultant, freelance, associate, self-employed."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "2.3",
    topic_ref: "People 3",
    lesson_key: "l4",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Defines equality, diversity and inclusion; identifies the nine Equality Act protected characteristics; teaches inclusive recruitment methods and supporting policies; distinguishes values from benefits; and applies creativity, reduced groupthink, reputation, retention, motivation, innovation, access to talent and different perspectives to an organisational case.",
    activity: "practise",
    range_covered: [
      "Value and benefits - Enhancing creativity and reducing ‘group think’, reputation, retention, staff motivation, promotes innovation, opportunities for new talent, different points of view."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "2.4",
    topic_ref: "People 3",
    lesson_key: "l5",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Defines wellbeing and workforce resilience; explains work and personal factors affecting wellbeing; compares exercise, mindfulness, workplace environment, health benefits, discounts, EAPs, first aiders and supportive work design; evaluates advantages and limitations; and teaches monitoring through staff feedback, absence, turnover, satisfaction and action-plan review.",
    activity: "practise",
    range_covered: [
      "Importance - Creating a resilient workforce, increasing staff retention, supporting mental health and well-being.",
      "Impact - Reduced sickness absence, reduced staff turnover, increased staff satisfaction in the workplace."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "2.5",
    topic_ref: "People 3",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches organisational ways of working, individual preferences and access needs, all specified management and leadership styles, remote/dispersed management, direct and indirect reporting, outsourced suppliers, agency workers and people not directly employed. It applies style choice to differing competence, commitment and contractual relationships.",
    activity: "practise",
    range_covered: [
      "Approaches - Organisational ways of working, personal preferences, management styles, leadership styles, remote/dispersed working, outsourced workers."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "2.6",
    topic_ref: "People 3",
    lesson_key: "l6",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Covers development across the employee lifecycle, induction, staff ownership of CPD, feedback and performance reviews, learning and development plans, SMART goals and KPIs, internal and external training, on-the-job learning, job rotation, coaching, mentoring, employee engagement, employee voice and motivational theory.",
    activity: "practise",
    range_covered: [
      "Approaches - Induction process, feedback, and performance reviews, learning development plans (e.g., CPD) and goals, internal and external training and on the job learning, coaching and mentoring, motivational theory."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "2.7",
    topic_ref: "People 3",
    lesson_key: "l7",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches functional, temporary project, cross-functional, stakeholder and remote teams; Belbin's nine roles and team dynamics; shared objectives, conflict resolution, accountability, capability support and disciplinary distinction; peer development; and selection of action plans, project plans, agendas, minutes, progress reports and digital or hard-copy communications.",
    activity: "practise",
    range_covered: [
      "Methods of working - Different communication methods, different learning styles, team roles, use of collaborative working to achieve results and shared goals, the types of organisation function each team member could be responsible for."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  }
];