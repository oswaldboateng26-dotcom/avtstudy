# Phase 2: Management and Administration lesson visual checklist

**Course:** T Level Management and Administration, City & Guilds 8715 (specification v1.5)
**Status:** not complete. All 91 visuals render and work; record import, legal corrections, teacher sign-off and live-page testing remain.
**Totals:** 50 lessons · 91 visuals · 20 interactive · 71 static.

Related: `phase2-final-report.md`, `phase2-import-plan.md`, `phase2-legal-review.md`.

## How the integration works

Each visual is declared in `src/lib/lessonVisuals/` against the topic's specification reference and lesson key, and the lesson page shows it after the teaching for that step. Stored lesson text, checks, practice, keys and student records are not involved. A visual the page cannot draw shows a visible note.

## The live checklist

Checked 1 January 2027 on a temporary page using the lesson page's own components, at 390, 768 and 1280 px. Not checked in the live lesson page; the final report says why.

These results were the same for **all 50 lessons**, so they are not repeated per row:

- **Rendering and layout:** pass at all three widths, with no raw tables or page overflow.
- **Teaching, knowledge check and practice:** present, with no answers exposed. Server marking not exercised.
- **Placement:** after the teaching section, not beside the individual paragraph.
- **Keyboard and screen reader:** not tested.

**Interactive** means operated by script, then reset. **Record** is what is stored today. **Content** is the educational review; every lesson still needs teacher sign-off.

| # | Lesson | Visuals | Interactive | Record | Content |
| --- | --- | --- | --- | --- | --- |
| 1 | Business Context 1 l1 | comparison, tree | none | live | corrected |
| 2 | Business Context 1 l2 | comparison | none | live | reviewed |
| 3 | Business Context 2 l1 | quadrant, place on grid | pass | live | reviewed |
| 4 | Business Context 3 l1 | comparison | none | missing | reviewed |
| 5 | Business Context 3 l2 | ladder | none | missing | corrected |
| 6 | Business Context 3 l3 | tree | none | missing | reviewed |
| 7 | Business Context 3 l4 | stage flow, dashboard | pass | missing | corrected |
| 8 | Business Context 3 l5 | comparison | none | missing | reviewed |
| 9 | Business Context 3 l6 | comparison | none | missing | reviewed |
| 10 | Project 1 l1 | tree, chart | none | live | corrected |
| 11 | Project 1 l2 | quadrant, place on grid, document | pass | live | corrected |
| 12 | Project 1 l3 | comparison, cycle, stage flow | none | missing | reviewed |
| 13 | Project 1 l4 | chart, swimlane | none | missing | corrected |
| 14 | Change Management 1 l1 | stage flow, ordering | pass | live | corrected |
| 15 | Change Management 1 l2 | quadrant, comparison, analysis | pass | missing | corrected |
| 16 | Change Management 1 l3 | cycle, stepper | pass | missing | reviewed |
| 17 | Change Management 1 l4 | comparison, two stage flows, model choice | pass | missing | corrected |
| 18 | People 1 l1 | comparison | none | live | reviewed |
| 19 | People 2 l1 | quadrant, sorter, comparison | pass | live | corrected |
| 20 | People 3 l1 | comparison | none | stored, unpublished | reviewed |
| 21 | People 3 l2 | stage flow, ladder | none | missing | visuals corrected 1 Jan 2027; teaching text pending |
| 22 | People 3 l3 | stage flow, comparison | none | missing | visuals corrected; one item source pending |
| 23 | People 3 l4 | comparison | none | missing | visuals corrected 1 Jan 2027 |
| 24 | People 3 l5 | ladder | none | missing | reviewed |
| 25 | People 3 l6 | stage flow, cycle | none | missing | reviewed |
| 26 | People 3 l7 | swimlane | none | missing | corrected |
| 27 | Quality Compliance 1 l1 | cycle, stepper | pass | live | reviewed |
| 28 | Quality Compliance 2 l1 | swimlane, document | none | live | visuals corrected; teaching text pending |
| 29 | Quality Compliance 2 l2 | comparison | none | missing | corrected |
| 30 | Quality Compliance 2 l3 | ladder, document | none | missing | corrected |
| 31 | Employer-set project l1 | stage flow, document | none | live | corrected |
| 32 | Employer-set project l2 | comparison, ROI calculator | pass | missing | corrected |
| 33 | Finance l1 | variance calculator, chart | pass | live | corrected |
| 34 | Finance l2 | cash flow calculator, chart | pass | live | corrected |
| 35 | Finance l3 | comparison, break-even calculator | pass | missing | reviewed |
| 36 | Finance l4 | dashboard, chart | pass | missing | corrected |
| 37 | Finance l5 | comparison, ladder | none | missing | corrected |
| 38 | Finance l6 | sorter, comparison | pass | missing | corrected |
| 39 | Finance l7 | bookkeeping, document | pass | missing | corrected |
| 40 | Policies and procedures l1 | stage flow, document | none | live | corrected |
| 41 | BS 1.1 l1 | stage flow, ordering | pass | live | reviewed |
| 42 | BS 1.2 l1 | quadrant, swimlane | none | live | corrected |
| 43 | BI 1.1 l1 | swimlane, stepper | pass | live | corrected |
| 44 | BI 1.2 l1 | chart, ladder | none | live | corrected |
| 45 | TL 1.1 l1 | comparison, sorter | pass | live | corrected |
| 46 | TL 1.2 l1 | cycle, dashboard | pass | live | reviewed |
| 47 | Business Behaviours l1 | comparison | none | stored, unpublished | reviewed |
| 48 | Business Behaviours l2 | ladder | none | stored, unpublished | reviewed |
| 49 | Business Behaviours l3 | document, ladder | none | stored, unpublished | reviewed |
| 50 | Business Behaviours l4 | comparison | none | stored, unpublished | reviewed |

Record totals: 20 live, 5 stored but unpublished, 25 missing.

## Preserved

No stored lesson, knowledge check, practice activity, model answer, lesson key, topic, student record, progress row, streak or XP total was changed. Nothing was deleted or published. No other subject was touched.
