# Phase 2 — Management and Administration lesson visual integration

**Course:** T Level Management and Administration, City & Guilds 8715 (specification v1.5)
**Scope:** all 20 topics and all 50 lessons
**Status:** visuals declared and wired for all 50 lessons. Not published. Two verification columns remain open and are marked honestly below.

---

## How the integration works

A lesson's teaching text is stored on the topic record, so a diagram is **not** written into that stored text. Each visual is declared in `src/lib/lessonVisuals/` against the topic's specification reference and the lesson key, and the lesson player renders it beside the teaching for that step:

```
"Change Management 1|l1": [ { type: "stage-flow", … }, { type: "stage-order", … } ]
```

That means:

- no stored lesson text, knowledge check, practise activity, lesson key or topic id is changed;
- no student record, progress row or completion count is touched, and completion tracking is unchanged;
- a lesson can be given a diagram, or have one changed, without a content migration;
- the same 21 primitives serve every lesson: `stage-flow`, `quadrant`, `tree`, `comparison-grid`, `chart`, `ladder`, `cycle`, `swimlane`, `artefact`, and the interactive `place-on-grid`, `stage-order`, `sorter`, `analysis-builder`, `process-stepper`, `model-selector`, `t-account`, `dashboard-reader` plus the four finance calculators.

A visual that names a primitive the player does not have renders a visible note instead of a blank space.

**Totals:** 50 lessons · 91 visuals · 20 interactive · 71 static.

---

## The live checklist

`Integrated` means the visual is declared, the type is wired, and the topic reference and lesson key are checked against the real course content by `tests/lesson-visuals.test.mjs`.
`Browser` means the visual was seen rendering inside the student-facing lesson page at that viewport.
`Accuracy` means the model or figures were checked against the specification-aligned audit and, for finance, against hand-worked figures.

| # | Topic | Lesson | Visuals | Int. | Integrated | Browser | Accuracy |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Business Context 1 | l1 Purpose and ownership | comparison-grid, tree | — | ✓ | pending | model checked |
| 2 | Business Context 1 | l2 Structure and culture | comparison-grid (Handy) | — | ✓ | pending | model checked |
| 3 | Business Context 2 | l1 Mapping stakeholders | quadrant, place-on-grid | 1 | ✓ | pending | model checked |
| 4 | Business Context 3 | l1 Sectors | comparison-grid | — | ✓ | pending | model checked |
| 5 | Business Context 3 | l2 CSR | ladder | — | ✓ | pending | model checked |
| 6 | Business Context 3 | l3 Legal form and structure | tree | — | ✓ | pending | model checked |
| 7 | Business Context 3 | l4 Objectives and KPIs | tree, dashboard-reader | 1 | ✓ | pending | model checked |
| 8 | Business Context 3 | l5 Legislation and regulation | comparison-grid | — | ✓ | pending | model checked |
| 9 | Business Context 3 | l6 Digital technologies | comparison-grid | — | ✓ | pending | model checked |
| 10 | Project 1 | l1 Planning a project | tree (WBS), chart | — | ✓ | pending | model checked |
| 11 | Project 1 | l2 Risk | quadrant, place-on-grid, artefact | 1 | ✓ | pending | model checked |
| 12 | Project 1 | l3 Methodologies | comparison-grid, cycle, stage-flow | — | ✓ | pending | model checked |
| 13 | Project 1 | l4 Scheduling and resources | chart, swimlane | — | ✓ | pending | model checked |
| 14 | Change Management 1 | l1 Lewin and Kotter | stage-flow, stage-order | 1 | ✓ | **desktop + 390 px** | model checked |
| 15 | Change Management 1 | l2 SWOT and PESTLE | quadrant, comparison-grid, analysis-builder | 1 | ✓ | pending | model checked |
| 16 | Change Management 1 | l3 Kaizen and PDCA | cycle, process-stepper | 1 | ✓ | pending | model checked |
| 17 | Change Management 1 | l4 Six models | comparison-grid, stage-flow (ADKAR), cycle (Kubler-Ross), model-selector | 1 | ✓ | pending | model checked |
| 18 | People 1 | l1 Channel and tone | comparison-grid | — | ✓ | pending | model checked |
| 19 | People 2 | l1 Teams and motivation | quadrant (Herzberg), sorter, comparison-grid | 1 | ✓ | pending | model checked |
| 20 | People 3 | l1 Managing and leading | comparison-grid | — | ✓ | pending | model checked |
| 21 | People 3 | l2 Employment law | stage-flow, ladder | — | ✓ | pending | needs a legal review |
| 22 | People 3 | l3 Recruitment and contracts | stage-flow, comparison-grid | — | ✓ | pending | needs a legal review |
| 23 | People 3 | l4 Equality Act 2010 | comparison-grid | — | ✓ | pending | needs a legal review |
| 24 | People 3 | l5 Wellbeing | ladder | — | ✓ | pending | model checked |
| 25 | People 3 | l6 Induction and CPD | stage-flow, cycle | — | ✓ | pending | model checked |
| 26 | People 3 | l7 Team communication | swimlane | — | ✓ | pending | model checked |
| 27 | Quality Compliance 1 | l1 PDSA | cycle, process-stepper | 1 | ✓ | pending | model checked |
| 28 | Quality Compliance 2 | l1 Data protection and audit | swimlane, artefact | — | ✓ | pending | needs a legal review |
| 29 | Quality Compliance 2 | l2 Standards and accreditation | comparison-grid | — | ✓ | pending | model checked |
| 30 | Quality Compliance 2 | l3 Inspections | ladder, artefact | — | ✓ | pending | model checked |
| 31 | Employer-set project | l1 Brief to presentation | stage-flow, artefact | — | ✓ | pending | model checked |
| 32 | Employer-set project | l2 Decision matrix and ROI | comparison-grid, roi | 1 | ✓ | pending | figures checked |
| 33 | Finance | l1 Variances | variance, chart | 1 | ✓ | pending | figures checked |
| 34 | Finance | l2 Cash flow | cash-flow, chart | 1 | ✓ | pending | figures checked |
| 35 | Finance | l3 Statements and break-even | comparison-grid, break-even | 1 | ✓ | pending | figures checked |
| 36 | Finance | l4 Reporting and analysis | dashboard-reader, chart | 1 | ✓ | pending | figures checked |
| 37 | Finance | l5 Sources of finance | comparison-grid, ladder | — | ✓ | pending | model checked |
| 38 | Finance | l6 Costs and budgeting | sorter, chart | 1 | ✓ | pending | figures checked |
| 39 | Finance | l7 Bookkeeping | t-account, artefact | 1 | ✓ | pending | figures checked |
| 40 | Policies and procedures | l1 Policy documents | ladder, artefact | — | ✓ | pending | model checked |
| 41 | BS 1.1 | l1 Record lifecycle | stage-flow, stage-order | 1 | ✓ | pending | model checked |
| 42 | BS 1.2 | l1 Meetings and priorities | quadrant (Eisenhower), swimlane | — | ✓ | pending | model checked |
| 43 | BI 1.1 | l1 Process mapping and root cause | swimlane, process-stepper | 1 | ✓ | pending | model checked |
| 44 | BI 1.2 | l1 Baseline and embedding | chart, ladder | — | ✓ | pending | model checked |
| 45 | TL 1.1 | l1 Delegation | comparison-grid, sorter | 1 | ✓ | pending | model checked |
| 46 | TL 1.2 | l1 Performance management | cycle, dashboard-reader | 1 | ✓ | pending | model checked |
| 47 | Business Behaviours | l1 Professional communication | comparison-grid | — | ✓ | pending | model checked |
| 48 | Business Behaviours | l2 Self-management | ladder | — | ✓ | pending | model checked |
| 49 | Business Behaviours | l3 Codes of conduct and ethics | artefact, ladder | — | ✓ | pending | model checked |
| 50 | Business Behaviours | l4 Integrity and trust | comparison-grid | — | ✓ | pending | model checked |

---

## What is verified, and what is not

**Verified by test (`tests/lesson-visuals.test.mjs`):** all 50 lessons carry at least one visual; every declared visual names a topic and lesson key that exist in the course content (a typo would silently hide a diagram, so this is asserted); every visual type is wired to a primitive; every static visual carries a title, caption and how-to-read; every interactive visual carries a title and instructions; no lesson declares the same primitive twice.

**Verified in the browser:** Change Management 1 l1 — the Lewin stage flow renders directly under the teaching text, and the Kotter ordering activity renders below it, on desktop and at 390 px.

**Not yet verified:**

1. **Only 33 of the 50 lessons exist on the published topic records** (the stored records carry 1–2 lessons per topic; the content files carry all 50). A visual for a lesson that is not stored cannot appear to a student. Bringing the remaining lessons into the stored records is a content import, which writes records and is therefore left for approval.
2. **Per-lesson rendering** has been seen for one lesson, not all 50. The gallery proves each primitive renders at 360, 768 and 1280 px, and the wiring is tested, but each lesson's own composition has not been opened one by one.
3. **Legal accuracy** — People 3 l2, l3, l4 and Quality Compliance 2 l1 describe employment and data-protection duties. These need a check against current statute and guidance before students see them; the diagrams are labelled `needs a legal review` above and must not be treated as verified.
4. **Independent review** of the teaching wording in the new captions has not been carried out.
5. **Nothing is published.**

---

## Preserved

No lesson text, knowledge check, practise activity, model answer, lesson key, topic id, specification reference, student record, progress row, streak, XP total or completion count was changed. Nothing was deleted. No other subject was touched.
