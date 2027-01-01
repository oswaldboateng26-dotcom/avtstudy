/**
 * Browser and search titles for the free topic preview pages.
 *
 * The old title was "<topic title> — <course name> | AVT Study", which never
 * said "T Level", so Google showed these pages for general searches instead of
 * to T Level students. Each preview now leads with a short, searchable title and
 * ends with the qualification the topic belongs to.
 *
 * Only the <title> and og:title come from here. The visible heading, the page
 * text, the description and the structured data keep their own wording.
 *
 * Keys are the slugs the pages already use (src/lib/publicTopics.js), so this
 * file adds no second way of addressing a topic. A topic missing from the map
 * falls back to its own title, so a newly published topic never breaks.
 */

/** The qualification suffix shown at the end of a preview title. */
export const COURSE_TITLE_SUFFIX = {
  accounting: "T Level Accounting",
  "digital-data-analytics": "T Level Digital",
  "management-and-administration": "T Level Management",
};

/** Course slug, then topic slug, to the short title shown before the suffix. */
export const TOPIC_SEARCH_TITLES = {
  accounting: {
    "analysing-business-performance-and-presenting-results": "Ratio analysis and business performance",
    "careers-roles-and-professional-bodies": "Accounting jobs and professional bodies",
    "data-driven-innovation-analytics-and-design-thinking": "Data analytics and design thinking",
    "equality-diversity-and-inclusion": "Equality, diversity and inclusion",
    "fundamentals-of-financial-accounting": "Financial accounting fundamentals",
    "fundamentals-of-law": "Fundamentals of law",
    "preparing-computations-for-payroll": "Payroll calculations",
    "preparing-primary-financial-statements": "Preparing financial statements",
    "producing-and-analysing-a-trial-balance": "Trial balance: preparing and analysing",
    "professional-services-and-client-work": "Professional services and client work",
    "professionalism-and-ethics": "Professionalism and ethics",
    "project-and-change-management": "Project and change management",
    "providing-support-to-tax-and-audit-functions": "Supporting tax and audit work",
    "regulation-and-the-accounting-framework": "Accounting regulation and frameworks",
    "research-skills": "Research skills",
    "security-fraud-and-risk-management": "Fraud, security and risk management",
    "technology-in-accounting": "Technology in accounting",
    "the-business-environment": "The business environment",
  },
  "digital-data-analytics": {
    "analysing-data-to-support-business-outcomes": "Analysing data for business outcomes",
    "blending-data-from-multiple-sources": "Blending data from multiple sources",
    "digital-environments": "Digital environments",
    "discovering-evaluating-and-applying-reliable-sources": "Finding and evaluating reliable sources",
    "emerging-issues-and-technologies": "Emerging issues and technologies",
    "interpreting-data-and-communicating-the-result": "Interpreting and communicating data",
    "introduction-to-programming": "Introduction to programming",
    "legal-ethical-and-professional-principles-in-data-work": "Legal and ethical principles in data work",
    "legislation-and-regulatory-requirements": "Digital legislation and regulation",
    "problem-solving-and-computational-thinking": "Computational thinking and problem solving",
    "security-and-threat-mitigation": "Security and threat mitigation",
    "sourcing-organising-and-formatting-data-securely": "Sourcing and formatting data securely",
    "the-business-context-of-digital-work": "The business context of digital work",
  },
  "management-and-administration": {
    "administrative-systems-records-and-information-management": "Admin systems and information management",
    "change-management-models-and-leading-change": "Lewin's change model and Kotter's steps",
    "compliance-data-protection-and-audit": "Compliance, data protection and audit",
    "employer-set-project-research-planning-and-presenting": "Employer-set project: plan and present",
    "finance-for-business-managers": "Finance for business managers",
    "improvement-projects-measuring-the-baseline-and-embedding-change": "Improvement projects and baselines",
    "leading-delegating-and-motivating-a-team": "Team leadership and span of control",
    "mapping-processes-and-finding-the-root-cause": "Process mapping and root cause analysis",
    "organisational-types-purposes-and-cultures": "Types of organisation and culture",
    "people-teams-motivation-and-adapting-your-behaviour": "Motivation theory: Maslow and Herzberg",
    "performance-management-and-developing-people": "Performance management and development",
    "policies-procedures-and-workplace-documentation": "Policies and procedures at work",
    "professional-communication-in-a-business-context": "Professional communication in business",
    "project-planning-tools-and-risk": "Project planning tools and risk",
    "quality-management-and-continuous-improvement": "Quality and continuous improvement",
    "stakeholders-governance-and-organisational-impact": "Stakeholders and governance",
    "supporting-meetings-customers-and-competing-priorities": "Supporting meetings and customers",
  },
};

/**
 * The full page title: "<short title> | <qualification>".
 *
 * A course without a suffix, or a topic without a short title, still produces a
 * sensible title from the topic's own name and the course's own name.
 */
export function topicSearchTitle(course, topic) {
  const suffix = COURSE_TITLE_SUFFIX[course?.slug] || `T Level ${course?.name || ""}`.trim();
  const short = TOPIC_SEARCH_TITLES[course?.slug]?.[topic?.slug] || topic?.title || "";
  return short ? `${short} | ${suffix}` : suffix;
}