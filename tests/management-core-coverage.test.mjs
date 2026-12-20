import assert from "node:assert/strict";
import { coreCriteria, coverageMappings } from "../src/lib/content/tlevel-management/criteria.js";
import { coreMeta, coreTopics } from "../src/lib/content/tlevel-management/core.js";
import { coreTopics2 } from "../src/lib/content/tlevel-management/core2.js";
import { coreTopics3 } from "../src/lib/content/tlevel-management/finance.js";
import { lessonsByRef } from "../src/lib/content/tlevel-management/lessons.js";
import { projectLessons } from "../src/lib/content/tlevel-management/lessons-core-projects.js";
import { peopleLessons } from "../src/lib/content/tlevel-management/lessons-core-people.js";
import { people3Lessons } from "../src/lib/content/tlevel-management/people3.js";
import { businessContext3Lessons } from "../src/lib/content/tlevel-management/business-context3.js";
import { qualityFinanceLessons } from "../src/lib/content/tlevel-management/quality-finance-lessons.js";
import { projectCompletionLessons } from "../src/lib/content/tlevel-management/project-completion-lessons.js";
import { projectFinanceLessons } from "../src/lib/content/tlevel-management/lessons-project-finance.js";
import { businessBehavioursTopic } from "../src/lib/content/tlevel-management/business-behaviours.js";
import { criterionStatus, coverageTargets, validateStagedRows } from "../src/lib/criterionCoverage.js";

const criteriaByRef = Object.fromEntries(coreCriteria.map((criterion) => [criterion.ref, criterion]));
const lessonsByTopic = {
  ...lessonsByRef,
  ...projectLessons,
  ...peopleLessons,
  ...people3Lessons,
  ...businessContext3Lessons,
  ...projectFinanceLessons,
  ...qualityFinanceLessons,
  ...projectCompletionLessons,
  "Quality Compliance 2": [...(peopleLessons["Quality Compliance 2"] ?? []), ...(qualityFinanceLessons["Quality Compliance 2"] ?? [])],
  "Core — Finance for business managers": [...(projectFinanceLessons["Core — Finance for business managers"] ?? []), ...(qualityFinanceLessons["Core — Finance for business managers"] ?? [])],
  "Change Management 1": [...(projectLessons["Change Management 1"] ?? []), ...(projectCompletionLessons["Change Management 1"] ?? [])],
  "Project 1": [...(projectLessons["Project 1"] ?? []), ...(projectCompletionLessons["Project 1"] ?? [])],
  "Employer-set project": [...(projectFinanceLessons["Employer-set project"] ?? []), ...(projectCompletionLessons["Employer-set project"] ?? [])],
  [businessBehavioursTopic.ref]: businessBehavioursTopic.lessons,
};
const topics = [...coreTopics, ...coreTopics2, ...coreTopics3, businessBehavioursTopic];
const topicRefs = new Set(topics.map((topic) => topic.ref));

const allCoreAndProjectTopics = [...coreTopics, ...coreTopics2, ...coreTopics3, businessBehavioursTopic];
const allCoreAndProjectLessons = allCoreAndProjectTopics.flatMap((topic) =>
  (lessonsByTopic[topic.ref] || []).map((lesson) => ({ ...lesson, topicRef: topic.ref })),
);
assert.equal(allCoreAndProjectTopics.length, 14, "The core and employer-set project preparation should have fourteen topics");
assert.equal(allCoreAndProjectLessons.length, 44, "All authored core and project-preparation lessons should be present");
assert.match(coreMeta.contentNote, /all 38 core criteria/);
assert.doesNotMatch(coreMeta.contentNote, /Not every section is fully covered yet/);

for (const lesson of allCoreAndProjectLessons) {
  assert.ok(lesson.key && lesson.title && lesson.objective, `Missing lesson identity or objective: ${lesson.topicRef}/${lesson.key}`);
  assert.ok(lesson.minutes >= 5 && lesson.minutes <= 60, `Invalid duration: ${lesson.topicRef}/${lesson.key}`);
  assert.ok(lesson.understand.length >= 500, `Teaching explanation too short: ${lesson.topicRef}/${lesson.key}`);
  assert.ok(lesson.example.length >= 100, `Worked example too short: ${lesson.topicRef}/${lesson.key}`);
  assert.ok(lesson.practise.length >= 100, `Practice activity too short: ${lesson.topicRef}/${lesson.key}`);
  assert.match(lesson.practise, /\*\*Model answers?\*\*/i, `Missing model answer: ${lesson.topicRef}/${lesson.key}`);
  assert.ok(lesson.check.length >= 3, `Fewer than three knowledge checks: ${lesson.topicRef}/${lesson.key}`);
  assert.ok(lesson.recap.length >= 3, `Fewer than three recap points: ${lesson.topicRef}/${lesson.key}`);
  for (const [index, question] of lesson.check.entries()) {
    assert.ok(question.prompt, `Missing question prompt: ${lesson.topicRef}/${lesson.key}/${index}`);
    assert.ok(question.options.length >= 3, `Too few answer options: ${lesson.topicRef}/${lesson.key}/${index}`);
    assert.ok(question.answer && question.options.includes(question.answer), `Answer does not match an option: ${lesson.topicRef}/${lesson.key}/${index}`);
    assert.ok(question.feedback, `Missing explanatory feedback: ${lesson.topicRef}/${lesson.key}/${index}`);
  }
}

assert.equal(allCoreAndProjectLessons.reduce((total, lesson) => total + lesson.check.length, 0), 160);

assert.equal(coverageMappings.length, 38);
assert.equal(new Set(coverageMappings.map((row) => row.criterion_ref)).size, coverageMappings.length);

for (const mapping of coverageMappings) {
  const criterion = criteriaByRef[mapping.criterion_ref];
  assert.ok(criterion, `Unknown criterion ${mapping.criterion_ref}`);
  assert.ok(topicRefs.has(mapping.topic_ref), `Unknown topic ${mapping.topic_ref}`);
  const lesson = (lessonsByTopic[mapping.topic_ref] || []).find((item) => item.key === mapping.lesson_key);
  assert.ok(lesson, `Unknown lesson ${mapping.topic_ref}/${mapping.lesson_key}`);
  assert.equal(mapping.qualification_scope, "core");
  assert.equal(mapping.content_origin, "official");
  assert.equal(mapping.evidence_section, "understand");
  assert.equal(mapping.activity, "practise");
  assert.ok(mapping.evidence.length > 40);
  assert.ok(lesson.understand.length > 500);
  assert.ok(lesson.practise.length > 100);
  assert.ok(lesson.check.length >= 3);

  const targets = coverageTargets(criterion);
  const accounted = [...mapping.range_covered, ...mapping.range_missing];
  assert.equal(new Set(accounted).size, accounted.length, `Duplicate target on ${mapping.criterion_ref}`);
  assert.deepEqual([...accounted].sort(), [...targets].sort(), `Unaccounted or non-canonical target on ${mapping.criterion_ref}`);
  assert.equal(mapping.spec_version, criterion.spec_version);
  assert.equal(mapping.last_verified, "2026-12-20");
}

const expectedStatuses = { "1.1": "complete", "1.2": "complete", "1.3": "complete", "1.4": "complete", "1.5": "complete", "1.6": "complete", "1.7": "complete", "1.8": "complete", "1.9": "complete", "1.10": "complete", "1.11": "complete", "2.1": "complete", "2.2": "complete", "2.3": "complete", "2.4": "complete", "2.5": "complete", "2.6": "complete", "2.7": "complete", "3.1": "complete", "3.2": "complete", "3.3": "complete", "4.1": "complete", "4.2": "complete", "4.3": "complete", "4.4": "complete", "4.5": "complete", "5.1": "complete", "5.2": "complete", "6.1": "complete", "6.2": "complete", "6.3": "complete", "6.4": "complete", "6.5": "complete", "6.6": "complete", "7.1": "complete", "7.2": "complete", "7.3": "complete", "7.4": "complete" };
for (const mapping of coverageMappings) {
  assert.equal(
    criterionStatus(criteriaByRef[mapping.criterion_ref], [mapping]).status,
    expectedStatuses[mapping.criterion_ref],
    `Unexpected computed status for ${mapping.criterion_ref}`,
  );
}

const peopleLaw = people3Lessons["People 3"][1];
const peopleRecruitment = people3Lessons["People 3"][2];
assert.match(peopleLaw.understand, /Equality Act 2010/);
assert.match(peopleLaw.understand, /1 January 2027/);
assert.match(peopleLaw.understand, /National Minimum Wage/);
assert.match(peopleLaw.understand, /employee lifecycle/i);
assert.match(peopleRecruitment.understand, /Recruitment channels/);
assert.match(peopleRecruitment.understand, /employment status/i);
assert.match(peopleRecruitment.practise, /person specification/i);
const peopleEdi = people3Lessons["People 3"][3];
const peopleWellbeing = people3Lessons["People 3"][4];
const peopleDevelopment = people3Lessons["People 3"][5];
const peopleTeams = people3Lessons["People 3"][6];
assert.match(peopleEdi.understand, /nine characteristics/);
assert.match(peopleEdi.understand, /groupthink/);
assert.match(peopleWellbeing.understand, /Employee Assistance Programme/);
assert.match(peopleWellbeing.understand, /Demands.*Control.*Support/s);
assert.match(peopleDevelopment.understand, /SMART/);
assert.match(peopleDevelopment.understand, /employee voice/i);
assert.match(peopleTeams.understand, /Belbin/);
assert.match(peopleTeams.understand, /recorded minutes/i);

const businessContextLessons = businessContext3Lessons["Business Context 3"];
assert.equal(businessContextLessons.length, 6);
assert.match(businessContextLessons[0].understand, /Regional environment/);
assert.match(businessContextLessons[1].understand, /circular economy/);
assert.match(businessContextLessons[2].understand, /Community Interest Company/);
assert.match(businessContextLessons[3].understand, /RAG rating/);
assert.match(businessContextLessons[4].understand, /Data Protection Impact Assessment/);
assert.match(businessContextLessons[5].understand, /artificial intelligence/);
assert.match(lessonsByTopic["Business Context 2"][0].understand, /stakeholder requirements statement/i);
assert.match(lessonsByTopic["Business Context 2"][0].understand, /appointed board/i);
assert.match(lessonsByTopic["People 1"][0].understand, /press releases/i);
const qualityFinance = qualityFinanceLessons;
assert.equal(qualityFinance["Quality Compliance 2"].length, 2);
assert.equal(qualityFinance["Core — Finance for business managers"].length, 5);
assert.match(qualityFinance["Quality Compliance 2"][0].understand, /ISO 9001/);
assert.match(qualityFinance["Quality Compliance 2"][1].understand, /unannounced/);
assert.match(qualityFinance["Core — Finance for business managers"][0].understand, /Break-even units/);
assert.match(qualityFinance["Core — Finance for business managers"][1].understand, /cash-flow report/);
assert.match(qualityFinance["Core — Finance for business managers"][2].understand, /Cash advance/);
assert.match(qualityFinance["Core — Finance for business managers"][3].understand, /employer pension contributions/);
assert.match(qualityFinance["Core — Finance for business managers"][4].understand, /double-entry bookkeeping/);
assert.equal(projectCompletionLessons["Change Management 1"].length, 3);
assert.equal(projectCompletionLessons["Project 1"].length, 2);
assert.equal(projectCompletionLessons["Employer-set project"].length, 1);
assert.match(projectCompletionLessons["Change Management 1"][0].understand, /PESTLE/);
assert.match(projectCompletionLessons["Change Management 1"][1].understand, /Kaizen/);
assert.match(projectCompletionLessons["Change Management 1"][2].understand, /ADKAR/);
assert.match(projectCompletionLessons["Project 1"][0].understand, /Six Sigma/);
assert.match(projectCompletionLessons["Project 1"][1].understand, /PERT network/);
assert.match(projectCompletionLessons["Employer-set project"][0].understand, /decision matrix/);

const result = validateStagedRows(coverageMappings, criteriaByRef);
assert.equal(result.ok, true, result.problems.join("; "));

console.log("PASS  thirty-eight evidence mappings point to real core teaching and activities");
console.log("PASS  every official target is explicitly covered or recorded as missing");
console.log("PASS  all thirty-eight mapped criteria are complete against their canonical targets");
console.log("PASS  staged mappings pass canonical validation");
