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
  },
  {
    criterion_ref: "1.1",
    topic_ref: "Business Context 3",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches private, public, not-for-profit, social-enterprise and philanthropic organisation types; compares work environments; and analyses regional, political, social, economic, technological and cultural influences, including time zones, language, currency, budget, capital, staffing, internal processes and local/national law.",
    activity: "practise",
    range_covered: [
      "Environments - regional (national, international), political, social, economic, technological changes, cultural."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.3",
    topic_ref: "Business Context 3",
    lesson_key: "l2",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Explains economic, social and environmental impacts locally, nationally and globally; CSR purpose and benefits; ethical finance, diverse recruitment, anti-slavery and human-trafficking controls, ethical working conditions, waste reduction, sustainability and circular-economy approaches; and consequences of failure or greenwashing.",
    activity: "practise",
    range_covered: [
      "Economic - Economic growth, revenue and profit generation, geographic implications, supply and demand.",
      "Social - Corporate Social Responsibility (CSR), social mobility, ethical finance, anti-slavery/human trafficking, ethical working conditions, promoting equality and diversity.",
      "Environmental - Waste reduction, sustainability, the circular economy."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.4",
    topic_ref: "Business Context 3",
    lesson_key: "l3",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Compares sole trader, partnership, LLP, PLC, Ltd, CIC, charity, social enterprise, franchise, cooperative and multinational company; explains liability, separate legal personality, ownership, governance, regulation, advantages, disadvantages and reasons for choosing each form.",
    activity: "practise",
    range_covered: [
      "Legal entity types - Sole Trader, Partnership, Limited Liability Partnership (LLP), Public Limited Company (PLC), Private Limited Company (LTD), Community Interest Company (CIC), Charity, Social Enterprise, Franchise, Cooperative, Multinational Company (MNC)."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.5",
    topic_ref: "Business Context 3",
    lesson_key: "l4",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Distinguishes aims, short/medium/long-term objectives, strategies, business and corporate plans, SMART targets, competitor analysis, the 7 Ps and KPIs; explains implementation, cascading, monitoring and review.",
    activity: "practise",
    range_covered: [
      "Objectives - Short-term, medium-term, long-term.",
      "Strategies - Business planning, corporate plan, key performance indicators."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.6",
    topic_ref: "Business Context 2",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches appointed, cooperative, membership and representative governance types; advisory, administrative, management-team and policy-board forms; board/trustee duties, finance and departmental roles, public/private governance differences, internal/external audit, financial accountability and consequences of governance failure.",
    activity: "practise",
    range_covered: [
      "Types of governance - Appointed board, cooperative, membership, representative.",
      "Forms of governance - Advisory, administrative, management team, policy board."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.7",
    topic_ref: "Business Context 3",
    lesson_key: "l5",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Covers UK GDPR and Data Protection Act, health and safety, Equality Act, Bribery Act, competition, environmental and consumer law; explains ICO, HSE, EHRC, EASS, CMA, Environment Agency and CPS roles; teaches risk registers, audits, DPIAs, DPO responsibilities, individual rights, due diligence, reporting and consequences.",
    activity: "practise",
    range_covered: [
      "Frameworks - GDPR, data protection act, health and safety at work act, equality act, anti-bribery act, anti-competitive regulations, environmental/sustainability, consumer protection legislation.",
      "Regulatory bodies - Information Commissioner’s Office (ICO), Health and Safety Executive (HSE), Equality Advisory Support Group and Human Rights Commission, Prosecution Service."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.8",
    topic_ref: "Business Context 2",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Identifies the specified internal and external stakeholder groups, classifies primary/secondary and power/interest, and teaches regular communication, expectation setting, monitoring, involvement in major decisions and converting stakeholder needs into a measurable requirements statement.",
    activity: "practise",
    range_covered: [
      "Internal - Employees, managers, owners, investors, board members, customers.",
      "External - Suppliers, contractors, customers, service users, shareholders, creditors, society, local community, government, trade unions."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.9",
    topic_ref: "Business Context 3",
    lesson_key: "l6",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Covers digital processes, cloud software, remote working, robotics, big data, biometrics, IoT, AR/VR, 5G, AI, 3D printing, drones and hybrid infrastructure; evaluates cost, training, process change, security and operational effectiveness, and teaches safe use and methods for staying current.",
    activity: "practise",
    range_covered: [
      "Impacts - Cost, training, process changes, operational ability/effectiveness."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "1.11",
    topic_ref: "People 1",
    lesson_key: "l1",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches face-to-face, verbal and written methods; email, telephone, video, social media, intranet, internet, mobile apps, instant messaging/live chat and press releases; internal/external and formal/informal communication, audience adaptation, tone, etiquette, confidentiality and public digital footprint.",
    activity: "practise",
    range_covered: [
      "Methods - Face to face, verbal and written.",
      "Channels - Email, telephone, video conferencing, social media, intranet, internet, mobile applications, instant messaging tools/live chat, press releases."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "5.2",
    topic_ref: "Business Context 3",
    lesson_key: "l4",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Explains how KPIs are selected, defined and owned; how high/low performance is interpreted; RAG rating; comparison with previous periods; metrics, dashboards and visualisations; and how results trigger action and review.",
    activity: "practise",
    range_covered: [
      "Measurement methods - Identifying high and low KPIs, RAG rating each KPI, comparison to previous KPI, metrics, visualisations."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "3.2",
    topic_ref: "Quality Compliance 2",
    lesson_key: "l2",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Compares EFQM, ISO, BSI, ISO certification and people-based accreditation; explains certification versus regulation, benefits for consistency, reputation, confidence and tendering, the costs and limitations, and how audits, corrective action and surveillance maintain the system.",
    activity: "practise",
    range_covered: [
      "Quality standards - European Foundation for Quality Management (EFQM), International Organisation for Standardization (ISO), British Standards Institution (BSI), ISO accreditations, people-based accreditations."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "3.3",
    topic_ref: "Quality Compliance 2",
    lesson_key: "l3",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Explains sector-specific regulators and inspection differences, the need for compliance, powers including prohibition, suspension and closure, planned/risk-based/unannounced inspection purposes and preparation, and the risks of non-compliance with practical readiness and corrective-action methods.",
    activity: "practise",
    range_covered: [
      "That each industry has different regulatory bodies and associated inspections, audits and reviews which vary greatly depending on the nature of the organisation, for example the difference in regulatory bodies for the healthcare sector (e.g., General Medical Council) and education sector (e.g., Ofsted/inspection).",
      "The importance of organisations ensuring they are compliant with the relevant regulatory authority.",
      "The powers that regulatory authorities have in terms of issuing prohibition notices, closure, and suspension.",
      "The purpose and frequency of inspections, the preparation an organisation needs to make in relation to inspections.",
      "The impacts and risks of being regulatory non-compliant to an organisation. The approaches that organisations follow to be compliant."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "4.1",
    topic_ref: "Core — Finance for business managers",
    lesson_key: "l3",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Defines all specified financial terms, including turnover, revenue, profit/loss, accounting period, balances, gross/net profit, break-even, statements, adjustments, stakeholders, costs, assets, liabilities, cash flow, corporation/income tax, VAT, margins and retained profit; includes worked calculations.",
    activity: "practise",
    range_covered: [
      "Terms - Sales turnover, revenue, profit and loss, accounting period, balance, gross profit, net profit, break-even point, income statement, balance sheet, adjustment, stakeholders, costs, assets, liabilities, cash flow, corporation tax, income tax, VAT, profit margins, retained profit."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "4.2",
    topic_ref: "Core — Finance for business managers",
    lesson_key: "l4",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Explains the role of finance in tracking, analysing and reporting activity, snapshotting metrics and managing financial health; covers income, resource usage, cash-flow forecasting, performance monitoring, decision-making and informed action through reports and worked variances.",
    activity: "practise",
    range_covered: [
      "Role - Track, analyse and report on financial activities, take snapshot of metrics, manage financial health of organisation.",
      "Purpose - To report on business income, examine resource usage, forecast and manage cash flow, monitor business performance, aid decision making, enable informed actions."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "4.3",
    topic_ref: "Core — Finance for business managers",
    lesson_key: "l5",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Compares internal savings, retained profit, asset sales and owners' capital with external private equity, loans, credit cards, overdrafts, cash advances, crowdfunding, shareholder/VC/angel investment, grants, invoice factoring, donations, leasing and hire purchase; relates sources to sole traders, partnerships, PLCs, Ltd companies, charities and social enterprises.",
    activity: "practise",
    range_covered: [
      "Internal sources - Savings, retained profit, selling assets, owners' capital.",
      "External sources - Private equity, bank loans, credit cards, overdrafts, cash advances, crowd funding, investor funding – shareholders, venture capitalists, angel investors, grant funding, invoice factoring, donations, leasing, hire purchase.",
      "Organisations - Sole Trader, Partnership, Public Limited Company (PLC), Private Limited Company, Charity, Social Enterprise."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "4.4",
    topic_ref: "Core — Finance for business managers",
    lesson_key: "l6",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Covers payroll and employer pension contributions, bank and interest fees, premises rent, utilities, insurance, vehicles, materials, machinery, equipment and software; distinguishes capital/revenue, fixed/variable, direct/indirect and controllable/uncontrollable expenditure.",
    activity: "practise",
    range_covered: [
      "Expenditure - Staff payroll including employer pension contributions, bank fees and interest fees, premises rent, general utilities (electricity, gas, water and internet), insurance, company vehicles, materials/machinery/equipment, software."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "4.5",
    topic_ref: "Core — Finance for business managers",
    lesson_key: "l7",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches double-entry bookkeeping, budgeting, financial reporting including balance sheets and income statements, spending limits, authorisation, segregation of duties, reconciliations, audit trails, accounting software and auditing.",
    activity: "practise",
    range_covered: [
      "Tracked and controlled - Double entry bookkeeping, budgeting, reporting (including balance sheets and profit and loss accounts/income statements), se1ng spending limits, auditing."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "6.1",
    topic_ref: "Change Management 1",
    lesson_key: "l2",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Explains human resources, customer needs, business focus and priorities, competitors, KPIs, growth and globalisation as drivers of change; applies SWOT and PESTLE to internal and external factors and evaluates risks of acting or failing to change.",
    activity: "practise",
    range_covered: [
      "Drivers - Human resources, changes in customer’s needs, changes in business focus/organisational priorities, competitors, Key Performance Indicators, business growth and globalisation.",
      "SWOT - Strengths, Weaknesses, Opportunities, Threats.",
      "PESTLE - Political, Economic, Social, Technological, Legal, Environmental."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "6.2",
    topic_ref: "Change Management 1",
    lesson_key: "l3",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Explains why continuous improvement is needed in response to strategy, competition, global markets, informed consumers and dynamic environments; compares Kaizen and TQM; and evaluates innovation, customer outcomes, employee engagement and staff retention.",
    activity: "practise",
    range_covered: [
      "Reasons - Company strategy, competition, global marketplace, informed consumers, dynamic environments."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "6.3",
    topic_ref: "Change Management 1",
    lesson_key: "l4",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Compares Lewin, Kotter's eight steps, Nudge Theory, McKinsey 7S, ADKAR and the Kubler-Ross change curve; explains stages, strengths, limitations, ethical use and selection for different organisational contexts.",
    activity: "practise",
    range_covered: [
      "Theories - Kotter's change management theory, Nudge Theory.",
      "Models - Lewin's Change Management Model, McKinsey 7 S Model, ADKAR model, Kubler-Ross."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "6.4",
    topic_ref: "Project 1",
    lesson_key: "l3",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Explains PRINCE/PRINCE2 governance, Agile iterative delivery, Scrum roles and sprints, and Six Sigma DMAIC; compares strengths, limitations and project suitability and connects methods to the project life cycle.",
    activity: "practise",
    range_covered: [
      "Methodologies - Six Sigma, PRINCE, Agile, SCRUM."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "6.5",
    topic_ref: "Project 1",
    lesson_key: "l4",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Teaches dashboards, planning and scheduling, collaboration and document storage, reporting, critical-path/flow analysis, flowcharts, Gantt, PERT and Pareto charts, resource utilisation, budgets, PID and plan-on-a-page.",
    activity: "practise",
    range_covered: [
      "Tools and approaches - Dashboards, planning and scheduling, collaboration, storing documentation, reporting, generating diagrams (Gantt charts, Critical flow analysis, flowcharts, PERT, Pareto), resource management (including utilisation), managing the overall project budget, Project Initiation Document (PID), plan-on-a-page."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  },
  {
    criterion_ref: "6.6",
    topic_ref: "Employer-set project",
    lesson_key: "l2",
    qualification_scope: "core",
    content_origin: "official",
    evidence_section: "understand",
    evidence: "Covers primary, secondary, quantitative and qualitative research; statements, logs, reports and data as evidence; decision matrices and cost-benefit analysis; feedback, surveys, field trials and post-mortems; and evidence-based conclusions, justifications and lessons learned.",
    activity: "practise",
    range_covered: [
      "Research - Primary, secondary, quantitative, qualitative, case study, group discussion, survey, observations, field trials/test runs.",
      "Evidence - Statements, testimonies, logs, reports, data, use of decision making tools/matrices, cost benefit analysis, Return on Investment (RoI).",
      "Evaluation - Validity, reliability, analysis, feedback, surveys, project post-mortem, judgements, conclusions, justifications, lessons learned, outputs from decision making tools/matrices."
    ],
    range_missing: [],
    spec_version: "v1.5",
    last_verified: "2026-12-20"
  }
];
