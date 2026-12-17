/**
 * Guards qualification search in the onboarding picker.
 *
 * The picker matched the subject name alone, so a student who typed the course
 * the way their awarding organisation names it — "T Level Management and
 * Administration" — got an empty list and concluded the course was unavailable.
 * It was there all along, recorded as "Management and Administration".
 *
 * These assertions pin the correction: the full qualification name, the subject
 * name, the code and the awarding organisation all find the open course, matching
 * ignores case and stray whitespace, an unavailable or unpublished specification
 * never makes a subject findable, and a query that matches nothing returns
 * nothing rather than falling back to the whole list.
 */
import assert from "node:assert/strict";
import { isSpecSelectable } from "../src/lib/catalogue.js";
import { filterSubjects, matchesSearch, normaliseQuery, subjectSearchText } from "../src/lib/specSearch.js";

const results = [];
const check = (name, fn) => {
  fn();
  results.push(name);
};

/* A slice of the real catalogue: one open T Level, one gated T Level, a subject
   with only a draft specification, and an A Level. */
const subjects = [
  { id: "ma", name: "Management and Administration", qualification_type: "t_level", route_area: "Business and Administration", status: "active" },
  { id: "acc", name: "Accounting", qualification_type: "t_level", route_area: "Finance", status: "active" },
  { id: "sci", name: "Science", qualification_type: "t_level", route_area: "Health and Science", status: "active" },
  { id: "phy", name: "Physics", qualification_type: "a_level", route_area: "Science", status: "active" },
];

const specsBySubject = {
  ma: [
    {
      id: "spec-8715",
      subject_id: "ma",
      subject_name: "Management and Administration",
      qualification_type: "t_level",
      title: "T Level Technical Qualification in Management and Administration",
      code: "8715",
      awarding_body: "City & Guilds",
      verification_status: "published",
      lifecycle: "active",
    },
    {
      id: "spec-8715-draft",
      subject_id: "ma",
      subject_name: "Management and Administration",
      qualification_type: "t_level",
      title: "Management and Administration (next version)",
      code: "8715-DRAFT",
      awarding_body: "City & Guilds",
      verification_status: "draft_created",
      lifecycle: "active",
    },
  ],
  acc: [
    {
      id: "spec-610",
      subject_id: "acc",
      subject_name: "Accounting",
      qualification_type: "t_level",
      title: "T Level Technical Qualification in Accounting",
      code: "610/0007/9",
      awarding_body: "Pearson",
      verification_status: "published",
      lifecycle: "active",
    },
  ],
  sci: [
    {
      id: "spec-sci",
      subject_id: "sci",
      subject_name: "Science",
      qualification_type: "t_level",
      title: "T Level Technical Qualification in Science",
      code: "603/6989/9",
      awarding_body: "NCFE",
      verification_status: "draft_created",
      lifecycle: "active",
    },
  ],
  phy: [
    {
      id: "spec-7408",
      subject_id: "phy",
      subject_name: "Physics",
      qualification_type: "a_level",
      title: "A Level Physics",
      code: "7408",
      awarding_body: "AQA",
      verification_status: "published",
      lifecycle: "active",
    },
  ],
};

/** Subject ids the picker would show, using the app's own availability rules. */
const pick = (search, qualificationType = "t_level") =>
  filterSubjects({ subjects, specsBySubject, qualificationType, search, isSelectable: isSpecSelectable }).map((s) => s.id);

/* 1. The four queries that failed or needed to keep working. */
{
  check("full qualification name finds the open course", () => assert.deepEqual(pick("T Level Management and Administration"), ["ma"]));
  check("subject name finds the open course", () => assert.deepEqual(pick("Management and Administration"), ["ma"]));
  check("qualification code finds the open course", () => assert.deepEqual(pick("8715"), ["ma"]));
  check("awarding organisation finds the open course", () => assert.deepEqual(pick("City & Guilds"), ["ma"]));
  check("full official specification title finds the open course", () =>
    assert.deepEqual(pick("T Level Technical Qualification in Management and Administration"), ["ma"]));
}

/* 2. Case and whitespace never matter. */
{
  check("query is case-insensitive", () => assert.deepEqual(pick("t level management and administration"), ["ma"]));
  check("shouting still matches", () => assert.deepEqual(pick("CITY & GUILDS"), ["ma"]));
  check("extra and uneven whitespace still matches", () =>
    assert.deepEqual(pick("   t   LEVEL   management  and   administration  "), ["ma"]));
  check("a partial word still matches", () => assert.deepEqual(pick("manag"), ["ma"]));
  check("the qualification label alone matches", () => assert.deepEqual(pick("t level"), ["ma"]));
  check("the route still matches, as it did before", () => assert.deepEqual(pick("business and administration"), ["ma"]));
}

/* 3. An empty query lists everything open, exactly as before. */
{
  check("empty query lists the open courses", () => assert.deepEqual(pick(""), ["ma"]));
  check("whitespace-only query lists the open courses", () => assert.deepEqual(pick("   "), ["ma"]));
}

/* 4. Eligibility is never widened by a search. */
{
  check("a gated course is not surfaced by its code", () => assert.deepEqual(pick("610/0007/9"), []));
  check("a gated course is not surfaced by its awarding organisation", () => assert.deepEqual(pick("Pearson"), []));
  check("a gated course is not surfaced by its name", () => assert.deepEqual(pick("Accounting"), []));
  check("a draft specification's code never matches", () => assert.deepEqual(pick("8715-DRAFT"), []));
  check("a subject with only a draft specification never appears", () => assert.deepEqual(pick("Science"), []));
  check("a subject with only a draft specification is absent from the empty query", () =>
    assert.equal(pick("").includes("sci"), false));
}

/* 5. No results stay no results. */
{
  check("an unknown course returns nothing", () => assert.deepEqual(pick("Quantum Mechanics"), []));
  check("an unknown code returns nothing", () => assert.deepEqual(pick("9999"), []));
  check("an unknown awarding organisation returns nothing", () => assert.deepEqual(pick("WJEC"), []));
  check("a word from another tab returns nothing", () => assert.deepEqual(pick("Physics"), []));
  check("a different qualification type is never returned", () =>
    assert.deepEqual(
      filterSubjects({ subjects, specsBySubject, qualificationType: "t_level", search: "physics", isSelectable: () => true }).map((s) => s.id),
      [],
    ));
}

/* 6. The matching primitives behave as documented. */
{
  check("normaliseQuery lower-cases and collapses whitespace", () => assert.equal(normaliseQuery("  City   &  Guilds "), "city & guilds"));
  check("an empty query matches any haystack", () => assert.equal(matchesSearch("anything", ""), true));
  check("every token must appear", () => assert.equal(matchesSearch("management and administration", "management administration"), true));
  check("one unmatched token excludes the subject", () => assert.equal(matchesSearch("management", "management accounting"), false));
  check("matching is case-insensitive", () => assert.equal(matchesSearch("City & Guilds", "city & guilds"), true));
  check("search text carries the code and awarding body", () => {
    const text = subjectSearchText(subjects[0], [specsBySubject.ma[0]]);
    assert.equal(text.includes("8715"), true);
    assert.equal(text.includes("city & guilds"), true);
    assert.equal(text.includes("t level"), true);
  });
}

console.log(results.map((name) => `PASS  ${name}`).join("\n"));
console.log(`\n${results.length} checks passed`);