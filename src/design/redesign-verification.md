# Preview review and outstanding work

## Evidence collected
- Captured the homepage at 1280px desktop and 390px mobile, and the signed-in student dashboard at 1280px. The captures show the first-visit consent notice; dismissing it and interacting with the app are separate QA tasks. These captures verify rendering of those views, not functional correctness. No browser performance or accessibility pass was run.
- Reviewed the changes for scope: only frontend presentation, a browser-only example exercise, and design notes. No curriculum, answer, marking, entities, data writes, auth or permissions changes. No merge or publication.
- Calculation desk check (whole pounds): opening £350, first payment £200 → £150; receipt on time: £150 + £600 − £400 = £350 then £250; receipt late: £150 − £400 = −£250 then −£250 + £600 − £100 = £250. Browser interactions still need independent verification.

## Implemented in this pass
- Homepage, qualification discovery and catalogue entry, public navigation accents, live cash-flow exercise and ledger.
- Student dashboard hierarchy, suggested tasks, study shell and lesson framing using existing data and actions.
- Administrative and school workspace navigation styling; no change to what those roles can do.

## Pending
- Individual redesign of remaining public pages, course/topic journeys, recall/flashcards, mixed practice, papers/feedback, planner/progress/settings and staff workflows. Additional simulations require curriculum checks and review before publication.
- Authenticated end-to-end tests, mobile student and tablet captures, role boundaries, form submission/retry/delivery, keyboard and screen reader checks, contrast across themes, reduced motion, broken routes, console and performance checks. No independent model review performed.

## Suggested Testing Agent goals
1. At 390px, 944px and desktop, use only the keyboard to move the receipt from Week 2 to Week 3, answer Week 2, check the explanation and open the ledger. Confirm the choice resets the prior feedback and the chart values and ledger agree.
2. With a test-only learner account, open the dashboard, resume a lesson, complete and check a task, review cards, find the Planner and confirm student progress displays the expected test data.
3. Using test-only administrator and teacher accounts, inspect content staging, roster and role-appropriate routes. Check a regular learner cannot access privileged data or actions. Do not perform writes to shared/live records.
4. Run visual and keyboard checks on responsive navigation, focus, contrast, consent display, loading and empty screens; validate public enquiry submission once integration credits are available. Record what was actually exercised.
