# Phase 2: add-only import — dry run

**Prepared:** 1 January 2027. **Status: dry run only.** No record was created, changed, deleted or published. Everything below was read from the live records and the content files.

Specification: City & Guilds 8715, Management and Administration, `6b1593ec6277a2b77a59be12`.

## Summary

| | Before | After | Change |
| --- | --- | --- | --- |
| Topics | 19 | 20 | +1 (Business Context 3, created as a draft) |
| Lessons stored | 25 | 50 | +25 |
| Lesson answer rows | 202 | 383 | +181 |
| Lesson progress rows | 17 | 17 | none |
| Topic progress rows | 14 | 14 | none |
| Enrolments | 16 | 16 | none |
| Study sessions | 27 | 27 | none |
| Planner items | 4 | 4 | none |
| Flashcards | 107 | 107 | none |
| Practice questions | 237 | 237 | none (no questions proposed) |
| Achievements | 5 | 5 | none |

## The 25 records proposed for addition

Positions are the lesson's index in the topic, appended after the existing lessons. Visuals are the Phase 2 visuals already written for each lesson.

| # | Topic | Lesson | Title | Position | Min | Checks | Practice | Visuals | Answer rows |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Business Context 3 | l1 | Organisations, sectors and the business environment | 1 | 30 | 4 | 3 | 1 | 7 |
| 2 | Business Context 3 | l2 | Corporate social responsibility and organisational impact | 2 | 30 | 4 | 3 | 1 | 7 |
| 3 | Business Context 3 | l3 | Legal entity types and choosing an organisational structure | 3 | 35 | 4 | 3 | 1 | 7 |
| 4 | Business Context 3 | l4 | Objectives, business planning, strategy and performance measures | 4 | 35 | 5 | 4 | 2 | 9 |
| 5 | Business Context 3 | l5 | Legislation, regulation and organisational compliance | 5 | 35 | 4 | 3 | 1 | 7 |
| 6 | Business Context 3 | l6 | Digital technologies and their organisational impact | 6 | 30 | 4 | 3 | 1 | 7 |
| 7 | Project 1 | l3 | Project management methodologies: PRINCE, Agile, Scrum and Six Sigma | 3 | 30 | 4 | 3 | 3 | 7 |
| 8 | Project 1 | l4 | Project tools, planning, scheduling and resource control | 4 | 35 | 4 | 3 | 2 | 7 |
| 9 | Change Management 1 | l2 | Drivers of organisational change: SWOT and PESTLE | 2 | 30 | 4 | 3 | 3 | 7 |
| 10 | Change Management 1 | l3 | Continuous improvement, Kaizen and total quality management | 3 | 30 | 4 | 3 | 2 | 7 |
| 11 | Change Management 1 | l4 | Change management theories and models | 4 | 35 | 4 | 3 | 4 | 7 |
| 12 | People 3 | l2 | Employment legislation and the employee lifecycle | 2 | 35 | 4 | 4 | 2 | 8 |
| 13 | People 3 | l3 | Recruitment channels, workforce planning and employment contracts | 3 | 35 | 4 | 3 | 2 | 7 |
| 14 | People 3 | l4 | Equality, diversity and inclusion at work | 4 | 30 | 4 | 3 | 1 | 7 |
| 15 | People 3 | l5 | Employee wellbeing, mental health and workforce resilience | 5 | 30 | 4 | 3 | 1 | 7 |
| 16 | People 3 | l6 | Staff development, induction, CPD and employee engagement | 6 | 35 | 4 | 4 | 2 | 8 |
| 17 | People 3 | l7 | Team working, collaboration and communication | 7 | 30 | 4 | 4 | 1 | 8 |
| 18 | Quality Compliance 2 | l2 | Quality standards, accreditation and continuous assurance | 2 | 30 | 4 | 3 | 1 | 7 |
| 19 | Quality Compliance 2 | l3 | Regulatory inspections, enforcement and organisational readiness | 3 | 35 | 4 | 3 | 2 | 7 |
| 20 | Employer-set project | l2 | Project research, evidence, decision-making and evaluation | 2 | 35 | 4 | 4 | 2 | 8 |
| 21 | Finance for business managers | l3 | Financial terminology, statements and core calculations | 3 | 30 | 4 | 3 | 2 | 7 |
| 22 | Finance for business managers | l4 | Financial reporting, analysis and decision-making | 4 | 35 | 4 | 3 | 2 | 7 |
| 23 | Finance for business managers | l5 | Sources of finance and choosing suitable funding | 5 | 30 | 4 | 3 | 2 | 7 |
| 24 | Finance for business managers | l6 | Types of expenditure, costs and budgeting | 6 | 30 | 4 | 3 | 2 | 7 |
| 25 | Finance for business managers | l7 | Tracking income and expenditure, bookkeeping and financial controls | 7 | 35 | 4 | 3 | 2 | 7 |

Totals: 810 minutes of teaching, 101 knowledge checks, 80 practice activities, 181 answer rows, 45 visuals (9 of them interactive).

## The checks you asked for

| Check | Result |
| --- | --- |
| Duplicate lesson keys | None. The content files hold 50 unique keys; the stored topics hold 25 unique keys; no proposed key repeats an existing key in the same topic. |
| Duplicate topic references | None. Each specification reference appears once, and Business Context 3 has no stored topic. |
| Duplicate record ids | None can arise. Topics carry no ids in the content files, so no id is reused; Business Context 3 receives one new id from the platform. |
| Existing lessons overwritten | None. Existing lessons are never written to; the only topic-level write is Business Context 3, which does not exist. |
| Existing answers overwritten | None. Answers are keyed `topic:lesson:kind:position`; all 181 new keys are new. The 202 existing rows are untouched. |
| Student progress unchanged | None of the 17 lesson progress, 14 topic progress, 16 enrolment or 27 study session records is read or written by the import. |
| Other subjects touched | No. The import is scoped to this specification. |
| Existing 25 lessons left as they are | Yes, including the six shorter stored versions. |

## What would actually change

**Created:** one Topic record (Business Context 3, status draft, unpublished) and 181 LessonAnswer records.

**Updated:** seven topics would have lessons appended to their `lessons` array. Their ids, titles, summaries, notes, statuses and existing lesson objects stay as they are:

| Topic | Lessons before | After |
| --- | --- | --- |
| Business Context 3 | (new) | 6 |
| Project 1 | 2 | 4 |
| Change Management 1 | 1 | 4 |
| People 3 | 1 | 7 |
| Quality Compliance 2 | 1 | 3 |
| Employer-set project | 1 | 2 |
| Finance for business managers | 2 | 7 |

**Deleted:** nothing.

## Before-and-after impact on people

Completion is completed lessons divided by stored lessons, so adding lessons lowers the percentage of a topic even though no completion record changes.

- One completed lesson sits in a topic that would grow: **Employer-set project l1**, held by an administrator account. That topic's display falls from 100% to 50%. The record itself is unchanged.
- Every other completed lesson (Business Context 1 l1 for two students, Policies l1 for one student) is in a topic that does not grow, so nothing changes for students.
- Five in-progress rows sit in growing topics (Finance l1 and l2, Change Management 1 l1, Quality Compliance 2 l1). Their percentages fall; the records do not change.
- Streaks, XP, study minutes and achievements are untouched, because they read study sessions and achievements, not the lesson count.

## Dependencies and risks

1. **Publish the code before the import.** Records are shared with the live site, so imported lessons appear at once. If the current code is not yet live, students would see the new lessons without their visuals.
2. **Answers need an administrator or service role.** LessonAnswer is admin-only on create, so the import must run with that authority.
3. **Answers before lessons.** If a lesson is stored before its answers, a student can open it but marking fails. The import must write answers first, then the lesson.
4. **People 3 must stay unpublished.** Its l2 to l4 still carry the unapproved legal corrections.
5. **Business Context 3 stays a draft.** Topic reads allow published topics or administrators, so a draft is invisible to students.
6. **The six shorter stored lessons remain.** Importing does not update them; that is a separate decision.
7. **Rollback.** Removing the added keys and answers restores the current state, unless a student has already started one of the new lessons; then hold and review.

## Not done

Nothing was saved, imported, published or modified. The legal corrections applied this turn changed lesson visual code only, not stored records.
