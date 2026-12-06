import { coreMeta, coreTopics } from "./core";
import { coreTopics2 } from "./core2";
import { specialismTopics, specialisms } from "./specialisms";

/**
 * T Level Management and Administration (City & Guilds 8715).
 * One course object, in the same shape every T Level course will use, so the
 * generic importer can load it idempotently.
 */
export const managementAndAdministration = {
  ...coreMeta,
  examSeries: "Summer 2027",
  specialisms,
  components: [
    {
      name: "Core component — examined content",
      code: "8715-30",
      kind: "core_exam",
      description:
        "Core knowledge and skills, assessed by externally set knowledge tests and the employer-set project. Shared by every learner whatever specialism is chosen.",
    },
    {
      name: "Employer-set project",
      code: "",
      kind: "esp",
      description: "Industry-set project, externally assessed as part of the core component.",
    },
    {
      name: "Business support",
      kind: "occupational_specialism",
      code: "",
      description: "Occupational specialism: administrative systems, records, meetings and customer support.",
    },
    {
      name: "Business improvement",
      kind: "occupational_specialism",
      code: "8715-31",
      description: "Occupational specialism: analysing processes and delivering measurable improvement.",
    },
    {
      name: "Team leadership and management",
      kind: "occupational_specialism",
      code: "8715-32",
      description: "Occupational specialism: leading, delegating and developing a team.",
    },
  ],
  assessments: [
    {
      paper: "Core component — knowledge tests",
      assessment_type: "core_exam",
      note: "Externally assessed knowledge tests covering the core content. Dates are set by the awarding organisation.",
    },
    {
      paper: "Employer-set project",
      assessment_type: "esp",
      description: "Industry-set project assessed as part of the core component.",
    },
    {
      paper: "Occupational specialism assessment",
      assessment_type: "other",
      note: "Externally assessed synoptic assessment of the chosen occupational specialism.",
    },
  ],
  resources: [
    {
      title: "City & Guilds 8715 — T Level Technical Qualification in Management and Administration",
      kind: "specification",
      url: "https://www.cityandguilds.com/qualifications-and-apprenticeships/business-skills/business-admin-and-public-services/8715-t-level-technical-qualification-in-management-and-administration",
      note: "Official qualification page. The technical qualification specification (v1.5) is under the Documents tab.",
    },
    {
      title: "T Level Management and Administration — subject and core content",
      kind: "guidance",
      url: "https://www.tlevels.gov.uk/students/subjects/management-administration",
      note: "Department for Education overview of the core content and the occupational specialisms.",
    },
  ],
  topics: [...coreTopics, ...coreTopics2, ...specialismTopics],
};