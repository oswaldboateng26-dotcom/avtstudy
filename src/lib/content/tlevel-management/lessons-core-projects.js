/**
 * Ascend lessons — T Level Management and Administration (City & Guilds 8715).
 * Core 2.1 Project planning, tools and risk · Core 2.4 Change management.
 */
export const projectLessons = {
  "Project 1": [
    {
      key: "l1",
      title: "Planning a project: scope, stages and the tools that hold it together",
      objective:
        "Define a project's scope, break the work down, sequence it with dependencies, and explain what a Gantt chart, milestone and work breakdown structure each contribute.",
      minutes: 19,
      understand: `## What makes work a project

A project is a temporary piece of work with a defined start and end, a specific outcome, a budget and constraints. Routine operational work repeats; a project finishes. That definition matters because it decides how the work is planned, resourced and closed down.

Every project is constrained by **scope**, **time**, **cost** and **quality**. Push one and the others move: bringing a deadline forward usually costs money or reduces scope.

## From scope to a plan

**Scope** is what the project will and will not deliver. It is written down, because an unwritten scope is how projects drift. A scope statement names the outcome, the boundaries, the key deliverables and the exclusions.

The **work breakdown structure (WBS)** then divides the outcome into deliverables, then into work packages small enough to estimate. A good work package can be assigned to one person and estimated in days, not months. The WBS is not a timetable — it is the complete list of what must exist for the project to be finished.

**Sequencing** comes next. Some work depends on other work finishing (a **finish-to-start dependency**); some can run in parallel. Dependencies decide the shortest possible duration and where delay hurts most.

**Milestones** are points of completion with no duration — "system tested and signed off". They give the project a spine and let a board check progress without reading the plan.

## The tools

| Tool | What it shows | What it does not show |
| --- | --- | --- |
| Work breakdown structure | All deliverables, broken into work packages | Timing or sequence |
| Gantt chart | Tasks against a calendar, with dependencies and progress | Who does what, or the reasoning behind estimates |
| Milestone plan | Key completion points for reporting | Day-to-day tasks |
| RACI matrix | Who is Responsible, Accountable, Consulted, Informed for each task | Timing |
| Risk register | Threats, their rating, owner and response | The delivery plan itself |

**Responsibility versus accountability** is a distinction worth holding onto: several people can be responsible for doing work, but only one person is accountable for it. A task with two accountable people has none.

## Documentation that makes a plan usable

A project initiation document records the purpose, scope, deliverables, budget, timescales and governance. A project plan holds the schedule and resourcing. A project log records decisions, issues and changes. Together they answer the question a manager will ask: what was agreed, when, by whom, and what has changed since.`,
      example: `## Example: relocating a 40-person office

**Scenario.** A firm must move to a new floor in ten weeks. The office manager is asked to plan it.

**Step 1 — Scope.** In scope: space planning, IT and telephony move, furniture, archive transfer, staff communication. Out of scope: lease negotiation, new furniture purchase. Writing the exclusions stops the project absorbing unrelated requests.

**Step 2 — Work breakdown.** 1. Space plan agreed. 2. IT cabling installed. 3. Furniture delivered and installed. 4. Archive boxed, indexed and moved. 5. Phones and network tested. 6. Staff briefed and floor plans issued. 7. Move weekend. 8. Post-move snagging.

**Step 3 — Sequence.** Cabling must finish before furniture installation (finish-to-start). Archive indexing can run in parallel with IT work. Testing must follow both cabling and furniture. Staff briefing can start early but the final floor plan depends on the space plan being signed off.

**Step 4 — Milestones.** Space plan signed off (week 2); building ready (week 8); move complete (week 9); snagging closed (week 10).

**Reasoning to take into an answer.** The archive indexing looks like a small task, but it has no dependency on IT and a long lead time, so running it early costs nothing and protects the critical chain. Recognising parallel work is what compresses a schedule honestly, rather than shortening estimates.`,
      practise: `## Activity 1 — Build the spine

A college must introduce a new online enrolment form before the January intake. Produce a six-item work breakdown, state one dependency, and name two milestones.

**Model answer**

Work packages: 1. Agree requirements with admissions. 2. Select or configure the form. 3. Draft and test the questions. 4. Integrate with the student record system. 5. Train staff. 6. Pilot with a small group, then launch.

Dependency: integration with the student record system cannot begin until the form fields are agreed and tested, because the mapping depends on the final questions.

Milestones: requirements signed off (end of week 1); form live for the January intake (before the intake opens). Note that a milestone is a completion point, not an activity, so "test the form" is a task while "form approved for launch" is a milestone.

## Activity 2 — Diagnose the tool

A project board is shown a Gantt chart with every bar coloured green and told the project is on track. Explain **two** reasons this evidence is weak. (4 marks)

**Model answer**

- Colour reports a percentage complete, not whether the remaining work can still be delivered by the deadline; a task can be 80% complete for most of its duration, so progress looks reassuring while the hard part remains.
- A Gantt chart shows planned tasks against dates, not the quality of the deliverable, the risks being carried or whether dependencies have actually been met, so it should be read alongside the milestone plan and risk register.
- A useful board report states what has been signed off, what is late, and what decision is needed — not only what colour the bars are.`,
      check: [
        {
          prompt: "What is the main purpose of a work breakdown structure?",
          options: [
            "To show tasks against a calendar",
            "To identify every deliverable and work package the project must complete",
            "To record risks and their owners",
            "To allocate the budget by month",
          ],
          answer: "To identify every deliverable and work package the project must complete",
          feedback:
            "The WBS is the complete decomposition of scope into manageable work packages. A calendar view is a Gantt chart; risk ownership belongs in the risk register.",
        },
        {
          prompt: "A task cannot start until the previous task is fully finished. What is this called?",
          options: ["A milestone", "A finish-to-start dependency", "A work package", "A critical path"],
          answer: "A finish-to-start dependency",
          feedback:
            "Finish-to-start is the commonest dependency. A milestone is a completion point, and the critical path is the longest chain of dependent tasks.",
        },
        {
          prompt: "Which statement about accountability in a RACI matrix is correct?",
          options: [
            "Several people can be accountable for one task",
            "One person is accountable for each task, however many are responsible",
            "Accountability only applies to the project sponsor",
            "Responsible and accountable mean the same thing",
          ],
          answer: "One person is accountable for each task, however many are responsible",
          feedback:
            "Responsibility can be shared across doers; accountability cannot. Two accountable owners means no clear owner when something goes wrong.",
        },
      ],
      recap: [
        "A project is temporary, with a defined outcome and the constraints of scope, time, cost and quality.",
        "Scope → WBS → sequencing → milestones turns an intention into a plan.",
        "Each tool answers a different question: WBS what, Gantt when, RACI who, risk register what could go wrong.",
        "One accountable owner per task keeps delivery clear.",
      ],
    },
    {
      key: "l2",
      title: "Managing risk and issues: the register, the rating and the response",
      objective:
        "Distinguish a risk from an issue, assess likelihood and impact, choose an appropriate response, and record it in a risk register with an owner.",
      minutes: 17,
      understand: `## Risk is not the same as an issue

A **risk** is something that might happen and would affect the project if it did. An **issue** has already happened and needs managing now. Confusing them is why registers fill with problems nobody owns: risks need preventive action, issues need resolution.

## Assessing a risk

Two dimensions decide how much attention a risk deserves:

- **Likelihood** — how probable is it, given what you know?
- **Impact** — how badly would it affect time, cost, quality or compliance?

Multiply them on a simple scale, often 1–5 each, to give a rating. A 5×5 grid then sorts risks into low, medium and high, so attention goes where it matters. The rating is a judgement, not a measurement, so it should be revisited as the project progresses.

## The four responses

1. **Avoid** — change the plan so the risk cannot occur, for example choosing a proven supplier instead of an untested one.
2. **Reduce** — lower the likelihood or the impact, for example testing a data migration on a sample before the full run.
3. **Transfer** — move the financial consequence to someone else, for example insurance or a contract with penalties for late delivery. Transfer does not remove the risk; it changes who pays.
4. **Accept** — acknowledge it and hold contingency, because the cost of prevention outweighs the exposure.

## What a usable risk register contains

For each risk: a specific description (cause, event, effect), the likelihood and impact scores, the rating, the **owner**, the response, the actions with dates, and a review date. "IT problems" is not a risk. "The student record system vendor may not deliver the data extract by 5 December, delaying the January intake" is, because it names a cause, an event, an effect and a deadline.

**Contingency** is the time or money held to absorb risks that are accepted. It is not slack to be spent on scope creep.

## Escalation

A risk owner manages the response within their authority. When the response needs a decision above them — more money, a changed deadline, a different supplier — it is escalated with the rating, the options and a recommendation. Escalating early with options is a sign of control; escalating late with a problem is not.`,
      example: `## Example: a supplier delay

**Scenario.** A project to replace the expenses system depends on the software supplier delivering a configuration file in week 4. Two weeks' notice suggests they may be late.

**Risk statement.** Because the supplier has two other implementations in the same month, the configuration file may arrive after week 4, delaying testing and pushing the go-live past the financial year end.

**Assessment.** Likelihood 4 (they have already hinted at a delay), impact 4 (go-live slips past year end, creating manual work at the busiest period). Rating: high.

**Response options, reasoned:**

- **Reduce** — ask for a partial file for one expense category in week 2 so testing can start on a reduced scope. Cheapest effective action.
- **Transfer** — check the contract's delivery clause; if there are service credits, the financial consequence is partly transferred, though the delay still happens.
- **Accept with contingency** — hold a two-week contingency in the plan and prepare a manual fallback for the year-end run.

**Recommended action.** Do all three in proportion: reduce first, confirm the contract position, and hold contingency for the remainder. Record the owner as the project manager, with a review date each Friday.

**Common mistake.** Writing "monitor the situation" as the response. That is not a response; it is the absence of one. A response names what will be done, by whom and by when.`,
      practise: `## Activity 1 — Rate and respond

Rate each risk as high, medium or low on a 1–5 scale, choose a response and justify it in one sentence.

1. The only trained first-aider on site may be on leave during the office move.
2. The new filing system may not be compatible with the scanner.
3. Staff may resist the new booking procedure.

**Model answer**

1. Likelihood 3, impact 4 — high. **Reduce** and **transfer**: train a second first-aider before the move and confirm agency cover. Reducing likelihood is cheaper than accepting a safety risk, which should never simply be accepted.
2. Likelihood 3, impact 3 — medium. **Reduce**: test one scanner and a sample batch before the move date. Testing early converts an unknown into a known, and if it fails there is still time to change the plan.
3. Likelihood 4, impact 2 — medium. **Reduce**: involve the reception team in designing the procedure and run a short briefing. Resistance is usually about uncertainty and workload, so involvement addresses the cause rather than the symptom.

## Activity 2 — Write a register entry

Write one complete risk register entry for a project introducing a new visitor sign-in system, and explain why the owner should not be the project manager for every risk. (4 marks)

**Model answer**

- Description: because the reception team has not been consulted on the new sign-in system, staff may continue using the paper book, creating an incomplete fire evacuation record. Likelihood 4, impact 4, rating high. Owner: reception supervisor. Response: reduce — include reception in a trial week and amend the procedure before launch. Action by 12 January; review weekly.
- Ownership should sit with whoever controls the response. The project manager cannot control whether reception adopts a process; the reception supervisor can, and has the authority to change shift briefings and enforce it. Distributing ownership also spreads the monitoring, so the register is reviewed by people close to the work rather than one person guessing.`,
      check: [
        {
          prompt: "Which of these is an issue rather than a risk?",
          options: [
            "The supplier may deliver late",
            "The supplier delivered late yesterday, so testing has not started",
            "Staff may resist the change",
            "The budget may be reduced next year",
          ],
          answer: "The supplier delivered late yesterday, so testing has not started",
          feedback:
            "It has already happened, so it needs resolving now. The others are future possibilities that need preventive responses.",
        },
        {
          prompt: "Taking out insurance against equipment theft during an office move is which type of response?",
          options: ["Avoid", "Reduce", "Transfer", "Accept"],
          answer: "Transfer",
          feedback:
            "Insurance transfers the financial consequence. The risk of theft still exists, so it has not been avoided, and it is not being absorbed as an accepted exposure.",
        },
        {
          prompt: "Why is 'monitor the situation' a weak risk response?",
          options: [
            "It costs too much",
            "It names no action, owner or date, so nothing actually reduces the exposure",
            "Monitoring is only for issues",
            "It transfers risk to the supplier",
          ],
          answer: "It names no action, owner or date, so nothing actually reduces the exposure",
          feedback:
            "A response must state what will be done, by whom and by when. Monitoring may accompany a response but cannot replace it.",
        },
      ],
      recap: [
        "A risk might happen; an issue has happened. They are managed differently.",
        "Rate risks by likelihood × impact so attention follows exposure.",
        "The four responses are avoid, reduce, transfer and accept — transfer changes who pays, not whether it happens.",
        "A usable register names cause, event, effect, rating, owner, response and review date.",
      ],
    },
  ],

  "Change Management 1": [
    {
      key: "l1",
      title: "Change management models and leading people through change",
      objective:
        "Apply Lewin's and Kotter's models to a workplace change, explain why people resist, and plan the communication and support that makes change stick.",
      minutes: 18,
      understand: `## Why change needs managing

Most change fails for human reasons, not technical ones. A new system that works perfectly is useless if staff keep using the old spreadsheet. Change management is the work of moving people from current practice to new practice and keeping them there.

## Lewin: unfreeze, change, refreeze

- **Unfreeze** — create the case for change and loosen the attachment to current practice. People need to understand why the current way is no longer good enough. Skipping this stage is the commonest reason change reverses.
- **Change** — implement, with support, training and quick feedback. This is the uncertain stage where people need clarity and permission to make mistakes.
- **Refreeze** — make the new way normal: update procedures, job descriptions, induction and monitoring so the organisation settles into it.

## Kotter: eight steps

1. Create urgency — a credible reason to act now.
2. Build a guiding coalition — people with influence, not only seniority.
3. Form a vision and strategy.
4. Communicate it — repeatedly, through several channels, with two-way questions.
5. Remove obstacles — systems, permissions, conflicting targets.
6. Generate short-term wins — visible, early evidence that it works.
7. Build on the change — do not declare victory too soon.
8. Anchor it in the culture — it becomes how things are done.

## Why people resist

Resistance is usually rational, not stubborn. Common causes: loss of competence (I was expert, now I am a beginner), loss of status or autonomy, increased workload during transition, unclear reasons, poor timing, and previous changes that were announced and abandoned. Diagnosing the cause decides the response — involvement for uncertainty, training for competence, resourcing for workload.

## The administrator's role

Change is delivered through administrative work: communication plans, training schedules, updated procedures and document control, amended forms, records of decisions, and monitoring whether the new practice is actually being used. That is not peripheral; it is how refreezing happens.`,
      example: `## Example: introducing a new CRM across a 60-person firm

**Scenario.** The firm is replacing a spreadsheet-based client tracker. Two previous system launches were abandoned.

**Unfreeze.** The sponsor presents evidence: three client enquiries lost last quarter because no one owned the follow-up. This is a business consequence, not a preference for new software. Staff are asked what the current tracker fails to do, which surfaces the problems publicly.

**Change.** Two client-facing staff join the implementation group so the configuration reflects real work. Training runs in short sessions close to go-live, with a floor-walking expert for two weeks. The old tracker stays readable but read-only, so nobody is forced to keep two systems.

**Refreeze.** The client-contact procedure is rewritten to require the CRM record; the weekly pipeline meeting uses reports from it; new starters are inducted on it; the old spreadsheet is archived at a stated date.

**Reasoning.** The previous failures had no unfreeze (nobody saw the problem), no coalition (IT alone drove it), and no refreeze (procedures still allowed the spreadsheet). Each of the three stages addresses a specific reason change had reversed.

**Judgement point.** Quick wins were chosen deliberately: within a month, the sales team could see which enquiries had no owner. A visible benefit for the people doing the work is more persuasive than a management statement.`,
      practise: `## Activity 1 — Diagnose resistance

A finance team is told to move from paper invoices to a digital approval workflow. The team leader says: "We have done this twice before and gone back to paper. Why should I put my team through it again?"

Identify two causes of resistance and one action for each. (4 marks)

**Model answer**

- Cause: previous failed changes destroyed trust, so the objection is evidence-based scepticism rather than stubbornness. Action: acknowledge the history explicitly, show what is different this time — a named sponsor, a fixed cut-over date with no return to paper, and a pilot that proves the workflow before the busy period.
- Cause: the change threatens competence and workload; staff are fast on paper and will be slower on a new system during transition. Action: provide protected training time and a floor-walking expert for the first two weeks, and temporarily reduce another task so the workload is honest.
- Naming the cause matters because a generic "change is good" message addresses neither, and the team leader's objection is the one that will be repeated to the team.

## Activity 2 — Plan the refreeze

List three concrete actions that would stop a new hot-desking policy reverting to fixed desks, and justify one. (4 marks)

**Model answer**

- Update the workplace policy, the induction pack and the facilities procedure so fixed desks are no longer an entitlement anyone can cite.
- Make the booking system the only way to claim a desk, and have facilities remove personal items left on desks overnight under a stated process.
- Change the measures used in team meetings — for example desk utilisation reported monthly — so managers manage to the new practice rather than the old.
- Justification: refreezing works through the systems that make the old behaviour difficult and the new behaviour normal. A policy alone is weak if the booking system and manager attention still allow the old way, which is why the three actions are chosen to work together.`,
      check: [
        {
          prompt: "In Lewin's model, what does 'unfreeze' mean?",
          options: [
            "Implementing the new system",
            "Creating a case for change and loosening attachment to current practice",
            "Writing the new procedure",
            "Rewarding people who adopt the change",
          ],
          answer: "Creating a case for change and loosening attachment to current practice",
          feedback:
            "Unfreeze prepares people to change by establishing why the current way is inadequate. Implementation is the change stage; embedding is refreeze.",
        },
        {
          prompt: "Which Kotter step is most likely to be skipped by an impatient manager?",
          options: [
            "Creating a sense of urgency",
            "Anchoring the change in the culture",
            "Building a guiding coalition",
            "Forming a vision",
          ],
          answer: "Anchoring the change in the culture",
          feedback:
            "Declaring victory early and moving on leaves procedures, induction and measures unchanged, so practice drifts back. Anchoring is the step that makes change permanent.",
        },
        {
          prompt: "A long-serving employee objects to a new process because they will be slower at it at first. What is the most appropriate response?",
          options: [
            "Explain the vision again in a team meeting",
            "Provide training and protected time to rebuild competence",
            "Escalate to their manager as resistance",
            "Delay the change indefinitely",
          ],
          answer: "Provide training and protected time to rebuild competence",
          feedback:
            "The objection is about competence and workload, so the response must address those. More communication or escalation does not make anyone faster at a new task.",
        },
      ],
      recap: [
        "Lewin: unfreeze the case for change, support the change, refreeze the new practice.",
        "Kotter: urgency, coalition, vision, communication, obstacles, wins, persistence, anchoring.",
        "Resistance is usually rational — diagnose competence, status, workload or trust before responding.",
        "Refreezing happens through procedures, systems, induction and measures, not announcements.",
      ],
    },
  ],
};