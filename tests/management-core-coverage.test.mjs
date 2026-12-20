import assert from "node:assert/strict";
import { coreCriteria, coverageMappings } from "../src/lib/content/tlevel-management/criteria.js";
import { coreTopics } from "../src/lib/content/tlevel-management/core.js";
import { coreTopics2 } from "../src/lib/content/tlevel-management/core2.js";
import { coreTopics3 } from "../src/lib/content/tlevel-management/finance.js";
import { lessonsByRef } from "../src/lib/content/tlevel-management/lessons.js";
import { projectLessons } from "../src/lib/content/tlevel-management/lessons-core-projects.js";
import { peopleLessons } from "../src/lib/content/tlevel-management/lessons-core-people.js";
import { projectFinanceLessons } from "../src/lib/content/tlevel-management/lessons-project-finance.js";
import { businessBehavioursTopic } from "../src/lib/content/tlevel-management/business-behaviours.js";
import { criterionStatus, coverageTargets, validateStagedRows } from "../src/lib/criterionCoverage.js";

const criteriaByRef = Object.fromEntries(coreCriteria.map((criterion) => [criterion.ref, criterion]));
const lessonsByTopic = {
  ...lessonsByRef,
  ...projectLessons,
  ...peopleLessons,
  ...projectFinanceLessons,
  [businessBehavioursTopic.ref]: businessBehavioursTopic.lessons,
};
const topics = [...coreTopics, ...coreTopics2, ...coreTopics3, businessBehavioursTopic];
const topicRefs = new Set(topics.map((topic) => topic.ref));

assert.equal(coverageMappings.length, 8);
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

const expectedStatuses = { "1.2": "partial", "1.10": "partial", "3.1": "partial", "5.1": "partial", "7.1": "complete", "7.2": "complete", "7.3": "complete", "7.4": "complete" };
for (const mapping of coverageMappings) {
  assert.equal(
    criterionStatus(criteriaByRef[mapping.criterion_ref], [mapping]).status,
    expectedStatuses[mapping.criterion_ref],
    `Unexpected computed status for ${mapping.criterion_ref}`,
  );
}

const result = validateStagedRows(coverageMappings, criteriaByRef);
assert.equal(result.ok, true, result.problems.join("; "));

console.log("PASS  seven evidence mappings point to real core teaching and activities");
console.log("PASS  every official target is explicitly covered or recorded as missing");
console.log("PASS  four criteria remain honestly partial; four Business Behaviours criteria remain complete");
console.log("PASS  staged mappings pass canonical validation");
