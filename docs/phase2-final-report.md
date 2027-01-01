# Phase 2 final report: Management and Administration

**Date:** 1 January 2027. **Recommendation: Phase 2 is not complete.** The visuals are ready for specialist review. Record import, legal corrections and testing in the live lesson page remain.

## Coverage

- **Lessons:** 50 written, 25 stored, 20 open to students. See `phase2-import-plan.md`.
- **Visuals:** 91 across all 50 lessons (71 static, 20 interactive). Every one rendered.
- **Visible to students after the next publish, without an import:** visuals for the 20 open lessons only.

## How the lessons were verified

A temporary page rendered each lesson's teaching, visuals, example, practice and knowledge check with the same components as the lesson page. It was removed afterwards.

| Check | Result |
| --- | --- |
| 50 lessons at 390, 768 and 1280 px | Pass: no missing visual, raw table or sideways page overflow |
| 20 interactive activities, operated by script (wrong then right answers where they are marked, then reset) | 20 of 20 pass |
| Knowledge checks and practice present, no answers exposed | 50 of 50 pass |
| Text contrast of visuals: light, dark and both high contrast modes | Pass after fixes |

**Why not the live lesson page:** 25 lessons are not stored, so it cannot open them, and opening a lesson writes a progress record to the signed-in account. Saving, server marking and revealing model answers were therefore not exercised.

Placement: every visual appears after the whole teaching section, not beside the paragraph it explains. In long lessons that is some distance away. This falls short of the original requirement.

## Educational review

All 91 visuals were read against their lessons. 33 were corrected:

- **Did not work:** the bookkeeping activity showed nothing.
- **Wrong figures:** decision matrix totals, bank reconciliation, and a cost chart that showed one of its three costs.
- **Wrong model:** ADKAR barrier, SWOT axis, certification confused with accreditation, the change curve drawn as a loop, and Kotter cut to five of eight steps.
- **Wrong reasoning:** slow-paying customers said to lower the current ratio; a dashboard answer that misread which measure was furthest from target.
- **Misleading captions or unsupported claims:** the remainder, including charts described as showing things they did not.

Five more visuals, all in the legal lessons, have known errors and were left for approval.

This review was done by the same AI builder that made the visuals, so it is **not independent**. A Management and Administration teacher should sign them off.

## Legal review

18 proposed corrections in `phase2-legal-review.md`. None applied. legislation.gov.uk was offline, so the statute check is still to do.

## Accessibility

- **Passed:** contrast, named controls, no dragging needed, results shown in words as well as colour.
- **Fixed:** "Off target" label contrast, two status colours in dark high contrast, formulas running off phone screens, stages cut off at tablet width, chart labels colliding.
- **Not tested:** real keyboard use, screen readers, 200% zoom. No WCAG conformance claim is made.

## Outstanding defects

1. 25 lessons are not stored.
2. Five legal visuals contain errors: People 3 l2 (two), l3, l4, and Quality Compliance 2 l1.
3. Quality Compliance 2 l1 teaching, which is live, needs updating.
4. Six live lessons are shorter than their current content files.
5. Visuals sit below the teaching rather than within it.
6. On phones, wide comparison tables scroll sideways inside their frame.

## Recommended order

1. Approve the legal corrections, and check them against legislation.gov.uk when it returns.
2. Teacher sign-off of the visuals.
3. Approve the add-only import and review its dry run.
4. Publish the code, then import Batch A.
5. Test the full journey with a dedicated student account, by keyboard and screen reader.
6. Only then declare Phase 2 complete and start another subject.
