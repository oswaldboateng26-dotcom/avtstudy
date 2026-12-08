import { unitMeta, businessTopics } from "./topics";
import { businessLessons } from "./lessons";

/**
 * Pearson BTEC Level 3 National in Business.
 *
 * Same course shape as every other course, so the generic importer loads it
 * idempotently. Lessons are attached by unit reference: a unit without authored
 * lessons keeps its revision notes only, so nothing is presented as a lesson
 * before it has been written.
 */
const withLessons = (topics) =>
  topics.map((topic) => (businessLessons[topic.ref] ? { ...topic, lessons: businessLessons[topic.ref] } : topic));

export const btecBusiness = {
  ...unitMeta,
  routeArea: "Business and Enterprise",
  examSeries: "Summer 2027",
  sortOrder: 40,
  components: [
    {
      name: "Mandatory units",
      code: "",
      kind: "exam",
      description:
        "Units every learner takes: Unit 1 Exploring Business, Unit 2 Developing a Marketing Campaign and Unit 3 Personal and Business Finance. Units 1 and 3 are externally examined; Unit 2 is a supervised set task.",
    },
    {
      name: "Optional units",
      kind: "other",
      code: "",
      description:
        "Units chosen to suit the pathway, e.g. Unit 5 International Business, Unit 6 Principles of Management and Unit 8 Recruitment and Selection, each assessed by an assignment set in the assignment brief.",
    },
  ],
  // Assessment structure only. No dates are recorded, because Pearson has not
  // published the series timetable for this cohort.
  assessments: [
    {
      paper: "Unit 1 — Exploring Business (external examination)",
      assessment_type: "written_exam",
      duration_minutes: 90,
      note: "Externally set and marked examination, sat under supervised conditions.",
    },
    {
      paper: "Unit 2 — Developing a Marketing Campaign (supervised set task)",
      assessment_type: "other",
      duration_minutes: 1080,
      note: "A supervised set task completed over a defined period using pre-release material, externally marked.",
    },
    {
      paper: "Unit 3 — Personal and Business Finance (external examination)",
      assessment_type: "written_exam",
      duration_minutes: 120,
      note: "Externally set and marked examination with calculations, sat under supervised conditions.",
    },
  ],
  resources: [
    {
      title: "Pearson BTEC Level 3 National in Business — qualification page",
      kind: "specification",
      url: "https://qualifications.pearson.com/en/qualifications/btec-nationals/business-2016.html",
      note: "Official Pearson page. Unit specifications, sample assessment materials and the assignment briefs are under the course materials tabs.",
    },
    {
      title: "Pearson BTEC Level 3 National in Business — specification",
      kind: "guidance",
      url: "https://qualifications.pearson.com/content/dam/pdf/BTEC-Nationals/business/2016/specification-and-sample-assessments/btec-l3-nationals-business-spec.pdf",
      note: "The specification is the source of truth for unit content and assessment.",
    },
  ],
  topics: withLessons(businessTopics),
};