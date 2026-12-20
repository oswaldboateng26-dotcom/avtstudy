import assert from "node:assert/strict";
import { coreCriteria, coverageMappings } from "../src/lib/content/tlevel-management/criteria.js";
import { businessBehavioursTopic } from "../src/lib/content/tlevel-management/business-behaviours.js";
import { criterionStatus, validateStagedRows } from "../src/lib/criterionCoverage.js";

const criteriaByRef = Object.fromEntries(coreCriteria.map((criterion) => [criterion.ref, criterion]));
const lessonsByKey = Object.fromEntries(businessBehavioursTopic.lessons.map((lesson) => [lesson.key, lesson]));
const businessBehaviourMappings = coverageMappings.filter((row) => row.topic_ref === businessBehavioursTopic.ref && row.criterion_ref.startsWith("7."));

assert.deepEqual(businessBehaviourMappings.map((row) => row.criterion_ref), ["7.1", "7.2", "7.3", "7.4"]);
assert.equal(new Set(businessBehaviourMappings.map((row) => row.criterion_ref)).size, 4);

for (const mapping of businessBehaviourMappings) {
  const criterion = criteriaByRef[mapping.criterion_ref];
  const lesson = lessonsByKey[mapping.lesson_key];
  assert.ok(criterion, `Unknown criterion ${mapping.criterion_ref}`);
  assert.ok(lesson, `Unknown lesson ${mapping.lesson_key}`);
  assert.equal(mapping.topic_ref, businessBehavioursTopic.ref);
  assert.equal(mapping.spec_version, criterion.spec_version);
  assert.equal(mapping.evidence_section, "understand");
  assert.equal(mapping.activity, "practise");
  assert.ok(lesson.understand.length > 1000);
  assert.ok(lesson.practise.length > 100);
  assert.ok(lesson.check.length >= 3);
  assert.deepEqual([...mapping.range_covered, ...mapping.range_missing].sort(), [...criterion.range].sort());
  assert.deepEqual(mapping.range_missing, []);
  assert.equal(criterionStatus(criterion, [mapping]).status, "complete");
}

const result = validateStagedRows(businessBehaviourMappings, criteriaByRef);
assert.equal(result.ok, true, result.problems.join("; "));
console.log("PASS  four Business Behaviours criteria map to the correct lessons");
console.log("PASS  every official Range entry is explicitly accounted for");
console.log("PASS  each mapping has teaching evidence, a learner activity and a verification date");
console.log("PASS  all four criteria compute as complete from their evidence rows");
console.log("PASS  staged mappings pass canonical validation");
