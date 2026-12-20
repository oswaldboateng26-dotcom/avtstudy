/**
 * Ascend lessons — T Level Management and Administration (City & Guilds 8715).
 * Core 3.2 People and teams · Core 4.1 Quality · Core 4.2 Compliance and audit.
 */
export const peopleLessons = {
  "People 2": [
    {
      key: "l1",
      title: "Teams, motivation and adapting your behaviour to the people you work with",
      objective:
        "Explain how teams develop, distinguish motivational factors from hygiene factors, and adapt your own communication style to a colleague's needs and pressures.",
      minutes: 18,
      understand: `## How teams develop

Tuckman's stages describe a sequence most teams pass through:

1. **Forming** — polite, dependent on the leader, unclear about roles.
2. **Storming** — conflict over roles, methods and influence. Uncomfortable but necessary; teams that never storm often stay shallow.
3. **Norming** — agreed ways of working, trust develops.
4. **Performing** — the team works well with little direction.
5. **Adjourning** — the team disbands when the task ends.

A manager's response should differ by stage: clarity in forming, mediation in storming, space in performing. Treating a storming team as if it were performing produces frustration on both sides.

## What actually motivates

**Herzberg's two-factor theory** separates:

- **Hygiene factors** — pay, working conditions, policy, supervision, job security. If inadequate they cause dissatisfaction, but improving them beyond adequate does not create motivation.
- **Motivators** — achievement, recognition, responsibility, advancement, the work itself. These create genuine satisfaction and effort.

The practical consequence is important: raising pay to fix a motivation problem usually fails, because the problem is likely to be a lack of recognition or autonomy. **Intrinsic** motivation comes from the work itself; **extrinsic** motivation from rewards and pressure. Intrinsic motivation lasts longer.

**Maslow's hierarchy** is a useful reminder that unmet basic needs dominate attention, but it should not be treated as a strict ladder — people pursue several needs at once.

## Adapting your behaviour

Colleagues differ in pace, detail, assertiveness and preference for written or spoken information. A short message that works for one colleague may read as dismissive to another who needs the reasoning.

Adapt by asking three questions before you communicate: what does this person need to decide or do, how much detail do they want, and what is their current pressure? Then adjust:

- **Assertive versus passive or aggressive** — state the need plainly and respectfully: "I need the figures by Thursday to meet the board deadline."
- **Task versus relationship focus** — some colleagues want the decision, others want to talk it through.
- **Written versus spoken** — offer a call when a written exchange is escalating.

Adapting is not pretending to be someone else; it is removing obstacles created by your own default style.

## Conflict and feedback

Conflict is not automatically unhealthy. **Task conflict** about the work can improve decisions; **relationship conflict** about people damages them. Handle it early, in private, focused on behaviour and its effect rather than character. Feedback works best specific, timely, behavioural and forward-looking: what happened, what the effect was, what to do next time.`,
      example: `## Example: a team that will not gel

**Scenario.** A new administrative team of five was formed six weeks ago to handle a shared inbox. Two members argue in meetings about who owns which postcode area; a third has gone quiet; deadlines are missed.

**Diagnosis.** This is storming. Roles were never clarified, so ownership is being negotiated through argument, and the quieter member has withdrawn rather than compete.

**Actions, with reasoning:**

1. **Clarify roles in writing** — an owner for each postcode area, a rota for overflow, and an agreed escalation route. Storming is often a structural problem wearing an emotional face.
2. **Name the process, not the people** — "we are arguing about ownership; let us settle it in the rota" moves the conflict from relationship to task, where it can be resolved.
3. **Bring the quiet member in deliberately** — a direct, low-pressure question in the meeting and a short private check-in, because silence in storming is often disengagement rather than agreement.
4. **Add a motivator, not a bribe** — give the team ownership of the rota and report weekly volumes so their workload is visible. Recognition and responsibility are motivators; a one-off voucher is a hygiene gesture that will not change behaviour.

**Judgement point.** The manager resists the temptation to solve the argument by taking the decision personally. That would settle this week and leave the team unable to settle the next one.`,
      practise: `## Activity 1 — Apply the two factors

A capable administrator has become withdrawn and is doing the minimum. Their pay is above market rate, the office is pleasant and hours are flexible. Identify two likely hygiene or motivator issues and one action for each. (4 marks)

**Model answer**

- The hygiene factors are already good, so the cause is unlikely to be pay or conditions. A likely motivator gap is lack of recognition: their work is absorbed quietly with no feedback, so effort produces no visible achievement. Action: give specific recognition of a piece of work and its effect, in public where appropriate.
- A second likely gap is responsibility or advancement: their role may have no room to grow. Action: agree one area of ownership — for example a process they improve and report on — which adds responsibility and a visible achievement.
- The reasoning matters: adding another perk would be a hygiene response to a motivator problem, which is why it usually fails to change effort.

## Activity 2 — Adapt the message

You must tell a colleague that their monthly report has been late three times. Colleague A is direct and wants the facts. Colleague B is anxious and relationship-focused. Write the opening line you would use for each and explain the difference. (4 marks)

**Model answer**

- Colleague A: "The last three monthly reports landed after the deadline — 4th, 6th and 5th. I need them by the 3rd from now on. What is getting in the way?"
- Colleague B: "I want to sort out the report deadline before it becomes a problem for you. The last three came in a day or two late and it is affecting the board pack. Can we look at what is making it tight and agree a way to protect the time?"
- The difference is in framing, not substance: both state the facts and the required standard, but for B the effect on the person and the offer of help come first, because a blunt opening would trigger defensiveness rather than problem-solving. Neither version softens the standard.`,
      check: [
        {
          prompt: "According to Herzberg, which of these is a motivator?",
          options: ["Salary", "Working conditions", "Recognition for achievement", "Job security"],
          answer: "Recognition for achievement",
          feedback:
            "Recognition is a motivator, connected to the work itself. Salary, conditions and security are hygiene factors: their absence dissatisfies, but improving them does not create motivation.",
        },
        {
          prompt: "A team argues openly about roles and methods in its third week. What is the most appropriate interpretation?",
          options: [
            "The team has failed and should be reconstituted",
            "The team is storming, which is a normal stage of development",
            "The team is performing and the conflict is healthy competition",
            "The team is still forming",
          ],
          answer: "The team is storming, which is a normal stage of development",
          feedback:
            "Storming is the expected conflict stage. The manager's job is to clarify roles and mediate, not to dissolve the team or ignore the conflict.",
        },
        {
          prompt: "Which is the best example of adapting behaviour rather than changing personality?",
          options: [
            "Pretending to agree with a decision you oppose",
            "Sending a written summary after a call for a colleague who prefers written information",
            "Avoiding a colleague you find difficult",
            "Speaking more loudly in meetings",
          ],
          answer: "Sending a written summary after a call for a colleague who prefers written information",
          feedback:
            "This removes a barrier created by your default style without misrepresenting your view. Pretending to agree is dishonest, and avoidance leaves the work undone.",
        },
      ],
      recap: [
        "Teams move through forming, storming, norming, performing and adjourning; manage each stage differently.",
        "Herzberg: hygiene factors prevent dissatisfaction, motivators create effort.",
        "Adapting your behaviour means adjusting detail, pace and framing to the person, not changing your view.",
        "Address task conflict early and in private, focused on behaviour and its effect.",
      ],
    },
  ],

  "Quality Compliance 1": [
    {
      key: "l1",
      title: "Quality management and continuous improvement",
      objective:
        "Distinguish quality maintenance, control and assurance from improvement; use process mapping, benchmarking and PDSA to test changes and justify quality improvement.",
      minutes: 30,
      understand: `## What quality means

Quality is **fitness for purpose** — meeting the standard the customer needs, consistently, at a cost the organisation can sustain. It is not perfection, and it is not luxury: a bus timetable that is accurate and readable is high quality; a beautiful one that is wrong is not.

Two different activities are often confused:

- **Quality control (QC)** checks outputs after the event — inspecting, sampling, proofreading, reconciling. It finds defects.
- **Quality assurance (QA)** builds quality into the process so defects are less likely — documented procedures, trained staff, defined standards, supplier requirements, review points. It prevents defects.

QC without QA means repeatedly catching the same mistake. QA without QC means nobody checks whether the process is actually working. Mature organisations use both, with the emphasis on prevention because defects caught early cost far less.

## The cost of poor quality

Rework, complaints, refunds, credit notes, wasted staff time, regulatory penalties and lost reputation. The earlier a defect is caught, the cheaper it is: a mistake in a draft letter costs minutes; the same mistake in 500 posted letters costs postage, reprinting, apology and trust.

## Continuous improvement

**PDSA (plan–do–study–act)** is the workhorse. Many organisations call the same cycle PDCA (plan–do–check–act); the specification uses PDSA:

1. **Plan** — define the problem with data, identify the cause, decide the change and the measure of success.
2. **Do** — trial the change on a small scale.
3. **Study** — compare the result with the baseline and learn from it. Did it actually improve, and why?
4. **Act** — standardise it if it worked, or adjust and repeat if not.

**Kaizen** is the principle of many small improvements made by the people doing the work, rather than occasional large projects. **Six Sigma** is a data-driven approach aimed at reducing variation and defects. Both share the assumption that improvement is continuous and measured, not a one-off campaign.

**ISO 9001** is an internationally recognised standard for a quality management system: it requires documented processes, defined responsibilities, measurement and review — not a guarantee of product quality in itself.

## Making improvement real

Improvement needs a **measure**. "Improve the invoice process" cannot be evaluated; "reduce invoice errors from 6% to under 2% within three months" can. Without a baseline and a target, improvement is opinion.

## Mapping and benchmarking improvement

A **process map** shows the steps, decisions, hand-offs and waiting points in a process. It helps a team see where errors, duplication, delay or unclear ownership occur. Map what actually happens before redesigning it; the written procedure may not match everyday practice.

A **benchmark** is a point of comparison. An organisation can compare performance with its own previous results, another department, a sector average or a recognised external standard. Check that the comparison is fair: definitions, service complexity, customer groups and time periods must be sufficiently similar. A benchmark identifies a performance gap; it does not automatically explain its cause.

A disciplined improvement sequence is therefore: map the current process, establish a baseline, compare it with a relevant target or benchmark, identify a cause, select a change, test it on a small scale, measure the result and decide whether to standardise or adapt it. This joins process mapping and benchmarking to the PDSA cycle rather than treating them as separate activities.

## Why organisations maintain and improve quality

Quality matters for more than avoiding mistakes. Better processes can increase **efficiency** by reducing rework, waste and waiting time. Clearer routes and ownership make it easier for customers or service users to contact the correct person or department. Reliable products and services improve satisfaction, the customer experience and confidence in the organisation. Better quality can also improve value for money: the customer receives a dependable outcome without avoidable cost, and the organisation uses its resources more effectively.

Quality improvement is relevant in both private and public organisations, but the priorities and accountability can differ. A private business may focus on customer retention, reputation, competitiveness and profit; a public service may focus on access, safety, statutory standards, outcomes and value for public money. Both need evidence that the service provided meets the needs of its end users.

## Maintaining quality and assuring the process

**Maintaining quality** means keeping an established standard stable over time. It relies on routine controls such as clear procedures, competent staff, checklists, calibration or system checks, monitoring and corrective action when performance slips. **Improving quality** means changing the process or service so that performance becomes better than the previous baseline. Maintenance protects what is working; improvement raises the standard or removes a weakness.

Quality assurance activities help identify and prevent issues before they reach the end user. They can include process checklists, documented standards, staff training and competency checks, supplier requirements, internal audits, reviews of records and documentary evidence showing that agreed processes were followed. The specification also names documentaries among examples of evidence; in practice, learners should understand the wider point that recorded evidence and audit trails allow a process to be checked.

Organisations may use complaint-handling procedures to identify repeated service failures, process reviews to remove unnecessary steps, staff suggestions to improve work, and audits to check whether the controls are being followed. A complaint is not simply a problem to close: patterns in complaints can identify a root cause and inform a measured improvement.`,
      example: `## Example: invoice errors in a finance team

**Scenario.** Twelve per cent of purchase invoices are returned by the finance manager each month for missing purchase order numbers, delaying supplier payment.

**Plan.** Data shows 40 of 330 invoices were returned last month, mostly from two departments. Cause: the requisition form allows an order to be raised without a PO number, so the information is missing at source rather than at invoice stage. Measure: returned invoices per month.

**Do.** For one month, the form is changed to make the PO number mandatory, and the two departments are briefed on why. Nothing else changes, so the effect can be attributed.

**Study.** Returns fall to 14 of 340 invoices — about 4%. The improvement is real, but the remaining returns come from telephone orders where no form is used.

**Act.** The form change is made permanent and written into the purchasing procedure. A second cycle begins on telephone orders, where the cause is different: a verbal order with no reference created at the time.

**Reasoning.** The team did not start with a solution; it started with the size and location of the problem. The trial was small and isolated so the result meant something. And the second cycle shows why improvement is a cycle rather than a project — fixing one cause reveals the next.

**Common mistake.** Announcing a new procedure without a measure, then declaring success because complaints went quiet. Silence is not evidence.`,
      practise: `## Activity 1 — Separate the two

Classify each as quality control or quality assurance, and state one weakness of relying on it alone.

1. A supervisor checks ten completed client files each week against a checklist.
2. The team follows a documented procedure for opening new client matters.
3. A second administrator proofreads outgoing correspondence.
4. New starters complete a competency sign-off before working unsupervised.

**Model answer**

1. Quality control — it finds defects after the work is done, so the ten files checked may be fine while the unchecked ones are not.
2. Quality assurance — it builds quality into the process, but on its own it assumes the procedure is followed and still requires checking.
3. Quality control — catches errors before they leave, but only if the proofreader is competent and has time.
4. Quality assurance — reduces the likelihood of error by ensuring competence, though competence does not guarantee consistency.

## Activity 2 — Run the cycle

A team receives complaints that callers wait too long for a reply to voicemails. Write one action for each PDSA stage, including a measure. (4 marks)

**Model answer**

- **Plan**: measure the current position — for example log the time between voicemail and callback for two weeks. Suppose the average is 26 hours. Set a target of under 4 working hours, and identify the likely cause: nobody owns the shared voicemail box.
- **Do**: for one month, assign the voicemail box to a named person on each shift and add a 10:00 and 15:00 check to the daily routine.
- **Study**: compare the average callback time with the 26-hour baseline and read the complaint log. If it falls to three hours with no rise in complaints, the change worked.
- **Act**: write the shift ownership into the office procedure and the induction pack so it survives staff changes; if it only partly worked, examine whether the remaining delay is at busy periods and adjust the check times.

## Activity 3 — Map, benchmark and justify

A council contact centre wants to improve how residents reach the correct department. Residents are transferred an average of 2.8 times and only 62% of enquiries are resolved at first contact. A comparable council reports 1.4 transfers and 78% first-contact resolution, although its service mix is slightly different.

Explain how the council should use process mapping, benchmarking and PDSA to improve the service. Give two reasons why the improvement matters to residents and the organisation.

**Model answer**

First map the current call journey: greeting, identity checks, question classification, transfer decisions, queue waits and final resolution. Use call samples and staff interviews to confirm what actually happens. Treat the other council's figures as a useful benchmark, not a target to copy blindly; check differences in service mix, definitions and demand. Identify the main avoidable transfer points, then plan a small trial such as a clearer enquiry-routing guide and staff training. Test it with one team, measure transfers and first-contact resolution against the 2.8 and 62% baseline, study resident feedback and errors, then standardise or adapt the change. Fewer transfers make it easier to reach the correct department and improve the resident experience; better routing also reduces repeat work, waiting time and cost, improving efficiency and value for public money.

## Activity 4 — Maintain or improve?

A private retailer has kept its order-picking accuracy at 98% for six months. A public-sector service has maintained its statutory response deadline but receives repeated complaints that customers are passed between departments.

For each organisation, distinguish one quality-maintenance action from one quality-improvement action. Explain how the organisation could use assurance evidence to check whether its actions are working.

**Model answer**

- Retailer maintenance: continue staff competency checks, process checklists and sample audits to keep accuracy at 98%. Improvement: map the picking process, benchmark error types and trial barcode verification to raise accuracy above the baseline. Check audit results, error rates and customer returns.
- Public service maintenance: retain the controls that ensure statutory deadlines are met and audit case records. Improvement: map the customer journey, analyse transfer and complaint patterns, test a named case owner or improved routing process, then measure repeat contacts and customer satisfaction. The service should not sacrifice its statutory deadline while improving the experience.

The evidence should include the baseline, the process records, audit findings, complaint patterns and the results after the trial. A change is not proven simply because staff say it feels better.`,
      check: [
        {
          prompt: "Which is an example of quality assurance rather than quality control?",
          options: [
            "Inspecting a sample of finished orders",
            "Proofreading a letter before it is sent",
            "Writing a documented procedure and training staff to it",
            "Refunding a customer after a complaint",
          ],
          answer: "Writing a documented procedure and training staff to it",
          feedback:
            "Assurance prevents defects by designing quality into the process. Inspecting and proofreading find defects afterwards; a refund is a consequence of failure.",
        },
        {
          prompt: "In PDSA, what should happen immediately after trialling a change on a small scale?",
          options: [
            "Roll it out across the organisation",
            "Compare the result with the baseline measure",
            "Write the new procedure",
            "Inform the customer",
          ],
          answer: "Compare the result with the baseline measure",
          feedback:
            "Study comes before act. Without comparing against the baseline you cannot know whether the change improved anything, and rolling out unproven change creates risk.",
        },
        {
          prompt: "Why is a measure essential to a continuous improvement project?",
          options: [
            "It makes the project look professional",
            "It allows the effect of a change to be judged rather than assumed",
            "It replaces the need for a procedure",
            "It guarantees the improvement will hold",
          ],
          answer: "It allows the effect of a change to be judged rather than assumed",
          feedback:
            "A baseline and target turn improvement from opinion into evidence. Measures do not by themselves make an improvement permanent — that needs standardisation.",
        },
      ],
      recap: [
        "Quality is fitness for purpose, delivered consistently at sustainable cost.",
        "Control finds defects; assurance prevents them. Both are needed, with emphasis on prevention.",
        "PDSA: define and measure, trial small, study the result against the baseline, standardise or adjust.",
        "Process maps show hand-offs and delays; benchmarks compare like with like and help identify performance gaps.",
        "Quality assurance uses procedures, training, standards, checklists and audits to maintain reliable performance.",
        "Quality improvement can increase efficiency, improve access and customer experience, satisfaction and value for money.",
        "Improvement needs a baseline and a target, or it cannot be evaluated.",
      ],
    },
  ],

  "Quality Compliance 2": [
    {
      key: "l1",
      title: "Compliance, data protection and audit",
      objective:
        "Explain what compliance requires in practice, apply the data protection principles to everyday administrative work, and describe how an audit uses records as evidence.",
      minutes: 19,
      understand: `## Compliance

Compliance means meeting the rules that apply to the organisation: legislation, regulation, contractual terms and its own policies. It is not a department — it is a property of everyday work. A compliant organisation can show that a rule was followed, not merely that it has a policy saying so.

Compliance depends on three things working together: a **policy** that states the requirement, a **procedure** that says how it is done, and a **record** that proves it was done. Missing any one breaks the chain. This is why an administrator's accuracy in recording dates, approvals and consents matters legally, not just tidily.

## Data protection in practice

UK data protection law is built on principles that translate directly into administrative habits:

- **Lawful, fair and transparent** — you have a valid basis for holding the data and people know what you do with it.
- **Purpose limitation** — data collected for one purpose is not quietly reused for another.
- **Data minimisation** — collect only what is needed. A form asking for a date of birth when an age band would do is a compliance problem, not thoroughness.
- **Accuracy** — records are correct and corrected when wrong.
- **Storage limitation** — data is kept only as long as needed, under a retention schedule.
- **Integrity and confidentiality** — protected by appropriate security, with access limited to those who need it.
- **Accountability** — the organisation can demonstrate compliance.

Individuals have rights, including access to their data through a **subject access request**, correction, erasure in certain circumstances, and objection. A request must be recognised and routed immediately, because deadlines are short and the clock starts when the request arrives — not when someone gets round to reading it. A **personal data breach** must be assessed without delay, and where it is likely to risk people's rights, reported to the regulator within 72 hours of the organisation becoming aware.

## Records, audit and control

An **audit** examines evidence to judge whether controls are working. **Internal audit** is conducted by the organisation; **external audit** by an independent body, often for statutory or certification purposes. Auditors do not accept assurances — they sample records.

Controls that auditors expect to see:

- **Segregation of duties** — the person who raises a payment should not be the person who approves it.
- **Authorisation limits** — spending approved at the right level.
- **Audit trail** — who changed what, and when, in a system.
- **Reconciliations** — records checked against an independent source.
- **Access controls** — permissions limited to need.

**Whistleblowing** arrangements let staff raise a concern about wrongdoing without fear of reprisal. A culture where concerns can be raised internally is itself a control, because the alternative is that they surface externally.`,
      example: `## Example: a subject access request arrives

**Scenario.** A former employee emails: "I want a copy of everything you hold about me." The message reaches a busy shared inbox on a Friday afternoon.

**Handling, step by step:**

1. **Recognise it.** It is a subject access request even though it does not use those words. The deadline runs from receipt, so the date is logged immediately.
2. **Route it.** It goes to the nominated data protection lead the same day, not left in the inbox until Monday.
3. **Verify identity.** Before disclosing anything, confirm the requester is who they say they are, proportionate to the sensitivity of the data.
4. **Search all locations.** Personnel file, payroll, email, recruitment notes, occupational health, and any archived or backup systems that hold personal data.
5. **Apply exemptions carefully.** Some data may be exempt or may include third-party information that should be redacted. Exemptions are applied narrowly, with reasons recorded.
6. **Respond within the deadline** with a copy of the data and an explanation of how it is used.
7. **Record the decision** — what was searched, what was withheld and why.

**Reasoning.** The two failures that turn a routine request into a compliance breach are failing to recognise it and failing to search everywhere. Both are process failures, which is why the organisation needs a procedure and a log rather than relying on an individual remembering.

**Judgement point.** Deleting records once a request is received is a criminal offence in some circumstances and always wrong. The correct response to embarrassing records is an honest, lawful one.`,
      practise: `## Activity 1 — Apply the principles

A reception desk keeps a paper diary of visitor names, organisations, times and the staff member visited. Identify two data protection issues and one improvement for each. (4 marks)

**Model answer**

- Issue: the diary is visible on an open desk, so visitors can see who else visited and when, breaching confidentiality and the integrity principle. Improvement: keep the book out of public view, or replace it with a digital sign-in where the screen clears between entries.
- Issue: it is likely to be kept indefinitely, breaching storage limitation, and there may be no stated purpose or privacy notice. Improvement: define a retention period — for example 12 months for fire evacuation and security purposes — then securely destroy it, and display a short notice explaining why the information is collected.
- A third possible issue is that more data is collected than needed, for example a home address when the organisation name would do, which breaches minimisation.

## Activity 2 — Design the control

A small organisation's office manager both raises purchase orders and approves payments. Explain the risk and describe two controls that would address it. (4 marks)

**Model answer**

- Risk: one person can create and authorise spending with no independent check, so error or fraud would not be detected. There is no segregation of duties and no second pair of eyes, and the audit trail would show only one name.
- Control: separate the roles — one person raises the order, a second approves it against an agreed limit, with approval recorded in the finance system.
- Control: a monthly reconciliation of the bank statement to the purchase ledger by someone independent of both, with any unmatched items investigated and signed off, so even a failure of the first control is caught.
- Both controls produce records, which is what makes them auditable rather than merely intended.`,
      check: [
        {
          prompt: "Which principle is breached by keeping a candidate's CV on file for six years after the vacancy closed, with no stated reason?",
          options: ["Accuracy", "Storage limitation", "Data minimisation", "Transparency"],
          answer: "Storage limitation",
          feedback:
            "Personal data should be kept only as long as needed. Keeping it indefinitely without a purpose or retention period breaches storage limitation, even if the data is accurate and was fairly collected.",
        },
        {
          prompt: "What is segregation of duties designed to prevent?",
          options: [
            "Staff taking annual leave at busy times",
            "One person being able to complete a transaction and conceal an error or fraud",
            "Customers seeing internal records",
            "Data being stored in more than one place",
          ],
          answer: "One person being able to complete a transaction and conceal an error or fraud",
          feedback:
            "Splitting related tasks between people creates an independent check. It is a core financial and compliance control, not a holiday rota or access control.",
        },
        {
          prompt: "An auditor asks to see how a payment was authorised. What is the best evidence?",
          options: [
            "A verbal assurance from the finance manager",
            "The policy stating that payments must be authorised",
            "The system record showing who approved it and when",
            "A note in the team meeting minutes that controls are in place",
          ],
          answer: "The system record showing who approved it and when",
          feedback:
            "Audit requires evidence of the specific transaction. A policy shows intent and assurance is not evidence; the audit trail shows what actually happened.",
        },
      ],
      recap: [
        "Compliance needs a policy, a procedure and a record — the record is what proves it.",
        "Data protection principles translate into everyday habits: minimal, accurate, retained, secure, accountable.",
        "Subject access requests and breaches run on deadlines from the moment of receipt.",
        "Audit tests records: segregation of duties, authorisation limits, audit trails and reconciliations.",
      ],
    },
  ],
};