// T Level Management and Administration (City & Guilds 8715) — occupational specialisms.
// One topic set per verified specialism. A student only sees the specialism recorded
// on their enrolment: Business Support, Business Improvement or Team Leadership and
// Management.

export const specialisms = ["Business support", "Business improvement", "Team leadership and management"];

export const specialismTopics = [
  {
    ref: "BS 1.1",
    title: "Administrative systems, records and information management",
    component: "Business support",
    summary: "Running the systems that keep an organisation's records accurate, findable and lawful.",
    minutes: 40,
    notes: `## The administrator's core responsibility
Business support keeps the organisation's information usable: the right record, in the right place, available to the right person, for the right length of time.

## Records and filing
- **Naming conventions** — consistent structure (client, document type, date) so records can be found without asking.
- **Version control** — one current version, clearly marked, with earlier versions archived. 'Final_v3_FINAL' is a symptom of missing control.
- **Access permissions** — role-based: staff see what their role needs. Shared drives are not a permissions model.
- **Retention schedule** — how long each record type is kept and what happens at the end (archive, delete, anonymise).
- **Disposal** — secure deletion or shredding, recorded so it can be evidenced.

## Information management and data protection
Collect only what is needed (data minimisation), keep it accurate, and store it securely. A subject access request must be verified, logged and answered within the statutory deadline. Personal data in an email inbox is still personal data — the filing system must include correspondence, not just formal records.

## Systems in practice
- **Diary and room management** — avoid double-booking; publish the owner of each booking.
- **Procurement basics** — raise a purchase order before buying, check delivery against the order, and reconcile the invoice. Three-way matching (order, delivery note, invoice) is the control that prevents paying for goods that never arrived.
- **Supplier records** — contacts, agreed terms, performance notes and any incidents.
- **Asset and equipment logs** — what exists, who holds it, when it was last checked.

## Worked example
A college keeps enrolment forms on a shared drive in folders named by year, with no retention rule. Problems: 12-year-old records still held, duplicates for returning learners, and no evidence of who changed what. Fix: one record per learner keyed to a student number, a retention schedule approved by the data protection lead, role-based folders, and a weekly exception report for incomplete files.

## Assessment advice
For a specialism assignment, describe the system, the control that makes it reliable, and the consequence of the control being absent. Practical evidence — a checklist, a filing structure, a completed reconciliation — counts.`,
    objectives: [
      "Apply naming, version control and access principles to a records system",
      "Explain the purpose of a retention schedule",
      "Carry out three-way matching for a purchase",
      "Handle a subject access request correctly",
      "Identify the control that prevents a described administrative error",
    ],
    keyTerms: [
      "Version control — managing one current version of a document with earlier versions archived",
      "Retention schedule — the defined period each record type is kept before disposal",
      "Three-way matching — checking purchase order, delivery note and invoice agree before payment",
      "Role-based access — permissions granted by job role rather than to individuals",
      "Subject access request — a request from an individual for their own personal data",
    ],
    misconceptions: [
      "That a shared drive is secure because it is internal; access must follow roles, not convenience.",
      "That deleting a record ends the obligation; disposal must follow the retention schedule and be evidenced.",
      "That an invoice is proof of delivery; only three-way matching confirms the goods arrived.",
    ],
    examTips: [
      "Name the control and the error it prevents — that pairing is what earns marks.",
      "For a data scenario, state the principle and the practical action.",
      "Use the sequence: what happened, which control failed, what to change.",
    ],
    cards: [
      { front: "What is three-way matching?", back: "Checking that the purchase order, delivery note and invoice agree before the invoice is paid.", difficulty: "medium" },
      { front: "Why does a records system need a retention schedule?", back: "It sets how long each record type is kept and how it is disposed of, meeting legal duties and keeping storage manageable.", difficulty: "easy" },
      { front: "What is version control for?", back: "Ensuring there is one current version of a document, with earlier versions archived, so nobody works from an out-of-date copy.", difficulty: "easy" },
      { front: "What must happen before answering a subject access request?", back: "Verify the requester's identity, then log the request and respond within the statutory deadline.", difficulty: "medium" },
      { front: "Why is role-based access stronger than folder permissions?", back: "It ties access to what a job needs, so it stays correct as people change roles and leaves.", difficulty: "medium" },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "medium",
        prompt: "An invoice arrives for 50 boxes of paper, but the delivery note records 40. Explain what the administrator should do and which control applies.",
        answer: "The administrator should not approve the invoice for payment. Three-way matching requires the purchase order, delivery note and invoice to agree: 40 boxes were delivered against 50 invoiced, so the invoice is queried with the supplier and only the delivered quantity is paid, or a credit note is requested. The discrepancy is logged against the supplier record, and if it recurs the supplier's performance is reviewed. Paying the invoice would remove the only evidence that the shortfall happened.",
        explanation: "Identify the control, the action, and the consequence of ignoring it.",
        markPoints: [
          "Do not approve the invoice",
          "Apply three-way matching",
          "Query with supplier; pay only for goods delivered or obtain a credit note",
          "Log the discrepancy against the supplier record",
          "Explain that paying would remove the evidence",
        ],
        marks: 4,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "BS 1.2",
    title: "Supporting meetings, customers and competing priorities",
    component: "Business support",
    summary: "Preparing and servicing meetings, handling customer contact and organising a workload when everything is urgent.",
    minutes: 40,
    notes: `## Servicing a meeting
**Before:** confirm purpose, attendees, papers and timing; circulate the agenda and papers with enough notice to read them; book the room or link and check the equipment.

**During:** take attendance, record decisions and actions with an owner and a deadline, note any item deferred and why.

**After:** circulate minutes promptly, chase actions, and carry unfinished items to the next agenda. An action without an owner and a date is a wish.

A good **agenda** has items, a lead person and a time allocation. Items are phrased as decisions where possible ('agree the supplier shortlist'), which keeps the meeting outcome-focused.

## Customer service standards
Service standards turn 'good service' into something measurable: response time, resolution time, escalation point, tone. The administrator is often the first and last contact, so the standard is delivered in small moments: acknowledge, explain, give a timescale, confirm what happens next.

**Handling a complaint:** listen fully, acknowledge the impact, establish the facts, explain what you can do and by when, and confirm in writing. Do not promise what you cannot control. Record the complaint so patterns can be analysed.

**Difficult conversations:** separate the person from the problem, use neutral language, and state what you can do rather than only what you cannot.

## Prioritising a workload
- **Urgency vs importance (Eisenhower):** do important-urgent now, schedule important-not-urgent, delegate or batch urgent-not-important, and drop neither.
- **Deadline and dependency:** work that others are waiting for takes priority over work only you are waiting for.
- **Negotiate explicitly:** if two deadlines collide, say so early and offer a choice, rather than silently missing one.

Keep a single task list with dates. A list held in three places is a list that loses items.

## Worked example
On the same morning an administrator has: a board pack due at noon, a client waiting at reception, and a supplier chasing a purchase order. Sequence: greet the client and give a realistic wait (relationship and immediacy), send the purchase order (unblocks a third party, five minutes), then finish the board pack (fixed deadline, highest consequence). Each decision can be justified by urgency, dependency and consequence.

## Assessment advice
For practical tasks, show the artefact: a real agenda, a set of minutes with owners and dates, or a prioritised list with a stated reason for the order.`,
    objectives: [
      "Prepare an agenda and papers for a meeting",
      "Produce minutes that record decisions, owners and deadlines",
      "Apply a customer service standard to a complaint",
      "Prioritise competing tasks using urgency, importance and dependency",
      "Negotiate a deadline conflict early and explicitly",
    ],
    keyTerms: [
      "Agenda — the ordered list of items, lead person and timing for a meeting",
      "Action — a task with a named owner and a deadline agreed in a meeting",
      "Service standard — a measurable commitment to response and resolution",
      "Escalation point — the stage at which an issue is passed to someone with more authority",
      "Urgency and importance — the two dimensions used to order a task list",
    ],
    misconceptions: [
      "That minutes should be a transcript; they are a record of decisions and actions.",
      "That the loudest request is the most urgent; urgency comes from deadline and consequence.",
      "That a complaint should be closed quickly; it should be resolved correctly and confirmed in writing.",
    ],
    examTips: [
      "Every action needs an owner and a date.",
      "State the reason for a priority order, not just the order.",
      "In a service question, quote the standard and show how it was met.",
    ],
    cards: [
      { front: "What should every action in minutes include?", back: "A named owner and a deadline.", difficulty: "easy" },
      { front: "What is the Eisenhower principle used for?", back: "Prioritising by urgency and importance, so important-not-urgent work is scheduled before it becomes a crisis.", difficulty: "medium" },
      { front: "Name the four stages of handling a complaint.", back: "Listen and acknowledge, establish the facts, explain what will happen and when, then confirm in writing.", difficulty: "medium" },
      { front: "Why phrase agenda items as decisions?", back: "It focuses the discussion on an outcome, so the meeting ends with status decision rather than a discussion.", difficulty: "medium" },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "medium",
        prompt: "A client arrives unannounced and angry about a delayed order, ten minutes before a meeting you are minuting. Explain how you would manage the situation.",
        answer: "Greet the customer, acknowledge the frustration and the impact, and take the key details. Explain honestly that you are due in a meeting, give a specific time you will call back, and find a colleague who can begin checking the order immediately if possible. Record the contact so the commitment is traceable, then attend the meeting and take the minutes properly. After the meeting, call back at the promised time with the facts and a resolution or a timescale, and confirm it in writing.",
        explanation: "Acknowledge, give a timescale, keep the commitment, record it — and do not abandon the meeting.",
        markPoints: [
          "Acknowledge the customer and the impact",
          "Give a realistic timescale rather than leaving them waiting",
          "Record the contact and commitment",
          "Deliver the meeting commitment (minutes)",
          "Follow up at the promised time and confirm in writing",
        ],
        marks: 4,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "BI 1.1",
    title: "Mapping processes and finding the root cause",
    component: "Business improvement",
    summary: "Mapping how work actually flows, finding waste and identifying the underlying cause of a problem.",
    minutes: 45,
    notes: `## Start with the process, not the solution
An improvement begins with an accurate map of the process as it. Walk it, watch it, and time it. The map the manager draws from memory is usually wrong in exactly the place the problem occurs.

## Mapping tools
- **Process map / flowchart** — start, steps, decisions, handoffs, end. Handoffs between teams are where delay concentrates.
- **Swimlane map** — one lane per role, so responsibility and waiting are visible.
- **Value stream view** — separate value-adding steps (the customer would pay for them) from non-value-adding steps (waiting, checking, moving, reworking).

## The eight wastes (TIMWOODS)
Transport, Inventory, Motion, Waiting, Over-production, Over-processing, Defects, Skills (unused talent). Lean originally listed seven wastes (TIMWOOD); unused skills is now widely added as the eighth, which gives TIMWOODS. In an office, the most common are waiting (approvals, information), over-processing (duplicate data entry, unnecessary reports) and defects (rework).

## Finding the cause
- **5 Whys** — ask 'why' repeatedly until the answer is a process cause, not a person.
- **Fishbone (Ishikawa)** — group causes into people, process, equipment, materials, environment, management.
- **Pareto (80/20)** — a small number of causes produce most of the effect; fix the biggest bar first.

Beware the blame trap: 'the administrator was careless' is not a root cause. 'The form allows submission without a required field' is.

## Improvement methods
- **PDCA** — plan the change, trial it small, check the data, then adopt or adjust.
- **Kaizen** — incremental improvement led by the people doing the work; low cost, high engagement.
- **Lean** — remove waste; **Six Sigma** — reduce variation using data (DMAIC: define, measure, analyse, improve, control).
- **Standard work** — once improved, document the new method, or it drifts back.

## Worked example
An invoice approval takes 11 days. Mapping shows 6 days waiting for a second signature and 3 days re-keying data between two systems. The root cause is an approval threshold that forces a second signature on every invoice above a low value. Recommendation: raise the threshold, add a monthly sample audit as the control, and remove the duplicate keying with a system integration. Expected saving: 7 days.

## Assessment advice
Show the map and the data. An improvement claim without a baseline and a measure is an opinion.`,
    objectives: [
      "Produce a process map showing steps, decisions and handoffs",
      "Identify value-adding and non-value-adding steps",
      "Classify waste using the eight wastes (TIMWOODS)",
      "Use 5 Whys, fishbone and Pareto to find a root cause",
      "Recommend an improvement with a control that keeps it in place",
    ],
    keyTerms: [
      "Value-adding step — activity the customer would pay for",
      "Handoff — transfer of work between people or teams, where delay usually occurs",
      "Root cause — the process cause of a problem, not the person who noticed it",
      "Pareto principle — a small number of causes produce most of the effect",
      "Standard work — the documented, agreed method that keeps an improvement in place",
      "DMAIC — define, measure, analyse, improve, control",
    ],
    misconceptions: [
      "That the first explanation is the root cause; 5 Whys usually reveals a process or design cause.",
      "That automation fixes a bad process; automating waste produces faster waste.",
      "That an improvement is finished at go-live; without standard work it reverts.",
    ],
    examTips: [
      "Quantify the waste in days, steps or cost.",
      "Distinguish symptom from cause explicitly.",
      "Every recommendation needs a control that stops the problem returning.",
    ],
    cards: [
      { front: "What does TIMWOODS stand for?", back: "Transport, Inventory, Motion, Waiting, Over-production, Over-processing, Defects, Skills (unused talent).", difficulty: "medium" },
      { front: "What is a handoff and why does it matter?", back: "The transfer of work between people or teams; it is where delay and errors concentrate.", difficulty: "medium" },
      { front: "What does Pareto analysis tell you?", back: "That a small number of causes usually produce most of the effect, so fix the largest first.", difficulty: "easy" },
      { front: "Give an office example of over-processing.", back: "Re-keying the same data into a second system, or producing a report nobody uses.", difficulty: "easy" },
      { front: "Why is 'the administrator was careless' not a root cause?", back: "It blames a person instead of identifying the process or design failure that allowed the error.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "analyse",
        difficulty: "hard",
        prompt: "A purchase approval takes 12 working days. Mapping shows: 1 day to raise, 6 days waiting for a manager's signature, 2 days to re-key into the finance system, 3 days waiting for payment authorisation. Analyse the waste and recommend two improvements.",
        answer: "Nine of the twelve days are waiting, which is the dominant waste: six days for a signature and three for authorisation. Two days are over-processing, re-keying data that already exists. Root cause is likely a low-value approval threshold plus a manual handoff into finance. Recommendation one: raise the value threshold so routine purchases need one approval, with a monthly sample audit as the control. Recommendation two: integrate the purchase system with finance to remove re-keying. Together these address nine of the twelve days; the residual one-day raise and is the value-adding work.",
        explanation: "Classify the waste, name the root cause, then recommend with a control and a measure.",
        markPoints: [
          "Waiting identified as the dominant waste (9 of 12 days)",
          "Over-processing: duplicate data entry",
          "Root cause: low approval threshold and manual handoff",
          "Improvement 1 with a compensating control",
          "Recommendation 2: system integration removes re-keying",
          "Measure: approval time in working days",
        ],
        marks: 6,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "BI 1.2",
    title: "Improvement projects: measuring the baseline and embedding change",
    component: "Business improvement",
    summary: "Proving an improvement worked, and making it last after the project team moves on.",
    minutes: 45,
    notes: `## Start with a baseline
An improvement claim is meaningless without a 'before'. Define the measure, collect a baseline over a defined period, and state the target. 'Faster' is not a measure; 'average approval time from 12 to 5 working days, measured over eight weeks' is.

## Choosing measures
- **Outcome measures** — what the customer or organisation cares about (resolution time, error rate, cost per transaction).
- **Process measures** — the steps that drive the outcome (percentage of forms complete on first submission).
- **Balancing measures** — what might get worse elsewhere (quality, staff workload, cost).

Pick few, stable measures. A dashboard of forty indicators is a dashboard nobody reads.

## Running the improvement
1. Baseline and target.
2. Small-scale pilot with a defined scope and end date.
3. Compare pilot against baseline; check the balancing measures.
5. Standardise, then scale.
7. Report the benefit with the calculation shown.

## Benefits and business case
State the benefit in the unit the organisation manages: hours saved per week, cost avoided per year, errors avoided. Be conservative and state the assumption ('based on 40 invoices per week at 12 minutes saved each').

## Embedding the change
An improvement fails at the point attention moves on. Embed with: updated procedure, training, a named process owner, a visual check or part of the system that makes the right way the easy way, and a review date. **Benefits realisation** is the follow-up that confirms the saving was realised rather than claimed.

## Worked example
Baseline: 55% of new client files complete on first submission. Pilot: mandatory fields plus a checklist, four weeks, one team. Result: 88% complete, rework down from 45% to 12% of files. Assumption: 60 new files per month at 20 minutes rework each — 6.6 hours saved per month. Control: checklist rate reported weekly; review at three months.

## Assessment advice
Give the baseline, the intervention, the result and the control. State one limitation of your measurement.`,
    objectives: [
      "Define a baseline, a target and a measure for an improvement",
      "Distinguish outcome, process and balancing measures",
      "Plan a controlled pilot and compare it with the baseline",
      "Quantify a benefit with a stated assumption",
      "Describe the controls that embed an improvement",
    ],
    keyTerms: [
      "Baseline — the measured 'before' state used to judge an improvement",
      "Balancing measure — a measure that checks the improvement is not causing harm elsewhere",
      "Pilot — a small-scale trial with defined scope and duration",
      "Benefits realisation — confirming that the expected benefit actually occurred",
      "Standard work — the documented method that keeps the improvement in place",
    ],
    misconceptions: [
      "That a percentage improvement is enough; without the baseline and period it cannot be checked.",
      "That an improvement should be rolled out everywhere at once; a pilot limits the risk and gives evidence.",
      "That time saved is automatically a cost saving; it is only a saving if the time is redeployed or removed.",
    ],
    examTips: [
      "State the measure, the baseline, the target and the period.",
      "Add a balancing measure to show you considered side effects.",
      "Convert time saved into cost with a stated assumption.",
    ],
    cards: [
      { front: "What is a baseline in an improvement project?", back: "The measured 'before' state, collected over a defined period, against which the improvement is judged.", difficulty: "easy" },
      { front: "What is a balancing measure?", back: "A measure that checks the improvement has not made something else worse, such as quality or staff workload.", difficulty: "medium" },
      { front: "Why pilot an improvement before rolling it out?", back: "It limits risk, produces evidence and reveals problems before they affect everyone.", difficulty: "easy" },
      { front: "When does time saved become a real cost saving?", back: "Only when the time is removed or redeployed to productive work — otherwise it is a capacity gain, not a saving.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "evaluate",
        difficulty: "hard",
        prompt: "A team claims its new checklist cut rework by 30%. Evaluate how convincing this claim is.",
        answer: "The claim needs a baseline, a period and a definition of rework before it can be judged: 30% of what, measured over how long, and counted how? If the baseline was a single bad month, the improvement may be normal variation. The claim is stronger if the measure was defined in advance, collected over comparable periods, and checked against a balancing measure such as processing time or staff workload. Without those, the claim is a plausible but unproven result, and the honest position is 'promising, needs confirmation over a longer period'.",
        explanation: "Judge the evidence, not the percentage.",
        markPoints: [
          "Baseline required, with a defined measure",
          "Period and comparability of the data",
          "Risk of normal variation being read as improvement",
          "Balancing measure to check side effects",
          "Judgement: promising but unproven",
        ],
        marks: 5,
        ao: "AO4",
      },
    ],
  },
  {
    ref: "TL 1.1",
    title: "Leading, delegating and motivating a team",
    component: "Team leadership and management",
    summary: "Choosing a leadership approach that fits the situation, and delegating work so people grow rather than drown.",
    minutes: 45,
    notes: `## Leadership and management
Management is about organising work: planning, allocating, controlling and reporting. Leadership is about direction and commitment: setting the standard, explaining why, and building the confidence to do it. A supervisor needs both, and the balance changes with the situation.

## Styles
- **Autocratic** — decide and instruct. Appropriate for safety-critical or time-critical decisions; corrosive if used constantly.
- **Democratic** — consult before deciding. Improves quality and commitment; slower.
- **Laissez-faire** — set the frame and step back. Works with experienced, motivated people; fails with new starters.
- **Situational leadership** — match support and direction to competence and commitment: direct when new, coach when developing, support when capable but hesitant, delegate when experienced and confident.

There is no best style; there is a best fit for the person and the task.

## Delegation
Delegation transfers a task *and the authority to complete it*, while the manager keeps accountability.

What to delegate: routine, repeatable work; work that develops someone; work only you can do is a bottleneck.

**How to delegate well:** state the outcome and the standard, give the deadline and the boundaries, agree the check-in points, confirm understanding by asking for a restatement, then give credit and take responsibility for failure. Delegation is not dumping.

## Motivation in practice
Herzberg's motivators — achievement, recognition, responsibility, advancement — are usually available to a supervisor at no cost. Public recognition, ownership of a whole task, visible progress and development all raise commitment. Hygiene factors (pay, conditions) must be fair, but fixing them does not motivate.

**Psychological safety** — people will not raise problems if raising them is punished. A leader who says 'tell me early and I will help' gets earlier warnings than one who asks who is to blame.

## Worked example
A new administrator is enthusiastic but unsure of the finance system. Situational leadership: high direction for the first week (demonstrate, observe, check), then reduce direction as competence grows, keep encouragement high, and hand over the monthly reconciliation as a whole task with a check-in date. Delegation includes the outcome, the authority, the deadline and the escalation point.

## Assessment advice
Name the style, justify it from the situation, and state what would make you change approach.`,
    objectives: [
      "Distinguish management from leadership",
      "Select and justify a leadership style for a given situation",
      "Delegate a task with outcome, authority, deadline and escalation",
      "Explain how recognition and autonomy affect motivation",
      "Describe how to create the conditions for people to raise problems early",
    ],
    keyTerms: [
      "Situational leadership — adapting direction and support to the person's competence and commitment",
      "Delegation — entrusting a whole task with the authority to complete it",
      "Accountability — remaining answerable for the outcome of delegated work",
      "Psychological safety — the confidence that raising a problem will not be punished",
      "Span of control — the number of people one manager is responsible for",
    ],
    misconceptions: [
      "That delegation means handing over tasks you dislike; it should develop the person and free capacity for work only you can do.",
      "That a democratic style is always better; in a safety incident, direction is required immediately.",
      "That accountability can be delegated; it stays with the manager.",
    ],
    examTips: [
      "Name the style, then justify it from competence, risk and time.",
      "Every delegation needs four elements: outcome, authority, deadline, escalation.",
      "Link motivation to a specific action, not 'motivate the team'.",
    ],
    cards: [
      { front: "What four things should a delegation include?", back: "The outcome required, the authority to act, the deadline, and when to escalate.", difficulty: "medium" },
      { front: "When is an autocratic style appropriate?", back: "In safety-critical or urgent situations where a decision must be made immediately.", difficulty: "easy" },
      { front: "What does situational leadership adapt to?", back: "The person's competence and commitment — more direction when new, more support when confidence is low.", difficulty: "medium" },
      { front: "Can accountability be delegated?", back: "No — the manager remains accountable for the outcome of delegated work.", difficulty: "medium" },
      { front: "Why does psychological safety improve performance?", back: "People raise problems and mistakes early, so issues are fixed before they escalate.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        prompt: "A team leader must prepare a statutory return due in three days. A experienced colleague offers to help but has never done it. Explain how the leader should delegate and which leadership approach fits.",
        answer: "The task is time-critical with a statutory deadline, so the leader should keep accountability and use a directive approach for the first part: explain the required output, provide the template and last year's return, and set checkpoints at the end of each day. The colleague can be delegated defined sections with the authority to gather the data, a deadline for each section, and a clear escalation point. As competence grows, the leader can reduce direction and review rather than check every figure. This is situational leadership: high direction because competence is low, high support because commitment is high.",
        explanation: "Four delegation elements plus a justified style is the full-mark structure.",
        markPoints: [
          "Directive approach justified by the statutory deadline",
          "Outcome, template and reference material provided",
          "Authority and deadline for each section",
          "Escalation point and daily checkpoints",
          "Direction reduces as competence grows",
        ],
        marks: 5,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "TL 1.2",
    title: "Performance management and developing people",
    component: "Team leadership and management",
    summary: "Setting objectives, giving feedback that changes behaviour, and handling underperformance fairly.",
    minutes: 40,
    notes: `## Performance cycle
Objectives → support and monitoring → review → development. Each stage is a conversation, not a form. Objectives should be specific, measurable, achievable, relevant and time-bound, and linked to the team's purpose so the person can see why it matters.

## Monitoring
Regular one-to-ones (short and frequent beat long and rare), agreed measures, and observation of the work. Record what was agreed, not impressions. Early signals matter: missed deadlines, rising errors, withdrawal from the team.

## Giving feedback
A workable structure: **situation, behaviour, impact, request**.
'In yesterday's handover meeting (situation), the client figures were not mentioned (behaviour). The team could not plan the week (impact). Next time, please lead with the figures. Can you do that?'

Rules: specific, timely, about behaviour rather than personality, and about something the person can change. Praise in public, correct in private. Ask for their view before concluding — the reason for a drop in performance is frequently outside work.

## Handling underperformance
1. Establish the facts and whether the standard was clear.
3. Meet promptly, describe the gap with evidence, and listen.
5. Agree the required standard, the support and a review date.
7. If it continues, follow the organisation's formal capability or disciplinary procedure.

Fairness matters legally as well as ethically: consistency, a chance to improve, a record of the conversation, and no surprises at the formal stage.

## Development
- **70-20-10** — most learning is on the job, some from others, a little from formal training.
- **Stretch assignment** — a whole task just beyond current ability, with support.
- **Coaching** — ask questions rather than supply answers, so the person owns the solution.

## Feedback that changes behaviour
Describe the situation and the behaviour, then the impact, then ask and agree the change. Vague praise ('good work') and vague criticism ('be more proactive') change nothing because neither names the behaviour.

## Worked example
A team member's reports are consistently two days late. Feedback: 'In the last three weeks the Friday report has arrived on Tuesday. That delays the manager's board pack. What is happening at the point you prepare it?' The cause turns out to be waiting for figures from another team — so the fix is a process change, not a warning.

## Assessment advice
Use the performance cycle as your structure, and always link a development action to a specific gap.`,
    objectives: [
      "Set SMART objectives linked to team purpose",
      "Run a one-to-one that records agreements",
      "Give feedback using a specific behaviour-impact model",
      "Handle underperformance fairly and consistently",
      "Select a development action for an identified gap",
    ],
    keyTerms: [
      "SMART objective — specific, measurable, achievable, relevant, time-bound",
      "One-to-one — a regular short meeting to review work, blockers and development",
      "Capability procedure — the formal process for persistent inability to meet the standard",
      "70-20-10 — learning mainly on the job, some from others, a little from formal training",
      "Constructive dismissal risk — resigning in response to a fundamental breach, such as unfair treatment",
    ],
    misconceptions: [
      "That feedback should wait for the annual review; behaviour changes fastest when feedback is close to the event.",
      "That underperformance is always a disciplinary matter; it is often a process, training or clarity problem.",
      "That a formal warning is the first step; the first step is a clear conversation and support.",
    ],
    examTips: [
      "Give feedback as behaviour, impact, then the required change.",
      "Distinguish capability (cannot) from conduct (will not).",
      "Show fairness: consistency, support, a record and a chance to improve.",
    ],
    cards: [
      { front: "What does SMART stand for?", back: "Specific, measurable, achievable, relevant, time-bound.", difficulty: "easy" },
      { front: "What is the difference between capability and conduct?", back: "Capability is being unable to meet the standard despite support; conduct is choosing not to.", difficulty: "medium" },
      { front: "Why are frequent short one-to-ones better than an annual review?", back: "Problems are caught early and feedback is close to the event, when it changes behaviour.", difficulty: "medium" },
      { front: "What three parts make feedback actionable?", back: "The specific behaviour, its impact, and the change required.", difficulty: "medium" },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        prompt: "A team member's reports are consistently two days late. Explain how you would manage this fairly.",
        answer: "Establish the facts first: which deadlines, how often, and what is causing the delay — a process or dependency issue is common. Hold a private conversation that states the specific pattern and its impact on others, and ask for their explanation. Agree a specific action, a date to review, and any support needed, and confirm it in a short written record. If the delay continues despite support, follow the organisation's capability procedure, applying the same standard as for everyone else, so the person is not surprised by a formal stage.",
        explanation: "Diagnose, agree, support, record, then formalise only if needed.",
        markPoints: [
          "Investigate the cause before concluding",
          "Give specific feedback on behaviour and impact",
          "Agree an action and a review date",
          "Record the conversation",
          "Apply the formal procedure only if it continues, consistently",
        ],
        marks: 5,
        ao: "AO3",
      },
    ],
  },
];