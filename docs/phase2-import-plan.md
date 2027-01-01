# Phase 2: lesson record reconciliation and import plan

**Read from the live records:** 1 January 2027. **Status:** plan only. Nothing was imported, overwritten or deleted.

## Result

| | Lessons |
| --- | --- |
| In the content files | 50 (20 topics) |
| Stored | **25** (19 topics) |
| Stored on published topics, so open to students | **20** (17 topics) |
| Stored on unpublished topics | 5 (People 3 l1; Business Behaviours l1 to l4) |
| **Missing** | **25** |

The earlier figure of 33 was wrong.

**Cause.** The missing lessons were written in later content files that were never loaded into the stored topics. Business Context 3 has no stored topic at all.

## Reconciliation

Content files are in `src/lib/content/tlevel-management/`.

| Topic | Stored | Missing | Content file for the missing lessons | Progress rows today |
| --- | --- | --- | --- | --- |
| Business Context 1 | l1*, l2* | none | | 7 |
| Business Context 2 | l1* | none | | 1 |
| Business Context 3 | no topic | l1 to l6 | `business-context3.js` | 0 |
| Project 1 | l1, l2 | l3, l4 | `project-completion-lessons.js` | 0 |
| Change Management 1 | l1 | l2, l3, l4 | `project-completion-lessons.js` | 1 |
| People 1 | l1* | none | | 0 |
| People 2 | l1 | none | | 0 |
| People 3 (unpublished) | l1 | l2 to l7 | `people3.js` | 0 |
| Quality Compliance 1 | l1* | none | | 0 |
| Quality Compliance 2 | l1 | l2, l3 | `quality-finance-lessons.js` | 1 |
| Employer-set project | l1 | l2 | `project-completion-lessons.js` | 1 |
| Finance for business managers | l1, l2 | l3 to l7 | `quality-finance-lessons.js` | 3 |
| Policies and procedures | l1* | none | | 2 |
| BS 1.1, BS 1.2, BI 1.1, BI 1.2, TL 1.1, TL 1.2 | l1 each | none | | 0 |
| Business Behaviours (unpublished) | l1 to l4 | none | | 1 |

\* Six stored lessons are older, shorter versions of the content file. For example, Business Context 1 l2 teaching is about 2,250 characters stored and 10,700 in the file. Replacing them is a separate decision from adding missing lessons.

## Student progress that refers to these lessons

- 17 lesson progress rows from 5 accounts: 13 belong to 2 administrator accounts and 4 to 3 students.
- Student rows: Business Context 1 l1 (two completed, one in progress) and Policies l1 (one completed).
- 14 topic progress rows. Administrator S2 has duplicate rows for two topics; these were left alone.
- 16 active enrolments, 27 study sessions, 4 planner items, 107 flashcards and 2 card reviews. No planner item points at a lesson.

Progress is joined by topic id plus lesson key. Keeping both unchanged preserves every row.

**Effect of adding lessons.** Topic completion is completed lessons divided by stored lessons, so it falls when lessons are added. No student has a completed lesson in a topic that would grow. One administrator's Employer-set project would show 1 of 2 instead of 1 of 1.

## Do not use the existing course importer

| Risk | What it does |
| --- | --- |
| Publishes drafts | Sets every topic to published, including People 3 (with the legal errors) and Business Behaviours |
| Overwrites lessons | Replaces all stored lessons, including the six shorter versions students have completed |
| Deletes answers | Removes each topic's stored answers before rebuilding them, so marking fails if it stops midway |
| Overwrites other fields | Replaces titles, summaries and notes; would blank the Business Behaviours notes and change the course note |
| Adds questions | Creates new practice questions from knowledge checks at the same time |

## Safe import plan

1. **Publish the approved code first.** Stored records are shared with the live site, so imported lessons appear to students immediately, before their diagrams if the code is not yet live.
2. **Back up** the 19 topics and their stored answers, and record the counts above.
3. **Write an add-only import** that:
   - adds a lesson only when its key is absent, after the existing lessons;
   - leaves existing lessons, ids, keys, titles, notes and statuses untouched;
   - stores lessons without their answers, and creates answers only for the new lesson keys;
   - saves answers before the lesson, so a visible lesson can always be marked;
   - never deletes, and never touches progress, enrolments, sessions or cards.
4. **Dry run** and review the list of proposed additions: exactly 25 lessons and 1 new topic.
5. **Batch A, 13 lessons on published topics:** Project 1 l3, l4; Change Management 1 l2 to l4; Quality Compliance 2 l2, l3; Employer-set project l2; Finance l3 to l7. Live at once.
6. **Batch B, 6 lessons:** create Business Context 3 as an unpublished draft.
7. **Batch C, 6 lessons:** People 3 l2 to l7, staying unpublished until the legal corrections are approved.
8. **Verify:** 50 stored lessons, all original lessons byte-identical, 17 progress rows unchanged, every new check marked correctly using a test account.

**Undo.** Remove only the added lesson keys and their answers, unless a student has started one; in that case hold and review.

## Decisions needed

1. Approve building the add-only import and its dry run.
2. Approve Batch A going live.
3. Decide separately whether to update the six shorter lessons.
4. Approve publishing Business Context 3, People 3 and Business Behaviours when each is ready.
