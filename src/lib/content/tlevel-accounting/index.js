import { accountingCoreA } from "./core-a";
import { accountingCoreB } from "./core-b";
import { accountingSpecialismTopics } from "./specialism";
import { accountingLessons } from "./lessons";
import { accountingCoreLessons } from "./lessons-core";

/**
 * Attaches Ascend lessons to their topic by specification reference. Topics
 * without authored lessons keep their revision notes only.
 */
const allLessons = { ...accountingCoreLessons, ...accountingLessons };

const withLessons = (topics) =>
  topics.map((topic) => (allLessons[topic.ref] ? { ...topic, lessons: allLessons[topic.ref] } : topic));

/**
 * T Level Accounting (Pearson, qualification number 610/0007/9).
 *
 * Verified against the Pearson specification Version 1.2 (April 2026, first
 * teaching September 2026) and the Pearson qualification description:
 * core component 50% (two core papers plus the employer-set project),
 * occupational specialism 50% — Assistant Accountant, the only specialism
 * available for this qualification.
 */
export const accounting = {
  slug: "accounting",
  subjectName: "Accounting",
  title: "T Level Technical Qualification in Accounting",
  awardingBody: "Pearson",
  code: "610/0007/9",
  routeArea: "Finance",
  version: "Version 1.2 (April 2026) — first teaching September 2026",
  specUrl: "https://qualifications.pearson.com/en/qualifications/t-levels/accounting.html",
  examSeries: "Summer 2027",
  sortOrder: 31,
  summary:
    "The accounting industry, its regulation and ethics, the fundamentals of financial accounting, and the practical work of an assistant accountant — trial balances, financial statements, performance analysis, tax and audit support, and payroll.",
  contentNote:
    "Written for revision by the Ascend team against the Pearson specification and qualification description. It is not specification wording and not official assessment material. Rates, thresholds and tax bands change: always use the figures supplied in your assessment.",
  // Must match the specialism component name exactly: the student filter
  // compares the topic's component against this list.
  specialisms: ["Assistant Accountant"],
  components: [
    {
      name: "Core component — examined content",
      kind: "core_exam",
      code: "",
      weight: "50% of the qualification",
      description:
        "Core knowledge and understanding across the accounting pathway, assessed by two externally set core papers and the employer-set project. Shared by every student whatever their specialism.",
    },
    {
      name: "Employer-set project",
      kind: "esp",
      code: "",
      description:
        "Employer-set project assessed as part of the core component: research, planning, analysis and presentation applied to an accounting brief.",
    },
    {
      name: "Assistant Accountant",
      kind: "occupational_specialism",
      code: "",
      weight: "50% of the qualification",
      description:
        "The single occupational specialism for this qualification, assessed by a skills-related project covering trial balances, financial statements, performance analysis, tax and audit support, and payroll.",
    },
  ],
  // No dates or durations are invented. Pearson publishes the assessment
  // windows; these entries record the structure only.
  assessments: [
    {
      paper: "Core Paper 1 — knowledge test",
      assessment_type: "core_exam",
      note: "Externally set and marked core paper, taken in the same assessment window as Paper 2. Duration and dates are set by Pearson.",
    },
    {
      paper: "Core Paper 2 — knowledge test",
      assessment_type: "core_exam",
      note: "Externally set and marked core paper. Duration and dates are set by Pearson.",
    },
    {
      paper: "Employer-set project",
      assessment_type: "esp",
      note: "Employer-set project assessing the core skills synoptically. Duration and dates are set by Pearson.",
    },
    {
      paper: "Assistant Accountant — occupational specialism project",
      assessment_type: "other",
      note: "Skills-related project assessing the performance outcomes of the occupational specialism. Duration and dates are set by Pearson.",
    },
  ],
  resources: [
    {
      title: "Pearson T Level Technical Qualification in Accounting — specification (v1.2, April 2026)",
      kind: "specification",
      url: "https://qualifications.pearson.com/content/dam/pdf/TLevels/accounting/2022/specification-and-sample-assessment-materials/acc-specification-2026.pdf",
      note: "The specification for students starting in September 2026. Core content, occupational specialism content, performance outcomes and the command word taxonomy.",
    },
    {
      title: "Pearson qualification page — T Level Accounting (610/0007/9)",
      kind: "guidance",
      url: "https://qualifications.pearson.com/en/qualifications/t-levels/accounting.html",
      note: "Current specification versions by cohort start date, sample assessment materials and teaching resources.",
    },
    {
      title: "T Level support — Accounting",
      kind: "guidance",
      url: "https://support.tlevels.gov.uk/hc/en-gb/articles/4405388530962-Accounting",
      note: "Department for Education guidance on the T Level in Accounting and the Assistant Accountant specialism.",
    },
  ],
  topics: withLessons([...accountingCoreA, ...accountingCoreB, ...accountingSpecialismTopics]),
};