import { coreMeta, coreTopics } from "./core";
import { coreTopics2 } from "./core2";
import { coreTopics3 } from "./finance";
import { specialismTopics, specialisms } from "./specialisms";
import { lessonsByRef } from "./lessons";
import { projectLessons } from "./lessons-core-projects";
import { peopleLessons } from "./lessons-core-people";
import { people3Lessons } from "./people3";
import { businessContext3Lessons } from "./business-context3";
import { qualityFinanceLessons } from "./quality-finance-lessons";
import { projectCompletionLessons } from "./project-completion-lessons";
import { projectFinanceLessons } from "./lessons-project-finance";
import { specialismLessons } from "./lessons-specialisms";
import { businessBehavioursTopic } from "./business-behaviours";

/**
 * All Ascend lessons for this course, keyed by specification reference.
 *
 * References follow the six official City & Guilds v1.5 core themes
 * (Business Context, People, Quality Compliance, Project, Change Management, Business Behaviours)
 * with a sequence number for the second topic inside a theme. The number is
 * this course's ordering within the theme, not an official sub-reference: the
 * specification's own sub-headings have not been verified. The two "Core —"
 * topic references are retained for continuity with existing content and are
 * now explicitly mapped to the official core criteria they teach.
 * Core content is taught in the examined core lessons; each occupational
 * specialism has its own lessons so specialism teaching stays separate.
 */
const allLessons = {
  ...lessonsByRef,
  ...businessContext3Lessons,
  ...projectLessons,
  ...peopleLessons,
  ...people3Lessons,
  ...projectFinanceLessons,
  ...specialismLessons,
  ...qualityFinanceLessons,
  ...projectCompletionLessons,
  "Quality Compliance 2": [
    ...(peopleLessons["Quality Compliance 2"] ?? []),
    ...(qualityFinanceLessons["Quality Compliance 2"] ?? []),
  ],
  "Core — Finance for business managers": [
    ...(projectFinanceLessons["Core — Finance for business managers"] ?? []),
    ...(qualityFinanceLessons["Core — Finance for business managers"] ?? []),
  ],
  "Change Management 1": [
    ...(projectLessons["Change Management 1"] ?? []),
    ...(projectCompletionLessons["Change Management 1"] ?? []),
  ],
  "Project 1": [
    ...(projectLessons["Project 1"] ?? []),
    ...(projectCompletionLessons["Project 1"] ?? []),
  ],
  "Employer-set project": [
    ...(projectFinanceLessons["Employer-set project"] ?? []),
    ...(projectCompletionLessons["Employer-set project"] ?? []),
  ],
};

/**
 * Attaches Ascend lessons to their topic by specification reference. Topics
 * without authored lessons keep their revision notes only, so nothing is
 * presented as a lesson until it has been written.
 */
const withLessons = (topics) =>
  topics.map((topic) => (allLessons[topic.ref] ? { ...topic, lessons: allLessons[topic.ref] } : topic));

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
      // Verified against the City & Guilds qualification page: 8715-33.
      // Without it here a re-import would blank the stored code.
      code: "8715-33",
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
  // Verified against specification v1.5 and the City & Guilds introduction
  // document: the core is assessed by TWO knowledge-test papers (100 marks,
  // 2.5 hours each, 30% of the core grade each) plus the employer-set project
  // (100 marks, 25 hours, 40% of the core grade). Dates are never invented.
  assessments: [
    {
      // The paper name must match the stored ExamEntry exactly: the importer
      // treats any name it does not recognise as stale and deletes it, which
      // would take the confirmed Summer 2027 dates with it.
      paper: "Core: Exam paper 1",
      assessment_type: "core_exam",
      duration_minutes: 150,
      note: "100 marks, 2.5 hours, 30% of the core grade. Externally set and marked; sat in the same assessment window as Paper 2.",
    },
    {
      paper: "Core: Exam paper 2",
      assessment_type: "core_exam",
      duration_minutes: 150,
      note: "100 marks, 2.5 hours, 30% of the core grade. Externally set and marked.",
    },
    {
      paper: "Employer-set project",
      assessment_type: "esp",
      duration_minutes: 1500,
      note: "100 marks, 25 hours, 40% of the core grade. Externally set, marked and moderated.",
    },
    {
      paper: "Occupational specialism — practical assignment",
      assessment_type: "other",
      duration_minutes: 1920,
      note: "60 marks, 32 hours. Externally set, marked and moderated, mapped to the performance outcomes of the chosen specialism.",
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
  topics: withLessons([...coreTopics, ...coreTopics2, ...coreTopics3, ...specialismTopics, businessBehavioursTopic]),
};