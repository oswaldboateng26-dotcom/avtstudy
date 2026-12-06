/**
 * Ascend lessons — T Level Management and Administration (City & Guilds 8715).
 * Occupational specialisms: Business support, Business improvement,
 * Team leadership and management.
 */
export const specialismLessons = {
  "BS 1.1": [
    {
      key: "l1",
      title: "Administrative systems, records and the record lifecycle",
      objective:
        "Explain how administrative systems are designed, manage a record through its lifecycle from creation to disposal, and apply naming, retention and access conventions.",
      minutes: 19,
      understand: `## What an administrative system is

An administrative system is the combination of people, process, information and technology that gets routine work done reliably — an inbox and a case management tool, a paper visitor book, a purchase order process. Systems are **manual**, **digital** or **mixed**, and many organisations run mixed systems far longer than they intend to.

A good system has four properties: it captures information once, stores it where the right people can find it, protects it from unauthorised access, and can prove what happened. When any one fails, staff create workarounds — personal spreadsheets, saved email folders — which is the first sign of a failing system.

## The record lifecycle

Every record passes through the same stages, and each stage needs a rule:

1. **Creation** — what is captured, in what format, by whom.
2. **Classification** — what kind of record it is, who may see it, how sensitive it is.
3. **Storage** — where it lives, with backup and access control.
4. **Retrieval** — can it be found in seconds by someone who did not create it?
5. **Retention** — how long it must be kept, and why.
6. **Disposal** — secure destruction at the end of retention, recorded so it can be proved.

**Retention** is set by legal requirement, contractual term or business need, whichever is longest, and recorded in a retention schedule. Keeping records forever is not caution — it increases risk and breaches the principle of storing data no longer than necessary. Destroying them too early can breach a legal duty or lose the evidence needed to defend a claim.

## Making records findable

- **Classification and metadata** — record type, date, owner, reference, sensitivity.
- **Naming conventions** — consistent, sortable and meaningful: 2026-03-14 ClientName Contract v2.pdf, not final final 2.docx. Dates as YYYY-MM-DD sort correctly; "v2" beats "latest".
- **Version control** — one current version in one place, with superseded versions archived rather than duplicated.
- **Access permissions** — by role and need, not by seniority alone; a manager does not need every HR file to manage a team.

**Confidentiality** and **availability** pull against each other. The answer is not to restrict everything, which pushes staff to workarounds, but to define access clearly and review it.`,
      example: `## Example: digitising personnel files

**Scenario.** A care provider holds 140 paper personnel files in a locked cabinet. Two managers share one key, files are sometimes removed and not returned, and the fire risk assessment flags the cabinet as a hazard.

**Plan, stage by stage:**

1. **Classification.** Each file contains personal and sometimes sensitive data: contracts, right-to-work evidence, DBS checks, sickness records, supervision notes, disciplinary records. Sensitivity is recorded per document type, not per file.
2. **Creation and capture.** Files are scanned to a consistent naming convention: staff number, document type, date. Documents are checked for legibility and completeness before the paper is released for destruction — a blurred scan is worse than paper, because it looks like evidence and is not.
3. **Storage.** A permissions-controlled folder structure, access limited to HR and the two managers, with an audit log of who opened what. Backup included in the organisation's standard schedule.
4. **Retention.** A schedule: contracts and right-to-work evidence for the employment period plus six years; DBS checks per the scheme's rules; unsuccessful applicant records for a defined shorter period. Each entry states the reason.
5. **Disposal.** Paper shredded by a contractor with a certificate of destruction; digital records deleted under the schedule with the deletion logged.
6. **Access review.** Permissions reviewed every six months and on any change of role.

**Reasoning.** The risk was not the paper itself but the absence of rules: no naming convention, no audit trail, no retention decision, and access by whoever held the key. Digitising without those rules would have moved the problem onto a shared drive.

**Judgement point.** Scanning everything is not the same as managing it. The value comes from classification, permissions and retention — which is why those stages were defined before the scanning began.`,
      practise: `## Activity 1 — Design the convention

A housing association needs a naming convention for tenant correspondence. Write the convention, give two example filenames, and explain one reason for each element. (4 marks)

**Model answer**

- Convention: YYYY-MM-DD_TenantRef_DocumentType_vN.
- Examples: 2026-04-02_T-10482_RepairRequest_v1.pdf and 2026-04-19_T-10482_RepairRequest_v2.pdf.
- Reasons: the date first means files sort chronologically within a folder, which is how people search; the tenant reference groups all correspondence for one tenancy without relying on a name that may change; the document type is the term staff actually search for; the version number distinguishes a superseded letter from the current one, which matters if a letter is ever disputed.
- A convention only works if it is applied at creation and built into the system's default naming, otherwise it decays within weeks.

## Activity 2 — Set the retention

A recruitment exercise has closed. Records exist for the appointed candidate and for four unsuccessful candidates. State a retention position for each and justify it.

**Model answer**

- Appointed candidate: their application and interview notes transfer to the personnel file and are kept for the employment period plus the organisation's stated period afterwards, because they may be needed to defend an employment claim or to evidence right to work.
- Unsuccessful candidates: keep for a defined short period — commonly six to twelve months — to answer any challenge to the recruitment process or a complaint, then destroy. Keeping them indefinitely has no purpose and increases exposure if the data is breached.
- Justification: retention is set by the longest applicable need, and it must be written in a schedule with the reason recorded. A retention rule that cannot be explained to a regulator is not a rule, it is a habit.`,
      check: [
        {
          prompt: "What is the main purpose of a retention schedule?",
          options: [
            "To list every document the organisation holds",
            "To state how long each record type is kept and why",
            "To record who has accessed each file",
            "To replace the need for access permissions",
          ],
          answer: "To state how long each record type is kept and why",
          feedback:
            "A retention schedule sets the period and the justification for each record type, which then supports lawful disposal. Access logs and permissions are separate controls.",
        },
        {
          prompt: "Staff have created their own spreadsheets because the official system is hard to use. What does this most likely indicate?",
          options: [
            "Staff are resisting change",
            "The system is failing on retrieval or usability, creating workarounds",
            "The data is not important",
            "The organisation needs more training on the old system",
          ],
          answer: "The system is failing on retrieval or usability, creating workarounds",
          feedback:
            "Workarounds are a symptom of a system that does not support the work. The risk is now duplicate, uncontrolled copies of data outside the protected system.",
        },
        {
          prompt: "Which filename best follows a sortable, meaningful convention?",
          options: [
            "final final letter 2.docx",
            "Letter to Mr Jones.docx",
            "2026-02-11_T-10482_RepairRequest_v2.pdf",
            "scanned_doc_001.pdf",
          ],
          answer: "2026-02-11_T-10482_RepairRequest_v2.pdf",
          feedback:
            "It is date-first so it sorts chronologically, carries a stable reference, names the document type and distinguishes the version. The others cannot be searched or sequenced reliably.",
        },
      ],
      recap: [
        "An administrative system is people, process, information and technology; workarounds signal it is failing.",
        "The record lifecycle runs creation, classification, storage, retrieval, retention, disposal.",
        "Retention is set by the longest applicable need and recorded in a schedule with reasons.",
        "Naming conventions, metadata, version control and permissions make records findable and protected.",
      ],
    },
  ],

  "BS 1.2": [
    {
      key: "l1",
      title: "Supporting meetings, serving customers and managing competing priorities",
      objective:
        "Administer a meeting from notice to actions, handle a complaint through to learning, and prioritise competing demands with a defensible method.",
      minutes: 18,
      understand: `## Making a meeting work

Administrative support decides whether a meeting is useful. The sequence:

1. **Notice and purpose** — the meeting is called for a stated purpose, with enough notice for people to prepare.
2. **Agenda** — items, timings, and who is presenting each. An agenda without timings becomes a meeting that overruns on item one.
3. **Papers** — circulated in advance, not handed out at the table; late papers guarantee uninformed decisions.
4. **Quorum** — the minimum attendance for decisions to be valid. Checking it protects the organisation, not the chair's convenience.
5. **Minutes** — the record of **decisions** and **actions**, not a transcript. Each action needs an owner and a date: "S. Patel to circulate the revised rota by 20 March."
6. **Follow-up** — actions tracked and reviewed at the next meeting. An action list nobody revisits is the most common failure in meeting administration.

The chair runs the meeting; the secretary protects its process and record. Keeping those roles distinct prevents the record being shaped by the person arguing the case.

## Serving customers well

Service quality rests on three things: **access** (can the customer reach you), **responsiveness** (how quickly and honestly you reply) and **resolution** (is it actually fixed). A complaint is information — usually the cheapest source of it.

A workable complaint route: acknowledge within a stated time, record the facts, investigate with someone independent of the original decision, respond in writing with reasons, and record what changes as a result. **Learning** is the stage most often skipped, which is why the same complaint recurs.

**Confidentiality and boundaries** matter: a customer's frustration does not entitle anyone to disclose another customer's information, and staff should know the escalation point when a demand exceeds their authority.

## Competing priorities

Everything urgent is not important. A simple two-question test:

- **Urgent and important** — do it now, personally.
- **Important, not urgent** — schedule it; this is where planning, quality and prevention live, and it is the quadrant that gets sacrificed.
- **Urgent, not important** — delegate or negotiate, often someone else's urgency.
- **Neither** — remove it.

When two deadlines genuinely clash, the professional response is to **escalate with options**, not to silently pick one: "Both are due Friday. I can complete the board pack or the audit evidence; the board pack needs a decision by Wednesday to be done properly." Stating the consequence is what allows a manager to choose.

**Triage** — a short, consistent rule set applied at the point work arrives — is what stops the loudest request winning by default.`,
      example: `## Example: three things at once

**Scenario.** At 9:10 on a Monday, an administrator has: (a) a board pack due at 5pm; (b) a customer on the phone whose delivery has not arrived, angry and asking for a refund; (c) a colleague asking for last month's figures "sometime today".

**Response, reasoned:**

1. **The phone call first, briefly.** The customer is live and escalating; a two-minute acknowledgement stops the situation worsening and is the only item with a person waiting. Take the facts, log the complaint, confirm when they will hear back — then end the call.
2. **The board pack next.** It is important and has a hard deadline that affects other people's decisions. Work in one block, because switching between tasks doubles the error rate on figures.
3. **The colleague's figures later, with a stated time** — "by 4pm" — rather than "sometime today". A specific commitment turns an open request into a scheduled task, and the colleague can plan around it.
4. **The complaint follow-up is diarised, not remembered.** Investigating it needs the delivery system and possibly the courier, which takes longer than a phone call; the acknowledgement bought the time to do it properly.

**Judgement.** None of this is heroic multitasking. It is triage with reasons: live person, hard deadline affecting others, then a negotiated later slot. The failure mode is answering the loudest request and delivering the board pack late and wrong.`,
      practise: `## Activity 1 — Prioritise with reasons

Rank these and justify the top two. A: a director wants a room booked for Thursday. B: statutory returns due in three working days, not started. C: a colleague asks for a template you have used before. D: a customer email complaining about being overcharged, received two days ago.

**Model answer**

- Top: **B**, the statutory returns. They carry a legal deadline, cannot be compressed if something goes wrong, and a late filing exposes the organisation to penalty — so the work must start early enough to absorb problems.
- Second: **D**, the complaint. It is already two days old, has a person affected and a deadline implied by the complaint procedure, and a delayed response escalates the risk of a formal complaint or regulator involvement.
- Then **A**, which is quick and has a Thursday deadline, so it can be done today in a short slot. Last is **C**, which is a request for help rather than a deadline; the honest response is to send the template with a note, or say when you can.
- The reasoning matters more than the order: legal deadline, then time-sensitive person affected, then quick commitments, then favours.

## Activity 2 — Write the action

Turn this into two properly recorded actions: "We discussed the stationery cupboard and someone needs to sort out the ordering, and we should probably review the supplier at some point."

**Model answer**

- Action 1: "J. Okafor to confirm the current stationery supplier contract terms and circulate a comparison of two alternatives by 27 March."
- Action 2: "A. Begum to review stock levels against usage for the last quarter and propose a reorder point for the five highest-use items by 3 April."
- Each has an owner, a specific deliverable and a date, so it can be tracked and closed. "Someone needs to sort out the ordering" has no owner and will not happen; "review the supplier at some point" has no date and cannot be chased.`,
      check: [
        {
          prompt: "What should minutes primarily record?",
          options: [
            "Everything each person said",
            "Decisions made and actions agreed, with owners and dates",
            "Only the agenda items",
            "The chair's opinion of the discussion",
          ],
          answer: "Decisions made and actions agreed, with owners and dates",
          feedback:
            "Minutes are a working record, not a transcript. Without owners and dates, actions cannot be tracked and decisions cannot be evidenced.",
        },
        {
          prompt: "Two deadlines clash and both cannot be met. What is the most professional response?",
          options: [
            "Complete the easier one and say nothing",
            "Work late and hope both are finished",
            "Escalate early with the options and the consequence of each",
            "Ask a colleague to do one without telling the manager",
          ],
          answer: "Escalate early with the options and the consequence of each",
          feedback:
            "Escalating with options lets a manager make an informed decision while there is still time. Silence or private workarounds remove the choice from the person accountable for it.",
        },
        {
          prompt: "Which stage of complaint handling is most often missed, and why does it matter?",
          options: [
            "Acknowledging the complaint — it delays the response",
            "Learning from the complaint — without it the same failure recurs",
            "Investigating the complaint — it takes too long",
            "Responding in writing — it creates a record",
          ],
          answer: "Learning from the complaint — without it the same failure recurs",
          feedback:
            "Acknowledging, investigating and responding close the individual case. Only learning changes the process, which is why repeat complaints usually indicate a skipped stage.",
        },
      ],
      recap: [
        "Meetings need purpose, agenda, papers, quorum, minutes of decisions and actions, and follow-up.",
        "Complaint handling: acknowledge, investigate independently, respond with reasons, learn, record.",
        "Prioritise by urgency and importance; protect the important-not-urgent work.",
        "When deadlines clash, escalate early with options and consequences.",
      ],
    },
  ],

  "BI 1.1": [
    {
      key: "l1",
      title: "Mapping processes and finding the root cause",
      objective:
        "Map a process to expose delay and duplication, distinguish value-adding from non-value-adding steps, and use 5 Whys, fishbone analysis and Pareto reasoning to find the root cause.",
      minutes: 19,
      understand: `## Map what actually happens

A process map shows the steps, decisions and hand-offs in a piece of work. Two rules make it useful: map the process **as it is**, not as the procedure says it should be, and include the **hand-offs**, because most delay lives between people rather than inside a step.

Common forms:

- **Flowchart** — steps as boxes, decisions as diamonds, the flow as arrows.
- **Swimlane** — the same flow divided into lanes by role or department, which makes waiting time and rework visible.
- **Value stream** — adds time to each step so total cycle time can be calculated.

For each step ask: does this **add value** for the customer, is it a **necessary non-value step** (a legal check, for example), or is it **waste** (duplication, waiting, rework, unnecessary approval)? Only the third can be removed outright; the second should be made as efficient as possible.

## Finding the cause, not the symptom

**5 Whys.** Ask "why" repeatedly until the answer is a cause you can act on, not a person to blame.

Problem: invoices take 12 days to approve.
1. Why? They wait for the manager's signature.
2. Why? Approval is only done in a weekly meeting.
3. Why? The manager believes signing in person is a control.
4. Why does that matter? There is no evidence anyone checks the invoice beyond the signature.
5. Why not? The procedure never defined what the check should be.

Root cause: an undefined control, not a slow manager. The action is to define the check and delegate approval within limits — which is a different intervention from chasing signatures.

**Fishbone (Ishikawa).** Groups possible causes into categories so a team looks beyond the obvious: people, process, equipment, materials, measurement, environment. Useful when a problem has several contributing causes.

**Pareto.** Typically a small number of causes produce most of the effect — often roughly 80% from 20%. Rank causes by frequency and fix the largest first. Two causes accounting for 70% of complaints are a better starting point than ten small ones.

## Evidence before opinion

Count before concluding. "Staff say approval is slow" is a perception; "the median wait between submission and approval is 6.4 working days, of which 5.2 is time in the manager's queue" is a diagnosis, because it locates the delay precisely.`,
      example: `## Example: a 12-day invoice process

**Scenario.** Suppliers complain that invoices take up to 12 working days to be approved and paid. A swimlane map shows: post opening (administrator), scanning (administrator), matching to purchase order (finance assistant), query resolution (buyer), approval (manager), payment run (finance).

**What the map reveals:**

- Time in each **step** totals 40 minutes. Time **waiting** between steps totals 11 days. The work is not slow; the queues are.
- Two hand-offs create most of the wait: scanned invoices sit in a folder until someone checks it, and approvals wait for a weekly meeting.
- There is **rework**: 18% of invoices go to the buyer because no purchase order number is quoted — the same failure identified at the source in the purchase requisition.

**Pareto on the rework.** Of 60 queries last month, 41 (68%) were missing purchase order numbers, 11 were price mismatches, 8 were duplicates. Fixing the requisition form addresses two-thirds of the queries.

**Root cause.** Using 5 Whys on the queue: invoices wait because nobody owns the checking folder between 10am and 2pm; that happens because the task is not in anyone's job description; that is because the process was designed when there were two staff and never reviewed.

**Actions, in order of effect:**

1. Make the purchase order number mandatory on the requisition form — removes 68% of queries at source.
2. Assign named ownership of the invoice folder by shift — removes the midday queue.
3. Delegate approval under £500 to the team leader — removes the weekly meeting bottleneck for most invoices.

**Judgement point.** None of these actions require new software, which is what the team originally asked for. Mapping the process first is what made the cheaper interventions obvious.`,
      practise: `## Activity 1 — Run the 5 Whys

A weekly team report is consistently submitted two days late. Run a 5 Whys analysis and state one action. (4 marks)

**Model answer**

1. Why late? The figures are not ready by the deadline.
2. Why not ready? Two team members submit their data late.
3. Why late? They wait for a monthly export from a system they cannot access.
4. Why can they not access it? Access was requested once and never granted.
5. Why was it not followed up? There is no record of access requests, so nobody knows one is outstanding.

Action: create a simple access request log with an owner and a review date, and grant the two outstanding requests this week. Note that the action addresses the cause — an unmanaged request — rather than telling people to submit on time, which would leave the cause in place.

## Activity 2 — Choose the target

A complaints log shows: 34 late deliveries, 22 wrong items, 19 late deliveries, 12 invoicing errors, 9 late deliveries, 6 damaged goods, 4 website errors. What should be tackled first and why? (4 marks)

**Model answer**

- Late deliveries, counted as one cause: 34 + 19 + 9 = 62 of 106 complaints, about 58%. It is the largest single cause and it appears repeatedly across the log, which suggests a systemic issue rather than isolated error.
- Tackling it first follows Pareto reasoning: a fix that halves late deliveries removes roughly 29% of all complaints, more than eliminating invoicing errors and damaged goods combined.
- The next target would be wrong items (22), because together with late deliveries it accounts for most of the volume. Invoicing errors and website errors are smaller and can follow.
- The reasoning matters: ranking by the loudest complaint, or by the easiest fix, would miss the largest source of dissatisfaction.`,
      check: [
        {
          prompt: "Why should a process be mapped as it actually operates rather than as the procedure states?",
          options: [
            "Because procedures are always wrong",
            "Because delay and rework usually sit in the gap between the procedure and real practice",
            "Because auditors prefer it",
            "Because staff will not follow a map of the procedure",
          ],
          answer: "Because delay and rework usually sit in the gap between the procedure and real practice",
          feedback:
            "The purpose of mapping is to find where time and quality are lost. A map of the intended process hides the workarounds and queues that cause the problem.",
        },
        {
          prompt: "In a swimlane map, invoices spend 40 minutes being worked on and 11 days waiting. What does this indicate?",
          options: [
            "The staff are too slow",
            "The problem is queueing between steps, not the work itself",
            "The process needs more staff in every step",
            "The map is wrong",
          ],
          answer: "The problem is queueing between steps, not the work itself",
          feedback:
            "Total processing time is under an hour; the delay is waiting. Improvements must target hand-offs, ownership of queues and approval timing rather than the speed of individual tasks.",
        },
        {
          prompt: "What makes 5 Whys effective as a technique?",
          options: [
            "It identifies who is responsible for the problem",
            "It moves from the visible symptom towards an actionable cause",
            "It guarantees the process will be faster",
            "It replaces the need for data",
          ],
          answer: "It moves from the visible symptom towards an actionable cause",
          feedback:
            "The technique is for finding causes, not culprits. It should be supported by data, since asking why five times without evidence produces plausible stories.",
        },
      ],
      recap: [
        "Map the process as it is, including hand-offs, because delay hides between steps.",
        "Separate value-adding, necessary non-value-adding and waste steps.",
        "5 Whys finds an actionable cause; fishbone broadens the search; Pareto ranks by impact.",
        "Count before concluding — locate the delay in minutes and days, not in opinion.",
      ],
    },
  ],

  "BI 1.2": [
    {
      key: "l1",
      title: "Improvement projects: measuring the baseline and embedding the change",
      objective:
        "Define a baseline and a meaningful measure for an improvement, set a target that can be evaluated, and plan how the change becomes standard practice.",
      minutes: 18,
      understand: `## Start with a baseline

A **baseline** is the measured position before any change. Without it, improvement is an opinion: a team that feels busier has no way to show whether the process improved or deteriorated.

Good measures are:

- **Specific** — what exactly is counted, over what period, from what source.
- **Available** — obtainable without inventing new bureaucracy; existing systems usually hold the data.
- **Comparable** — measured the same way before and after, so the comparison is valid.
- **Hard to game** — a measure that improves when the work gets worse is a bad measure. "Calls answered per hour" improves if staff hang up quickly.

Choose a small set: one **outcome** measure (what the customer or organisation experiences, such as average days to resolve) and one or two **process** measures (what the team controls, such as percentage of cases with complete information at first contact). Outcome measures show whether it worked; process measures show why.

## Targets that can be evaluated

A target needs a number, a date and a comparison: "reduce average resolution time from 9.2 to 5 working days by 30 June, without increasing rework above 3%". The second clause matters — improvement that pushes the problem downstream is not improvement.

**Piloting** on a small scale first is a control, not a delay: it limits the cost of being wrong and gives evidence before commitment.

## Embedding the change

Most improvements decay because only the activity changed, not the system around it. To make it stick:

1. **Standardise** — update the procedure, the form, the template and the induction pack.
2. **Assign ownership** — a named person responsible for the measure, not a committee.
3. **Make it visible** — report the measure where the team already looks, such as a weekly huddle or a shared dashboard.
4. **Remove the old route** — if the old spreadsheet remains usable, it will be used.
5. **Train and support** — including for people who join later.
6. **Review after the project ends** — a 30 and 90-day check catches drift while it is still cheap to correct.

**Benefits realisation** is the discipline of checking whether the promised benefit actually appeared. Many improvement projects report success at launch and are never measured again.

**Resistance** to an improvement is often about workload during transition or a belief that the change will not last. Involving the people who do the work in designing the measure addresses both, because they can see what will be counted and trust the number.`,
      example: `## Example: reducing missed appointments

**Scenario.** A clinic has 14% of appointments missed, wasting clinical time and delaying other patients.

**Baseline.** Measured over eight weeks from the booking system: 1,412 appointments, 198 missed (14.0%). No-shows are highest on Monday mornings and for appointments booked more than four weeks ahead.

**Measures.** Outcome: missed appointment rate. Process: percentage of appointments confirmed 48 hours in advance, and percentage booked within two weeks. The second guards against a false improvement — the rate could fall simply by booking everyone sooner, which would be a different change.

**Target.** Reduce the missed rate from 14% to under 9% within three months, with confirmation coverage above 80%, and no increase in the average wait for an appointment.

**Pilot.** Two clinicians, four weeks: text confirmation 48 hours ahead with a one-tap reschedule link, and reception calling patients with appointments booked over six weeks ahead.

**Result.** In the pilot group the rate fell from 14.3% to 8.1%; confirmation coverage reached 86%. In the control group it stayed at 13.9%. Because the comparison group existed, the fall can be attributed to the change rather than to seasonal variation.

**Embedding.** The confirmation step is added to the booking procedure, reception's daily task list now includes the 48-hour run, the measure is reported at the weekly huddle, and the old manual reminder sheet is withdrawn. A 30-day and 90-day review are diarised.

**Judgement point.** The pilot also found that 11% of texts failed because numbers were recorded incorrectly at registration — a second cause, now being addressed at the point of booking. Improvement is a cycle, not a single fix.`,
      practise: `## Activity 1 — Define the measure

An office wants to reduce the time taken to answer client emails. Write a baseline definition, one outcome measure and one process measure, and explain the risk of measuring only the outcome.

**Model answer**

- Baseline: for a four-week period, using the shared inbox timestamps, record the median hours between an email arriving during working hours and the first substantive reply. Median rather than mean, because a few very old emails would distort an average.
- Outcome measure: median first-reply time in working hours.
- Process measure: percentage of emails replied to within one working day, and percentage requiring a follow-up because the first reply was incomplete.
- Risk of measuring only the outcome: reply time can be improved by sending fast, unhelpful holding replies. The completeness measure guards against that, which is why an outcome needs a companion process measure.

## Activity 2 — Plan the embedding

A team has cut stationery spend by 30% using a central ordering point. List three actions to stop it reverting, and one measure you would report. (4 marks)

**Model answer**

- Update the purchasing procedure and the induction pack so the central ordering route is the only stated method, and withdraw individual supplier accounts.
- Give one named person ownership of the monthly spend report and a review at the team meeting, so drift is visible early rather than at year end.
- Brief the two people who order most often on why the change was made and what to do when they need something urgently, since an exception route that is unclear will be bypassed.
- Measure: stationery spend per month against the pre-change baseline, plus the number of orders placed outside the central route. The second is the early warning: spend can look fine for a month or two while off-route orders accumulate.`,
      check: [
        {
          prompt: "Why is a baseline essential to an improvement project?",
          options: [
            "It makes the project plan look complete",
            "It provides the comparison that shows whether the change actually improved anything",
            "It replaces the need for a target",
            "It proves the team was performing badly",
          ],
          answer: "It provides the comparison that shows whether the change actually improved anything",
          feedback:
            "Without a measured starting point, any change can be claimed as an improvement. The baseline is what makes the claim testable.",
        },
        {
          prompt: "Which is the strongest target?",
          options: [
            "Improve invoice processing",
            "Process invoices faster",
            "Reduce average invoice processing time from 12 to 5 working days by 30 June",
            "Make the finance team more efficient",
          ],
          answer: "Reduce average invoice processing time from 12 to 5 working days by 30 June",
          feedback:
            "It has a measure, a starting point, an end point and a date, so success or failure can be judged. The others cannot be evaluated.",
        },
        {
          prompt: "Which action most reliably stops an improvement reverting to the old practice?",
          options: [
            "Sending an email announcing the change",
            "Withdrawing the old route and updating the procedure and induction",
            "Running a celebration event",
            "Asking managers to remind staff",
          ],
          answer: "Withdrawing the old route and updating the procedure and induction",
          feedback:
            "Embedding works by changing the system — documents, access and default routes. Announcements and reminders rely on memory and decay.",
        },
      ],
      recap: [
        "A baseline makes improvement measurable; choose specific, comparable measures that are hard to game.",
        "Pair an outcome measure with a process measure so speed is not bought with quality.",
        "Targets need a number, a date and a comparison.",
        "Embed by standardising, assigning ownership, making the measure visible and removing the old route.",
      ],
    },
  ],

  "TL 1.1": [
    {
      key: "l1",
      title: "Leading, delegating and motivating a team",
      objective:
        "Distinguish leadership from management, choose a leadership style that fits the situation, delegate a task so it is genuinely owned, and motivate through the work itself.",
      minutes: 18,
      understand: `## Leadership and management

**Management** is about organising resources and controlling work so objectives are met: planning, allocating, monitoring, correcting. **Leadership** is about direction and commitment: setting a direction people believe in, and getting voluntary effort rather than compliance. A team needs both; a well-managed team with no leadership follows the process slowly, and a well-led team with no management is enthusiastic and disorganised.

**Styles**, each useful in the right conditions:

- **Autocratic** — the leader decides. Fast and necessary in a safety incident or a legal deadline, corrosive if it is the default.
- **Democratic** — decisions shared after consultation. Better decisions and commitment where there is time and expertise in the team.
- **Laissez-faire** — the team decides within agreed boundaries. Works with experienced, motivated people; fails with unclear standards.
- **Situational** — the style adapts to the person and the task: more direction for someone new to a task, more delegation for someone experienced.

The mistake is having one style and applying it to everyone. The skill is reading competence and confidence on a specific task.

## Delegation that works

Delegation is not dumping. It transfers a task **and** the authority to complete it, while accountability for the outcome stays with the delegator.

A workable sequence:

1. **Choose the right task** — delegable if it is repeatable, has a clear outcome and is not confidential or a core managerial judgement.
2. **Define the outcome**, not just the steps: what must be true when it is finished, and by when.
3. **Give authority and resources** — access, budget, permission to contact people. Delegation without authority guarantees failure.
4. **Agree checkpoints** — when to review, and what to escalate. Checkpoints protect against both silence and micromanagement.
5. **Review the outcome and give credit publicly.** Taking the credit for delegated work ends voluntary effort immediately.

**Micromanagement** is checking so often that the person cannot think; **abdication** is not checking at all. Agreed checkpoints are the middle ground.

## Motivation through the work

Herzberg's motivators — achievement, recognition, responsibility, advancement, the work itself — are supplied by how work is designed, not by rewards. Three practical levers:

- **Whole tasks** — give someone a complete piece of work with a visible outcome rather than a fragment they never see finished.
- **Autonomy within standards** — agree what good looks like, then let them decide how.
- **Feedback that names the effect** — "the client renewed because your report was clear" motivates more than "good work".

Fairness matters too: motivation collapses where people believe effort is not recognised consistently.`,
      example: `## Example: delegating the monthly board report

**Scenario.** A team leader compiles a monthly report for the board, taking a full day. A capable administrator has asked for more responsibility.

**Weak delegation.** "Can you do the monthly report from now on? Let me know if you get stuck." This transfers the task without the outcome, the authority or the checkpoints, and the first the leader hears may be a board member asking why the figures are wrong.

**Strong delegation:**

1. **Outcome** — "The report must be with the board by the 5th, contain the four agreed sections, and reconcile to the finance dashboard. Last month's version is the standard."
2. **Authority** — access to the dashboard and the case system, and permission to request figures directly from the two team leaders.
3. **Checkpoints** — a 20-minute review on the 2nd with draft figures, and an escalation rule: anything where the numbers do not reconcile comes to the leader immediately rather than being estimated.
4. **Support** — the leader sits with them for the first month's compilation, then reviews only the draft.
5. **Credit** — the covering note names the administrator as author, and the improvement they suggested to the complaints section is adopted.

**Reasoning.** The outcome replaces step-by-step instruction, which is what makes it ownership rather than dictation. The checkpoints are specific and few, so they are a safety net rather than surveillance. Naming the author is not a courtesy; it is the recognition that sustains the motivation the extra responsibility was meant to create.

**Judgement point.** If the first draft is late, the response is to examine the checkpoints — was the 2nd realistic, was access granted in time — rather than to take the task back. Taking it back teaches the team that responsibility is withdrawn at the first difficulty.`,
      practise: `## Activity 1 — Choose the style

For each situation, name the most appropriate leadership style and justify it in one sentence.

1. A fire alarm has sounded and two visitors are unaccounted for.
2. The team must choose between two rota patterns for next quarter.
3. An experienced administrator is preparing a funding bid they have delivered successfully twice before.

**Model answer**

1. Autocratic — in an emergency, speed and a single clear instruction matter more than consultation, and ambiguity costs time that may matter.
2. Democratic — both patterns affect everyone, the team holds the information about their own availability, and consultation improves both the decision and commitment to it.
3. Laissez-faire within agreed boundaries — competence and experience are high, so the leader should agree the deadline and the standard and then stay out of the method, reviewing at agreed points.

## Activity 2 — Fix the delegation

A manager delegates a supplier review by email: "Please sort out the supplier review. It is urgent." Rewrite it as a delegation with an outcome, authority and a checkpoint. (4 marks)

**Model answer**

- "Please review our three stationery suppliers against price, delivery reliability and contract terms. I need a one-page recommendation on whether to stay with the current supplier or move, by Friday 20th. You have authority to contact all three for quotes and I have copied you into the contract folder. Send me your draft shortlist on Wednesday so we can check the criteria before you approach them, and come to me immediately if any supplier refuses to quote."
- It adds a defined outcome (three criteria, one page, a decision), a date, the authority to act (contacting suppliers, folder access), and a checkpoint before the expensive step. "Sort it out, urgently" leaves the standard, the scope and the deadline to guesswork, which is how delegation fails.`,
      check: [
        {
          prompt: "What is the key difference between leadership and management?",
          options: [
            "Leadership is for senior staff; management is for supervisors",
            "Management organises and controls work; leadership provides direction and commitment",
            "Leadership is about planning; management is about motivation",
            "They are the same thing described differently",
          ],
          answer: "Management organises and controls work; leadership provides direction and commitment",
          feedback:
            "Both are needed at every level. Management maintains reliable delivery; leadership generates direction and voluntary effort.",
        },
        {
          prompt: "Which delegation is most likely to fail?",
          options: [
            "Agreeing the outcome, authority and checkpoints",
            "Handing over a task with no access to the systems needed to complete it",
            "Reviewing the finished work with the person who did it",
            "Giving credit publicly for delegated work",
          ],
          answer: "Handing over a task with no access to the systems needed to complete it",
          feedback:
            "Responsibility without authority cannot succeed. Access and resources are part of the delegation, not a detail to sort out later.",
        },
        {
          prompt: "Which action best builds intrinsic motivation?",
          options: [
            "A cash bonus for completing tasks",
            "Giving someone a complete piece of work with visible outcomes and autonomy over method",
            "Increasing supervision to prevent errors",
            "Promising promotion at an unspecified future date",
          ],
          answer: "Giving someone a complete piece of work with visible outcomes and autonomy over method",
          feedback:
            "Whole tasks, autonomy and recognition supply Herzberg's motivators. A bonus is extrinsic, and tighter supervision reduces autonomy.",
        },
      ],
      recap: [
        "Management maintains delivery; leadership creates direction and commitment.",
        "Match style to the situation: autocratic in emergencies, democratic where expertise and commitment matter.",
        "Delegate the outcome, authority, resources and checkpoints — accountability stays with the delegator.",
        "Motivate through whole tasks, autonomy and recognition of the effect of the work.",
      ],
    },
  ],

  "TL 1.2": [
    {
      key: "l1",
      title: "Performance management and developing people",
      objective:
        "Run a performance cycle with clear objectives, give feedback that changes behaviour, address underperformance fairly, and choose development that fits the gap.",
      minutes: 19,
      understand: `## The performance cycle

Performance management is a continuous cycle, not an annual event:

1. **Set objectives** — specific, measurable, achievable, relevant and time-bound, agreed rather than imposed.
2. **Support** — resources, training, coaching, removal of obstacles.
3. **Review** — regular one-to-ones plus a formal review, against evidence.
4. **Develop** — address gaps and prepare for the next period.

A **one-to-one** is the engine of the cycle: short, regular, focused on progress, obstacles and support. An annual appraisal that surprises the employee is evidence that the one-to-ones were not happening.

Objectives should describe an outcome and a standard, not an activity: "reduce invoice query turnaround to under two working days by 31 March" rather than "work on invoice queries".

## Feedback that changes behaviour

Feedback works when it is specific, timely, behavioural and forward-looking:

- **Situation** — when and where.
- **Behaviour** — what was actually observed, not inferred motive.
- **Impact** — the effect on the work, the team or the customer.
- **Forward** — what to do next time.

"The report went out on Thursday with three unchecked figures; the board had to be corrected on Monday; next time please reconcile to the dashboard before sending and flag anything unresolved."

Praise follows the same structure. "You were great" is pleasant and useless; "you spotted the duplicate payment before it was made, which saved us a recovery process" tells the person what to repeat.

## Addressing underperformance

Underperformance is usually one of four things, and the response differs:

- **Cannot** — a skills or knowledge gap. Response: training, coaching, practice.
- **Does not know** — the standard was never made clear. Response: clarify the standard and confirm understanding.
- **Will not** — a motivation or attitude issue. Response: a direct conversation about expectations and consequences.
- **Not enabled** — obstacles, unclear priorities, inadequate tools. Response: remove them; blaming the person is unjust.

The fair sequence is informal first: a private conversation, the specific gap, the required standard, the support offered, and a review date, recorded. If nothing changes, the formal capability or disciplinary procedure applies — according to the organisation's policy and with HR advice, not improvised.

**Records** matter: notes of conversations, agreed actions and review dates protect both the employee and the organisation, and are usually what a formal process depends on.

## Developing people

Choose the method that fits the gap: a **course** for new knowledge; **coaching** for judgement and confidence; **mentoring** for career perspective; **shadowing** or **stretch projects** for experience; **qualifications** for a recognised standard. Development that is not linked to a gap, or to the person's ambitions, is a tick-box exercise that consumes budget and goodwill.

**Fairness** underpins all of it: consistent standards, equal access to development, and decisions that can be explained.`,
      example: `## Example: a capable administrator who has become unreliable

**Scenario.** An administrator with six years' service has missed three deadlines in two months and made two data-entry errors. Previously reliable.

**Step 1 — Diagnose before acting.** The manager reviews the pattern: all three deadlines fell in weeks when the team was covering two absences, and both errors involved a new system screen introduced last month. The likely causes are workload and a skills gap, not attitude — "not enabled" and "cannot".

**Step 2 — Conversation, with evidence and no assumptions.** "In the last two months three deadlines were missed — the 12th, the 26th and the 3rd — and two records had the wrong client code. That is not like you. What has changed?" The question is genuine, because the manager's hypothesis may be wrong.

**Step 3 — Agree actions.** Redistribute the overflow inbox during absences; a 30-minute session on the new screen with practice records; a two-week check-in. Written down and shared, so the agreement is not remembered differently by each side.

**Step 4 — Support and review.** The manager protects the time for the training rather than hoping it happens, and reviews at two weeks with the error log in front of them.

**Step 5 — If nothing changes.** After a fair review period, the formal capability procedure applies with HR involvement: a written statement of the standard, a support plan and a review timetable. The earlier notes make that process possible.

**Judgement point.** The commonest failure is to skip straight to a formal warning, which damages trust and may be procedurally unfair if the cause was workload. The second commonest is to say nothing and let resentment build — which is neither kind nor fair.

**Fairness check.** Would the manager apply the same standard to another team member in the same position, and can they show it? That test is what makes performance management defensible.`,
      practise: `## Activity 1 — Write an objective

Turn "improve customer service" into a performance objective for a reception administrator, and explain what makes it usable.

**Model answer**

- "By 31 March, reduce the average time to respond to client enquiries logged at reception from 2 working days to within 1 working day, measured from the enquiry log, while maintaining a satisfaction rating of at least 4 out of 5 on the post-enquiry survey."
- It is usable because it names the measure, the starting point, the target, the date and a guard against improving one thing at the expense of another. "Improve customer service" cannot be reviewed: neither the employee nor the manager could say whether it had been achieved.

## Activity 2 — Handle the conversation

A team member's work is accurate but they refuse to use the shared case system, keeping notes in a personal notebook. Write the opening of the conversation and state the standard you would set. (4 marks)

**Model answer**

- Opening: "I want to talk about the case notes. I have noticed that the last month's cases for your clients are in your notebook rather than the case system, so when you were off last week nobody could answer a client's question about their case. The standard is that case notes go on the system the same day. Can we look at why the notebook works better for you, because I would rather fix the reason than police the rule?"
- Standard: all case notes recorded on the system the same working day; notebook use only for temporary notes transferred the same day.
- The opening states the observed behaviour and its effect, names the standard, and asks about the obstacle — which is what distinguishes diagnosing from accusing. It also records that the conversation happened, and a review date should follow.`,
      check: [
        {
          prompt: "An employee misses deadlines because the standard was never explained. Which category of underperformance is this?",
          options: ["Cannot", "Does not know", "Will not", "Not enabled"],
          answer: "Does not know",
          feedback:
            "The gap is clarity, so the response is to define the standard and confirm understanding. Training would not fix a standard that was never set.",
        },
        {
          prompt: "Which feedback is most likely to change behaviour?",
          options: [
            "You need to be more careful",
            "You are not really a details person",
            "Three figures in Thursday's report were unchecked, so the board had to be corrected; please reconcile to the dashboard before sending",
            "Everyone needs to raise their game",
          ],
          answer: "Three figures in Thursday's report were unchecked, so the board had to be corrected; please reconcile to the dashboard before sending",
          feedback:
            "It names the situation, the behaviour, the impact and the required action. The others are general or label the person rather than the behaviour.",
        },
        {
          prompt: "Why are written notes of a performance conversation important?",
          options: [
            "They are required by law in every case",
            "They evidence what was agreed and support any later formal process",
            "They replace the need for a review date",
            "They allow the manager to avoid speaking to the employee again",
          ],
          answer: "They evidence what was agreed and support any later formal process",
          feedback:
            "Records make the process fair and defensible for both sides. They do not replace ongoing conversation or a review date.",
        },
      ],
      recap: [
        "Performance management is a cycle: objectives, support, review, development — with regular one-to-ones.",
        "Objectives need a measure, a starting point and a date to be reviewable.",
        "Give feedback on situation, behaviour, impact and next step — never on personality.",
        "Diagnose underperformance as cannot, does not know, will not or not enabled before responding.",
      ],
    },
  ],
};