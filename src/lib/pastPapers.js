/**
 * Real, official past and specimen papers. Every link points at the awarding
 * organisation's own publication — nothing is hosted or reproduced here.
 */
const CAG = "https://www.cityandguilds.com/-/media/productdocuments/business_skills/business_admin_and_public_services/8715/assessment-materials/8715-30-core/sample-core-exam";
const PEARSON =
  "https://qualifications.pearson.com/content/dam/pdf/campaigns/t-Level-support-materials/wave-3-t-levels-in-finance-and-accounting/core-assessments/Accounting";

export const PAST_PAPERS = {
  management: [
    {
      title: "Core exam — sample paper 1",
      code: "8715-031",
      series: "Sample assessment material",
      minutes: 150,
      url: `${CAG}/m-and-a-core-exam-question-paper-1-v3,-d-,0-pdf.pdf`,
      note: "City & Guilds' own sample core examination. Section A short answer, Section B extended response.",
    },
    {
      title: "Core exam — sample paper 2",
      code: "8715-032",
      series: "Sample assessment material",
      minutes: 150,
      url: `${CAG}/m-and-a-core-exam-question-paper-2-v3,-d-,0-pdf.pdf`,
      note: "The second sample core paper. Use it as a timed mock once you have worked through the first.",
    },
    {
      title: "Assessment materials and examiner reports",
      series: "City & Guilds resource hub",
      url: "https://www.cityandguilds.com/qualifications-and-apprenticeships/business-skills/business-admin-and-public-services/8715-management-and-administration",
      note: "Mark schemes, examiner reports and grade exemplification live here, published by City & Guilds.",
    },
  ],
  accounting: [
    {
      title: "Paper 1 — specimen question paper",
      code: "Paper 1",
      series: "Specimen assessment material",
      minutes: 150,
      url: `${PEARSON}/accounting1.pdf`,
      note: "Pearson's specimen Paper 1 for first teaching September 2022.",
    },
    {
      title: "Paper 2 — specimen question paper",
      code: "Paper 2",
      series: "Specimen assessment material",
      minutes: 150,
      url: `${PEARSON}/accounting2.pdf`,
      note: "Pearson's specimen Paper 2. Both papers are 2 hours 30 minutes.",
    },
    {
      title: "Course materials and mark schemes",
      series: "Pearson qualification page",
      url: "https://qualifications.pearson.com/en/qualifications/t-levels/accounting.coursematerials.html",
      note: "Specimen mark schemes and examiner materials are published on Pearson's own course page.",
    },
  ],
};

/** The papers that belong to one enrolment's specification. */
export function pastPapersFor(enrolment) {
  if (!enrolment) return [];
  const code = String(enrolment.spec_code || "");
  const name = `${enrolment.subject_name || ""} ${enrolment.spec_title || ""}`.toLowerCase();
  if (code.startsWith("8715") || name.includes("management and administration")) return PAST_PAPERS.management;
  if (name.includes("accounting")) return PAST_PAPERS.accounting;
  return [];
}