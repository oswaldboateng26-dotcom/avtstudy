// T Level Management and Administration (City & Guilds 8715) — core component, part 2.
// People and business behaviours, quality and compliance, and employer-set project preparation.

export const coreTopics2 = [
  {
    ref: "People 1",
    title: "Professional communication in a business context",
    component: "Core component — examined content",
    summary: "Choosing the right channel and tone, writing clearly for business, and removing barriers to understanding.",
    minutes: 30,
    notes: `## Purpose before channel
Every message has a purpose: to inform, to request, to persuade, to record or to escalate. Choose the channel after the purpose.

| Purpose | Weak channel | Strong channel |
| --- | --- | --- |
| Record a decision | Phone call | Minutes circulated after the meeting |
| Resolve a sensitive dispute | Group email | Private conversation, then written confirmation |
| Urgent operational change | Monthly newsletter | Briefing from the line manager plus a short notice |
| Formal complaint response | Chat message | Letter or email with a case reference |

**Richness** is how much feedback and nuance a channel carries. Face-to-face is richest; written notice is leanest but most permanent. High-complexity or high-emotion messages need richer channels; simple, factual messages can be lean and written.

## Written conventions
- **Email** — clear subject line stating the action and deadline, one purpose per message, the ask in the first two lines, named owner and date.
- **Report** — purpose, findings, analysis, recommendations, appendices. Recommendations must be actionable.
- **Minutes** — decisions, actions, owner, deadline. Minutes are a record, not a transcript.
- **Notice or brief** — what changes, when, what the reader must do, who to ask.

Plain English: short sentences, active voice, no jargon the reader will not share. **Accessibility** matters — use headings, real lists and descriptive link text so screen readers and skimming both work.

## Barriers to communication
- **Physical** — noise, poor connection, distance.
- **Semantic** — jargon, ambiguity, acronyms.
- **Psychological** — distrust, stress, assumptions about the reader.
- **Organisational** — too many layers, unclear responsibility, information hoarding.
- **Attitudinal** — the sender assumes the receiver already knows.

Each barrier has a practical countermeasure: confirm understanding by asking the reader to restate the action; use a glossary; reduce the number of people a message passes through.

## Active listening and confidentiality
Active listening: give attention, do not interrupt, paraphrase back, ask open questions, summarise agreed actions. Confidentiality: share personal or commercial information only with those who need it, store it where the policy says, and never forward it to a wider group 'for awareness'.

## Escalation
Escalate when a decision exceeds your authority, a deadline is at risk, or there is a safeguarding, legal or safety concern. An escalation names the issue, the impact, what has already been tried and what decision is needed — not just 'it is not working'.

## Worked example
A supplier misses a delivery that affects a client deadline. Strong sequence: phone the supplier to establish the new date (rich channel, fast), email the client with the confirmed impact and options (written record), log the incident on the supplier record, and escalate to the account manager only if the new date breaches the client's contract.

## Exam technique
For communication questions, name the audience, the channel, and why that channel suits the purpose and the sensitivity of the message.`,
    objectives: [
      "Select a channel appropriate to purpose, audience and sensitivity",
      "Write a business email or notice that states action, owner and deadline",
      "Identify barriers to communication and a countermeasure for each",
      "Explain the purpose of minutes and the conventions of a record of decisions",
      "Decide when and how to escalate an issue",
    ],
    keyTerms: [
      "Channel richness — the capacity of a channel to carry feedback and nuance",
      "Active listening — attending, paraphrasing and confirming understanding before responding",
      "Minutes — the formal record of decisions and actions taken at a meeting",
      "Escalation — referring a decision or risk to someone with the authority or resource to resolve it",
      "Confidentiality — limiting access to information to those who need it",
    ],
    misconceptions: [
      "That email is always the safest option — it is a record, but it is poor for resolving emotion or ambiguity.",
      "That minutes should record everything said; they record decisions, actions, owners and deadlines.",
      "That copying more people improves communication; wider distribution increases confusion and breaches confidentiality.",
    ],
    examTips: [
      "Always name the audience — 'staff in the warehouse' is stronger than 'everyone'.",
      "For a complaint, state what you will do, by when, and how you will confirm it.",
      "If asked to improve a message, cut the preamble and put the action first.",
    ],
    cards: [
      { front: "What does channel richness mean?", back: "How much feedback and nuance a channel can carry — face-to-face is richest, a written notice is leanest but permanent.", difficulty: "medium" },
      { front: "What four things should minutes record?", back: "Decisions, actions, who owns each action, and the deadline.", difficulty: "easy" },
      { front: "Give two barriers to communication and a countermeasure for each.", back: "Jargon — use plain English or a glossary. Many organisational layers — shorten the route or brief line managers directly.", difficulty: "medium" },
      { front: "When should an issue be escalated?", back: "When it exceeds your authority, risks a deadline or contract, or involves a safety, safeguarding or legal concern.", difficulty: "medium" },
      { front: "What makes an escalation useful?", back: "It states the issue, the impact, what has been tried and the decision or resource needed.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        prompt: "A client emails to complain that three promised reports have not arrived. Write the structure of a reply and explain why it is appropriate.",
        answer: "Open by acknowledging the specific problem and apologising for the impact, without excuses. State the facts you have checked: which reports are outstanding and why. Give a firm date for each, name the person responsible, and offer a call if the client wants to discuss it. Close by confirming what will be different next time. A written reply is appropriate because it creates a record of the commitment the client can hold the organisation to, while the offer of a call provides a richer channel for the relationship.",
        explanation: "Structure plus justification of the channel is what earns full marks.",
        markPoints: [
          "Acknowledge the specific problem and impact",
          "State verified facts, not excuses",
          "Give a firm date and a named owner for each report",
          "Offer a richer channel (call) for the relationship",
          "Explain that written form creates an auditable commitment",
        ],
        marks: 5,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "People 2",
    title: "People, teams, motivation and adapting your behaviour",
    component: "Core component — examined content",
    summary: "How teams form, what motivates people at work, and how to adapt your style to the person in front of you.",
    minutes: 45,
    notes: `## Teams
**Tuckman's stages:** forming (polite, unclear roles), storming (conflict over roles and influence), norming (agreements and standards), performing (focus on the task), and adjourning (disbanding, capturing learning). Conflict in storming is normal; skipping it usually pushes disagreement underground.

**Belbin's team roles** describe contributions rather than job titles: coordinator, shaper, plant (ideas), monitor-evaluator, implementer, teamworker, resource investigator, completer-finisher, specialist. A team performs better with a spread of roles than with nine shapers.

## Motivation
- **Taylor (scientific management)** — pay is the main motivator; task simplification and close supervision. Explains short-term output gains and long-term disengagement.
- **Maslow's hierarchy** — physiological, safety, belonging, esteem, self-actualisation. At work: safe conditions and job security first, then belonging, recognition, growth.
- **Herzberg's two-factor theory** — hygiene factors (pay, conditions, policy) prevent dissatisfaction but do not motivate; motivators (achievement, recognition, responsibility, advancement) create satisfaction. This explains why a pay rise raises satisfaction briefly and then fades.

Practical motivators that cost little: clear expectations, recognition in public, autonomy over how the work is done, visible progress, and development opportunities.

## Adapting behaviour
Social style models describe how people prefer to communicate:
- **Analytical** — wants detail, evidence and time; give data and written summaries.
- **Driver** — wants outcomes and speed; lead with the recommendation.
- **Amiable** — wants relationship and reassurance; allow discussion and check impact on people.
- **Expressive** — wants ideas and energy; allow exploration, then agree the actions.

Adapting your style is not pretending to be someone else: it is choosing how to present the same message so the other person can receive it.

**Emotional intelligence** — recognising your own emotions and those of others, and regulating your response — matters most in the moment before a difficult conversation.

## Conflict
Five approaches: **avoid** (low importance, low stakes), **accommodate** (relationship matters more than the issue), **compete** (safety or urgent decision), **compromise** (both give something), **collaborate** (find a solution that meets both interests — best for recurring conflict).

## Worked example
Two administrators disagree about who books travel. Behind the position ('you should do it') sit interests: one has no access to the booking system, the other is at capacity on Mondays. A collaborative approach — clarify interests, agree a split by day, document it — resolves the cause rather than the argument.

## Exam technique
Link the theory to the behaviour you would see and the effect on performance. 'Herzberg would say the pay rise is a hygiene factor, so it removes dissatisfaction but does not create motivation' is a complete point.`,
    objectives: [
      "Describe Tuckman's stages and explain why storming is necessary",
      "Apply Belbin's roles to build a balanced team",
      "Compare Taylor, Maslow and Herzberg as explanations of motivation",
      "Adapt communication to different social styles",
      "Select a conflict-handling approach appropriate to the situation",
    ],
    keyTerms: [
      "Forming, storming, norming, performing — Tuckman's stages of team development",
      "Hygiene factor — an element (pay, conditions) that prevents dissatisfaction but does not motivate",
      "Motivator — achievement, recognition, responsibility or advancement that creates satisfaction",
      "Belbin team role — a pattern of contribution within a team, not a job title",
      "Emotional intelligence — recognising and regulating emotion in yourself and others",
    ],
    misconceptions: [
      "That conflict means a team is failing; storming is a normal stage that surfaces disagreement early.",
      "That a pay rise motivates long term; Herzberg classifies pay as a hygiene factor that prevents dissatisfaction only.",
      "That adapting your style means being inauthentic; it means making the same message receivable.",
    ],
    examTips: [
      "Match the motivation theory to the scenario's evidence — pay complaints point to hygiene factors, not motivators.",
      "Name the stage of team development and the behaviour that shows it.",
      "For conflict questions, choose an approach and justify it by the stakes and the relationship.",
    ],
    cards: [
      { front: "Name Tuckman's five stages of team development.", back: "Forming, storming, norming, performing, adjourning.", difficulty: "easy" },
      { front: "What is the difference between Herzberg's hygiene factors and motivators?", back: "Hygiene factors (pay, conditions, policy) only prevent dissatisfaction; motivators (achievement, recognition, responsibility) create satisfaction.", difficulty: "medium" },
      { front: "Why can a pay rise fail to raise motivation in the long term?", back: "Pay is a hygiene factor: once the perceived unfairness is removed, it stops driving effort, and motivators such as recognition and responsibility matter more.", difficulty: "medium" },
      { front: "What is a driver-style communicator likely to want first?", back: "The recommendation and the outcome — detail can follow.", difficulty: "easy" },
      { front: "When is a competing (assertive) approach to conflict appropriate?", back: "When the issue is safety-critical or an immediate decision is needed and the relationship can bear it.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        prompt: "A team of five administrators has missed its processing target for two months. The manager wants to offer a bonus. Using motivation theory, explain why this may not work and suggest two better actions.",
        answer: "Herzberg would treat the bonus as a hygiene factor: it may reduce dissatisfaction briefly but will not create sustained motivation, and if the real problem is unclear priorities, poor systems or lack of recognition, the bonus addresses none of it. Maslow's hierarchy suggests the issue may sit at belonging or esteem — people need to feel capable and recognised. Two stronger actions: agree clear, achievable daily targets with the team and give them a say in how the work is sequenced (responsibility and autonomy), and recognise good performance specifically and publicly each week. Both are motivators and cost less than a bonus.",
        explanation: "Theory, then the diagnosis, then actions linked to motivators.",
        markPoints: [
          "Bonus is a hygiene factor in Herzberg's terms",
          "Explains short-lived effect and does not address the cause",
          "Give autonomy over how the work is organised",
          "Provide specific recognition and clear expectations",
          "Check the cause of the performance gap first",
        ],
        marks: 4,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "People 3",
    title: "Managing and developing people",
    component: "Core component — examined content",
    summary: "Employment law, recruitment, contracts, inclusion, wellbeing, people management and staff development across the employee lifecycle.",
    minutes: 240,
    notes: `This topic develops the people-management requirements of the Management and Administration core. It covers employment legislation and the employee lifecycle, recruitment and contract choices, equality and inclusion, wellbeing and resilience, management approaches, staff development and team working. The lessons use current UK legal guidance and distinguish rules in force from future commencement dates.`,
    objectives: [
      "Explain key legislation and regulations that protect people through the employee lifecycle",
      "Compare recruitment channels and apply a fair, transparent selection process",
      "Distinguish contract arrangements from legal employment status",
      "Explain the value of equality, diversity and inclusion to organisations",
      "Evaluate wellbeing initiatives and their effect on employees and organisational performance",
      "Select management, leadership and development approaches for different situations",
      "Apply team roles, communication methods and conflict-resolution approaches to shared goals"
    ],
    keyTerms: [
      "Employee lifecycle — the stages from recruitment and selection through employment, development and termination",
      "Duty of care — an obligation to take reasonable care to avoid foreseeable harm",
      "Workforce planning — forecasting the roles, skills and capacity needed to meet organisational aims",
      "Person specification — the essential and desirable knowledge, skills, experience and behaviours required for a role",
      "Employment status — the legal classification of an individual as employee, worker or self-employed"
    ],
    misconceptions: [
      "That a contract label alone determines employment status; the real working relationship matters",
      "That leave entitlement and statutory pay eligibility are always identical",
      "That a recruitment process is fair simply because every applicant is asked the same questions; criteria must also be relevant and reasonable adjustments considered",
      "That wellbeing initiatives are only benefits; they should be evaluated for effectiveness and accessibility"
    ],
    examTips: [
      "Name the legal duty, apply it to the facts and explain the action the organisation should take",
      "For recruitment questions, connect the business aim to the role, channel, selection criteria and contract arrangement",
      "Distinguish employee, worker and self-employed status from contract duration or working hours",
      "For wellbeing and development, evaluate both employee outcomes and organisational measures"
    ]
  },
  {
    ref: "Quality Compliance 1",
    title: "Quality management and continuous improvement",
    component: "Core component — examined content",
    summary: "What quality means in a service organisation, how it is assured, and what poor quality actually costs.",
    minutes: 40,
    notes: `## Defining quality
Quality is **fitness for purpose**: meeting the standard the customer expects, consistently. It is not 'the best possible' — over-specification wastes money.

**Quality control (QC)** inspects output and rejects defects. **Quality assurance (QA)** builds the standard into the process so defects are prevented. QC catches problems; QA stops them happening. Mature organisations use both, weighted to QA.

## The cost of quality
| Cost | Example |
| --- | --- |
| Prevention | Training, procedure design, supplier approval |
| Appraisal | Inspection, auditing, testing |
| Internal failure | Rework, scrapped work, delay before the customer sees it |
| External failure | Complaints, refunds, compensation, lost contracts, reputation |

External failure is the most damaging because it includes lost future revenue, which never appears in a quality report. This is the core argument for spending on prevention.

## Frameworks
- **PDSA cycle** — Plan, Do, Study, Act: the improvement cycle named in the specification. It is the same four-stage cycle that many organisations call **PDCA** (Plan, Do, Check, Act); W. Edwards Deming, who popularised it, preferred 'Study' because that stage is about learning from the results, not just checking them. Small, repeated improvements beat one large change.
- **Kaizen** — continuous incremental improvement involving the people doing the work.
- **TQM** — total quality management: everyone responsible, customer-defined standards, measurement, and no blame for reporting problems.
- **Six Sigma** — reducing variation using data; defines what was reduced, statistically.

## Measuring
- **KPIs** — measurable: error rate, rework rate, complaint rate, response time, first-time fix rate.
- **Customer feedback** — surveys, complaints analysis, net promoter score, mystery shopping.
- **Root cause analysis** — 5 Whys or a fishbone (Ishikawa) diagram, so the fix addresses the cause, not the symptom.

**Standard operating procedures (SOPs)** are the documented method for a task: they make quality repeatable, make training faster and give the basis for an audit.

## The cost of poor quality
External failure is the most expensive: compensation, lost customers, regulatory action and reputational damage. Internal failure costs rework and delay. Money spent on prevention usually returns more than money spent on inspection.

## Worked example
A support desk has a 12% rework rate on resolved tickets. Prevention: a mandatory closure checklist and a knowledge-base article per recurring issue. Appraisal: sample 10% of tickets weekly. Measure: rework rate and first-time fix rate tracked on a practice dashboard. The saving is measured against the hours previously lost to reopened tickets.

## Exam technique
Distinguish prevention from inspection explicitly, and quantify the cost of failure where the scenario provides numbers.`,
    objectives: [
      "Distinguish quality control from quality assurance with examples",
      "Classify the costs of quality into prevention, appraisal and failure",
      "Apply the PDSA (Plan, Do, Study, Act) cycle to a process improvement",
      "Select appropriate quality measures and KPIs",
      "Explain how root cause analysis prevents recurrence",
    ],
    keyTerms: [
      "Fitness for purpose — meeting the customer's expected standard consistently",
      "Quality assurance — designing the process so defects are prevented",
      "Quality control — inspecting output and rejecting what fails the standard",
      "Kaizen — continuous incremental improvement by the people doing the work",
      "Cost of poor quality — prevention, appraisal, internal failure and external failure costs",
      "Root cause — the underlying reason a problem occurs, not its symptom",
    ],
    misconceptions: [
      "That quality control and quality assurance are the same; one inspects, the other prevents.",
      "That higher specification always means better quality — over-specification raises cost without customer value.",
      "That complaints are a nuisance; complaint patterns are the cheapest source of root causes.",
    ],
    examTips: [
      "Name the stage (prevention, appraisal, failure) when discussing cost.",
      "Use PDSA to structure an improvement answer — it is a ready-made sequence.",
      "For a KPI, give the measure and what a good result looks like.",
    ],
    cards: [
      { front: "What is the difference between quality control and quality assurance?", back: "Quality control inspects output and rejects defects; quality assurance builds the standard into the process to prevent defects.", difficulty: "medium" },
      { front: "What are the four stages of the PDSA cycle?", back: "Plan, Do, Study, Act. The same cycle is also widely called PDCA (Plan, Do, Check, Act).", difficulty: "easy" },
      { front: "Which cost of quality is usually the most expensive?", back: "External failure — compensation, lost customers, regulatory action and reputational damage.", difficulty: "medium" },
      { front: "What does a 5 Whys analysis produce?", back: "The root cause of a problem, rather than the symptom that was first noticed.", difficulty: "easy" },
      { front: "Give three quality KPIs for a customer service team.", back: "First-time fix rate, average response time, complaint rate per 1,000 contacts.", difficulty: "medium" },
    ],
    questions: [
      {
        type: "analyse",
        difficulty: "medium",
        prompt: "A training provider finds that 22% of learner files are missing a signed enrolment form, requiring rework. Analyse how quality assurance would reduce this.",
        answer: "The problem is a process failure, not an inspection failure, so QA is the right response. Prevention measures: make the signature a mandatory step that blocks progression in the enrolment system, add a checklist at the point of enrolment, and train staff on the requirement with a named owner for file completeness. Appraisal would then sample a small number of files rather than checking every one, and the KPI (percentage of complete files) would be reviewed weekly. The rework cost falls because the defect is prevented at the point it is created rather than found later.",
        explanation: "Distinguish prevention from inspection and connect to the rework cost.",
        markPoints: [
          "Identifies a process failure rather than an inspection gap",
          "Mandatory system step prevents progression without a signature",
          "Checklist and training at the point of enrolment",
          "Sampling replaces full checking",
          "KPI tracked to confirm improvement",
        ],
        marks: 5,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "Quality Compliance 2",
    title: "Compliance, data protection, quality standards and inspections",
    component: "Core component — examined content",
    summary: "The legal and regulatory duties that shape administrative work, how organisations prove compliance, and how standards and inspections support quality.",
    minutes: 84,
    notes: `## Why compliance matters
Compliance is meeting the legal, regulatory and internal rules that apply to the organisation. Failure brings fines, restricted trading, compensation, personal liability for directors and reputational damage. In an administrative or managerial role, compliance is usually delivered through everyday actions: correct records, correct consent, correct retention, correct reporting.

## Core legal duties
- **Health and Safety at Work etc. Act 1974** — employers must provide safe systems of work, risk assessments, training and consultation. Employees must take reasonable care and report hazards.
- **UK GDPR and the Data Protection Act 2018** — personal data must be processed lawfully, fairly and transparently; collected for specified purposes; adequate and relevant; accurate; kept no longer than needed; and kept secure. The organisation must be able to **demonstrate** compliance (accountability).
- **Equality Act 2010** — protected characteristics; reasonable adjustments; no discrimination in recruitment, service or dismissal.
- **Bribery Act 2010** — offences of offering, promising, giving, requesting or accepting a bribe; organisations need adequate procedures to prevent bribery.
- **Employment rights** — contract terms, working time, minimum wage, right to written particulars.
- **Sector rules** — for example safeguarding in education, information governance in health, financial conduct rules in accounting.

## Data protection in practice
Lawful basis must be identified before processing (consent, contract, legal obligation, vital interests, public task, legitimate interests). Principles: purpose limitation, data minimisation, accuracy, storage limitation, integrity and confidentiality.

**Data subject rights** include access (a subject access request), rectification, erasure, restriction and objection. A **subject access request** must be handled within the statutory time limit, and identity verified before disclosing.

**Breach response:** contain, assess the risk, report to the regulator where required (normally within 72 hours), and inform affected individuals where the risk is high. Then record the cause and fix it.

## Policies, procedures and audit trails
- **Policy** — the rule and why it exists.
- **Procedure** — the steps that implement the policy.
- **Audit trail** — evidence of who did what, when. Version control, approval records, retention schedules and access logs are all audit evidence.

**Audit** tests evidence against the standard. Types: internal (self-check), external (regulator or certification body), and financial. Findings are graded, and corrective actions have owners and dates.

**Whistleblowing** protects people who report wrongdoing in the public interest; a credible organisation has a route that bypasses the person causing the problem.

## Worked example
An administrator receives a request from a client's relative for a copy of the client's file. The correct response: do not disclose; check whether the requester has legal authority (for example a registered power of attorney); if not, decline politely without revealing whether the file exists; log the request and the decision. Disclosing on the basis of a plausible story is a personal data breach.

## Exam technique
Name the specific duty or principle, then the practical control that meets it, then the consequence of getting it wrong.`,
    objectives: [
      "Explain the main legal duties affecting administrative and managerial work",
      "Apply the data protection principles to a record-keeping scenario",
      "Distinguish a policy from a procedure and identify audit evidence",
      "Describe the correct response to a data breach",
      "Explain the purpose of an audit trail and of whistleblowing routes",
    ],
    keyTerms: [
      "Compliance — meeting the legal, regulatory and internal rules that apply to the organisation",
      "Lawful basis — the legal reason for processing personal data",
      "Data minimisation — collecting only the personal data actually needed",
      "Audit trail — evidence of who did what and when",
      "Retention schedule — the defined period records are kept before disposal",
      "Whistleblowing — reporting wrongdoing in the public interest",
    ],
    misconceptions: [
      "That consent is always the best lawful basis; where there is a contract or legal obligation, consent may be inappropriate.",
      "That deleting records quickly is good data protection — disposal must follow the retention schedule, not convenience.",
      "That a policy alone demonstrates compliance; the organisation must show evidence it is followed.",
    ],
    examTips: [
      "Name the specific duty and the specific action, not 'follow the law'.",
      "For a data scenario, state the principle at stake before recommending the action.",
      "Mention evidence — an auditor asks for proof, not intention.",
    ],
    cards: [
      { front: "Name four of the data protection principles.", back: "Purpose limitation, data minimisation, accuracy, storage limitation (also integrity and confidentiality, and accountability).", difficulty: "medium" },
      { front: "What should happen first when a personal data breach is discovered?", back: "Contain it, then assess the risk, report to the regulator where required, and inform affected individuals if the risk is high.", difficulty: "medium" },
      { front: "What is the difference between a policy and a procedure?", back: "A policy states the rule and why it exists; a procedure gives the steps that implement it.", difficulty: "easy" },
      { front: "What does an audit trail prove?", back: "Who did what and when — the evidence that a procedure was actually followed.", difficulty: "medium" },
      { front: "Why does the Equality Act require reasonable adjustments?", back: "To remove disadvantage faced by people with a protected characteristic, so they can access work or services on equal terms.", difficulty: "medium" },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        prompt: "An apprentice emails a spreadsheet of 400 customer records to their personal account so they can work at home. Explain the compliance issues and the actions the organisation should take.",
        answer: "This is a personal data breach and a failure of the integrity and confidentiality principle, and of data minimisation if the whole file was not needed. The organisation should contain it: confirm the file is deleted from the personal account and revoke access, then assess the risk (400 identifiable customers, likely financial or contact data). If the risk is significant it must be reported to the regulator without undue delay, and affected individuals informed where the risk is high. It should then record the incident, review why personal email was possible, and put in place an approved remote-access route, training and a monitoring control so the same action cannot recur unnoticed.",
        explanation: "Contain → assess → report → remediate. Sequence earns the marks.",
        markPoints: [
          "Recognised as a personal data breach",
          "Contain: remove the copy, revoke access",
          "Assess risk based on data type and number of individuals",
          "Report to regulator where required; inform individuals if high risk",
          "Remediate: approved remote access, training, monitoring",
        ],
        marks: 5,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "Employer-set project",
    title: "Employer-set project: research, planning, evaluation and presenting",
    component: "Employer-set project",
    summary: "How to plan, research, evaluate and present an employer-set project using reliable evidence, decision tools and justified conclusions.",
    minutes: 55,
    notes: `## What the employer-set project assesses
The employer-set project is externally assessed and sits within the core component. It tests whether you can plan and manage a piece of work for an employer, research and the right information, produce an outcome that meets the brief, present it, and evaluate your own performance.

Typical stages:
1. **Understand the brief** — the employer's problem, the audience, the constraints, the success criteria.
2. **Research** — primary (interview, survey, observation, site data) and secondary (policy, reports, benchmarks).
3. **Plan** — tasks, owners, timescales, resources, risks.
4. **Produce** — the deliverable the brief asks for.
5. **Present** — to the audience named in the brief, with evidence.
6. **Evaluate** — what worked, what did not, what you would change.

## Working to a brief
Underline the verbs: 'recommend', 'produce', 'analyse', 'justify'. They tell you the form of the answer. Note the audience and the format — a one-page brief for a manager is not the same document as a report for a board.

## Research that stands up
- Use a **sample** you can describe: who, how many, how chosen.
- Triangulate: two sources agreeing is stronger than one.
- Keep a **source log** (author, date, title, link) so evidence can be checked.
- Separate **fact** from **opinion** from **inference**. A recommendation is an inference from evidence.

## Planning and control
A simple plan with tasks, durations, dependencies, owners and a milestone for sign-off is enough — the assessment looks for control, not software. Identify risks and a mitigation for each. Track progress against the plan and record changes.

## Presenting
Structure: purpose, what you found, what it means, what you recommend, next steps. One idea per slide or paragraph. Numbers need a comparison to mean something ('22% of files incomplete, against a 2% target'). Anticipate two questions and prepare an answer for each.

## Evaluation
Judge against the brief's success criteria. Be honest about limitations: sample size, time, missing data. Acknowledging a limitation and stating what you would do next is stronger than claiming a flawless project.

## Practice scenario (original)
A college's enrolment team processes 1,200 applications each September; 15% arrive missing evidence, causing repeat contact. Brief: recommend two changes, with costs and risks, in a one-page briefing for the head of admissions. A strong answer would interview three administrators, sample 30 applications to find the missing items, map the process to locate where the gap occurs, propose a pre-submission checklist and a blocking field in the online form, estimate the time saved, and set out how success will be measured.

## Exam and assessment advice
Show your working: brief → research → plan → product → evaluation. Assessors reward evidence of control and reflection more than a polished document.`,
    objectives: [
      "Interpret an employer brief, identifying audience, constraints and success criteria",
      "Select and justify primary and secondary research methods",
      "Produce a project plan with tasks, owners, timescales and risks",
      "Present findings with evidence and clear recommendations",
      "Evaluate your own performance and identify improvements",
    ],
    keyTerms: [
      "Brief — the employer's statement of the problem, audience, constraints and success criteria",
      "Triangulation — using more than one source to confirm a finding",
      "Primary research — data collected first-hand for the project",
      "Milestone — a dated checkpoint used to evidence progress",
      "Limitation — a constraint on the research or project that affects how far conclusions can be trusted",
    ],
    misconceptions: [
      "That the ESP is judged mainly on the finished document; evidence of planning, control and evaluation carries significant weight.",
      "That more research is always better; a small, well-justified sample beats an unexplained large one.",
      "That a recommendation speaks for itself; it must be traced back to the evidence you gathered.",
    ],
    examTips: [
      "Mirror the brief's wording in your headings so the assessor can map your work to the criteria.",
      "Put numbers against a target or baseline so they carry meaning.",
      "In the evaluation, name one thing you would do differently and why — not a generic 'I would manage time better'.",
    ],
    cards: [
      { front: "What are the typical stages of an employer-set project?", back: "Understand the brief, research, plan, produce, present, evaluate.", difficulty: "easy" },
      { front: "Why triangulate research findings?", back: "Two independent sources agreeing gives stronger evidence than a single source.", difficulty: "medium" },
      { front: "What should a source log record?", back: "Author, date, title and link, so the evidence can be checked.", difficulty: "easy" },
      { front: "What makes a recommendation credible?", back: "It follows from the evidence, names the action and owner, and states how success will be measured.", difficulty: "medium" },
      { front: "Why does the evaluation carry so much weight in the ESP?", back: "It shows you can judge your own approach, recognise limitations and improve — the behaviours employers value.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        prompt: "Your employer brief asks you to recommend how to reduce missed appointments at a community clinic. Outline your research plan and how you would present the recommendation.",
        answer: "Plan: define success (reduce the missed-appointment rate), then gather evidence from two directions. Primary: analyse 200 appointment records for day, time and reminder method, and interview two receptionists about no-shows. Secondary: compare against published no-show benchmarks and any NHS guidance on reminders. Then map the booking process to find where reminders fail. Recommendation: introduce text reminders 24 hours before with a one-tap reschedule, piloted for four weeks with the missed-appointment rate as the measure. Present purpose, findings, meaning, recommendation and next steps in a short briefing for the practice manager, with the baseline and target stated numerically, and evaluate the sample limitations and what I would do next.",
        explanation: "Brief, evidence, method, recommendation, measurement — the same sequence as the real project.",
        markPoints: [
          "Define success measure (missed-appointment rate)",
          "Primary research: records analysis and staff interviews",
          "Secondary research: benchmarks and guidance",
          "Process mapping to locate the failure",
          "Recommendation with pilot, measure and target",
          "Evaluation of limitations",
        ],
        marks: 6,
        ao: "AO4",
      },
    ],
  },
];