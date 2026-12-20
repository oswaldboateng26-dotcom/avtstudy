/**
 * Ascend lessons — T Level Management and Administration (City & Guilds 8715).
 * Core 5.1 Employer-set project · Core 4 Finance · Core 5 Policies and procedures.
 */
export const projectFinanceLessons = {
  "Employer-set project": [
    {
      key: "l1",
      title: "The employer-set project: research, planning and presenting",
      objective:
        "Interpret a project brief, choose and evaluate research methods, plan the work to a deadline, and present findings that answer the brief rather than describe the process.",
      minutes: 20,
      understand: `## Start with the brief

An employer-set project begins with a brief written by an employer. It sets the context, the task and the evidence required. Read it three times and separate three things:

1. **The task** — what you must produce or recommend.
2. **The audience** — who will act on it, and what they need.
3. **The constraints** — time, scope, format, and anything excluded.

Most weak projects fail here: they answer a question they found interesting rather than the one the brief asked. Before research begins, write the task in your own words and check it against the brief.

## Research methods

- **Primary** research you collect yourself — surveys, interviews, observation, work shadowing, analysis of an organisation's own records.
- **Secondary** research that already exists — reports, statistics, legislation, competitor information, published guidance.

**Quantitative** data gives numbers and patterns; **qualitative** data gives reasons and detail. Most useful projects use both: a survey to establish how often something happens, interviews to understand why.

Evaluate every source on four tests:

- **Currency** — is it recent enough for the question?
- **Authority** — who produced it, and are they in a position to know?
- **Accuracy** — can it be checked or triangulated against another source?
- **Bias** — what interest does the source have in the conclusion?

A supplier's own case study is evidence of what the supplier claims, not independent proof.

## Planning to a deadline

Work backwards from the submission date. Set milestones — research complete, analysis drafted, presentation rehearsed — and give each a date. Allow time for the analysis, which is where marks are usually lost: gathering data feels productive, but interpretation is the assessed skill.

## Presenting findings

A strong presentation follows a simple spine: the task, what you did and why, what you found, what it means, what you recommend, and what the limitations are. Recommendations must follow from the evidence, be specific enough to act on, and acknowledge cost or practical constraints.

Acknowledge limitations honestly — sample size, access, time. Naming a limitation is a strength; pretending there are none invites the reader to find them.

**Referencing** matters because it separates your evidence from your assertion and allows the reader to check you.`,
      example: `## Example: a brief on hybrid working

**Brief.** "Our 80 staff now work two days at home. Recommend how we should use the office space and what administrative processes must change. Present to the operations director in ten minutes."

**Interpretation.** The task is a recommendation on space and process, not an essay on hybrid working. The audience is one decision-maker who needs cost, risk and a clear recommendation.

**Research plan, with reasoning:**

- **Primary**: a short survey of all 80 staff on which days they attend and what they cannot do at home. High currency, directly relevant, but self-reported — people may overstate attendance.
- **Primary**: attendance data from the door access system for the last three months. Objective and cheap, and it can test the survey's accuracy. This is triangulation.
- **Secondary**: the current lease terms and the health and safety guidance on workplace occupancy — authoritative and necessary because space changes carry legal constraints.
- **Secondary**: a published report on hybrid working in similar-sized firms — useful context, but treated cautiously because its sample may differ from this organisation.

**Finding.** Attendance peaks on Tuesday and Wednesday; Monday and Friday are under 30% occupied. The survey says staff want more meeting rooms, not more desks.

**Recommendation.** Reduce fixed desks and add four bookable meeting rooms; move the stationery and post processes to a digital request form because the administrator who handled them is now at home two days a week.

**Limitations named.** Three months of data may not capture seasonal variation; the survey had a 55% response rate, so the views of 45% of staff are unrepresented.

**Why this is a strong answer.** Every recommendation is traceable to evidence, the limitations are stated before they are asked about, and the presentation answers the brief's two questions rather than describing the research journey.`,
      practise: `## Activity 1 — Judge the sources

For a project recommending improvements to a firm's customer complaint handling, rank these sources and justify your top and bottom choice.

1. The firm's complaint log for the last 12 months.
2. A blog by a customer service software vendor titled "Why firms lose customers".
3. Interviews with three members of the complaints team.
4. The industry regulator's published guidance on complaint handling.

**Model answer**

- **Top**: the complaint log (primary, current, directly about this firm, objective in the sense that it records what happened). It can be analysed by type, response time and outcome, which is exactly what the recommendation needs.
- **Bottom**: the vendor blog. It has a commercial interest in concluding that software solves complaints, and it is not about this firm. It could be used as context but never as proof.
- The regulator's guidance is authoritative and current, so it sets the standard the recommendations must meet. The three interviews are valuable for reasons and process failures that the log cannot show, but three people is a small sample and their views may not represent the team — so they support, rather than drive, the conclusion.

## Activity 2 — Structure the argument

Write the recommendation section (about 80 words) for a project finding that 40% of client onboarding forms are returned incomplete, and that the form asks for information the firm never uses.

**Model answer**

- "We recommend replacing the current onboarding form with a shorter version that collects only the information used in client set-up, and making the four essential fields mandatory before the form can be submitted. The evidence shows 40% of forms are returned incomplete, and that two of the twelve fields are never used by any team, so the form is asking for effort that creates no value. This change removes the main cause of delay at the point it occurs rather than correcting it afterwards. Cost is limited to administrative time to rebuild the form; we recommend trialling it with ten clients before full rollout."
- The structure is: recommendation, evidence, reasoning, cost, next step. It is specific enough to approve or reject, which is what a decision-maker needs.`,
      check: [
        {
          prompt: "Which is the best example of triangulating a finding?",
          options: [
            "Asking the same question twice in a survey",
            "Comparing survey responses about attendance with door access records",
            "Reading two articles by the same author",
            "Increasing the sample size of a single survey",
          ],
          answer: "Comparing survey responses about attendance with door access records",
          feedback:
            "Triangulation checks one source against an independent one. Two articles by the same author are not independent, and a larger sample of the same method does not test the method itself.",
        },
        {
          prompt: "A project brief asks for a recommendation on staff training. Which response best answers the brief?",
          options: [
            "A description of every training method available",
            "A recommendation for specific training, justified by evidence from the organisation",
            "A summary of the research process",
            "A list of sources consulted",
          ],
          answer: "A recommendation for specific training, justified by evidence from the organisation",
          feedback:
            "The brief asks for a recommendation. Describing methods or the research process answers a different question and leaves the decision-maker without an action.",
        },
        {
          prompt: "Why should a project state its limitations?",
          options: [
            "To reduce the marks lost for a small sample",
            "To show the reader how far the evidence supports the conclusion",
            "To fill the remaining word count",
            "To avoid making a recommendation",
          ],
          answer: "To show the reader how far the evidence supports the conclusion",
          feedback:
            "Limitations define the boundary of your claim, which makes the recommendation trustworthy. Hiding them invites the reader to discount the whole project.",
        },
      ],
      recap: [
        "Answer the brief's task for the brief's audience, within its constraints.",
        "Primary and secondary, quantitative and qualitative methods answer different questions.",
        "Test sources for currency, authority, accuracy and bias, and triangulate key findings.",
        "Present task, method, findings, meaning, recommendation and limitations — and name limitations honestly.",
      ],
    },
  ],

  "Core — Finance for business managers": [
    {
      key: "l1",
      title: "Budgets, cost behaviour and variances",
      objective:
        "Explain what a budget is for, classify costs as fixed or variable and direct or indirect, and calculate and interpret a budget variance.",
      minutes: 20,
      understand: `## Why budgets exist

A budget is a financial plan for a defined period, expressed in money or units. It does four jobs: **planning** (what resources are needed), **coordination** (so departments do not plan incompatible things), **control** (a benchmark to compare actual results against) and **authorisation** (a limit within which a manager may commit spending).

Two common approaches:

- **Incremental budgeting** — last year's figure adjusted for known changes. Quick, but it carries forward past waste.
- **Zero-based budgeting** — every cost must be justified from scratch. More rigorous, more time-consuming.

## Classifying costs

| Classification | Meaning | Example |
| --- | --- | --- |
| Fixed | Does not change with activity level, within a relevant range | Office rent, salaried manager |
| Variable | Changes in proportion to activity | Printing costs per brochure, hourly agency staff |
| Semi-variable | Has a fixed element plus a variable element | Phone line rental plus call charges |
| Direct | Can be traced to a specific product, service or contract | Materials for a specific job |
| Indirect (overhead) | Supports the organisation but cannot be traced to one output | Reception, insurance, heating |

Understanding cost behaviour lets a manager answer the question that matters: if activity rises by 20%, what happens to cost? Fixed costs spread over more units; variable costs rise with them. This is why a busy month can look more profitable per unit than a quiet one even at the same price.

## Variances

A **variance** is the difference between budgeted and actual figures.

- Actual cost **higher** than budget is **adverse** — it reduces profit.
- Actual cost **lower** than budget is **favourable**.
- For income the logic reverses: income above budget is favourable.

Calculate the variance in money, then as a percentage of budget:

**Variance % = (variance ÷ budget) × 100**

A variance is a question, not a conclusion. £500 adverse on a £1,000 budget (50%) matters more than £5,000 on a £500,000 budget (1%), and either may be explained by higher activity rather than poor control — which is why volume is checked before blame is allocated.`,
      example: `## Example: reading three variances

**Scenario.** An office services budget for the quarter:

| Line | Budget | Actual | Variance | % |
| --- | --- | --- | --- | --- |
| Stationery | £40,000 | £46,500 | £6,500 adverse | 16.25% |
| Training | £12,000 | £10,200 | £1,800 favourable | 15% |
| Agency staff | £25,000 | £25,000 | £0 | 0% |

**Working for stationery.** 46,500 − 40,000 = 6,500 overspend, adverse because it is a cost above budget. As a percentage: 6,500 ÷ 40,000 = 0.1625, so 16.25% over budget.

**Interpretation, with the questions a manager should ask:**

1. **Volume** — did the office take on more staff or a second site? If activity rose by 20%, a 16.25% overspend may be efficient rather than wasteful.
2. **Price** — did a supplier increase prices, or was a bulk-buy discount lost by ordering in small quantities?
3. **Control** — were orders authorised within limits, and is there a record of who ordered what?

**Training favourable.** Underspending is not automatically good news. £1,800 unspent may mean a course was cancelled — a saving — or that planned mandatory training has not happened, which is a risk deferred rather than a saving made.

**Agency staff exactly on budget.** Suspicious precision in a variable cost usually means the figure was plugged, or that the budget was flexed to actuals after the quarter closed. A manager should check the underlying hours.

**Why this matters.** The variance itself is arithmetic; the management judgement is deciding whether it signals a problem, a change in activity, or an accounting adjustment.`,
      practise: `## Activity 1 — Calculate and interpret

Budget: postage £8,000; actual £9,200. Budget: courier £6,000; actual £5,100.

1. Calculate each variance in money, as adverse or favourable, and as a percentage of budget.
2. Give one plausible business reason for each and one question you would ask.

**Model answer**

1. Postage: 9,200 − 8,000 = £1,200 adverse. Percentage: 1,200 ÷ 8,000 = 15% adverse. Courier: 6,000 − 5,100 = £900 favourable, 900 ÷ 6,000 = 15% favourable.
2. Postage: a price rise or an increase in mail volume — for example sending statutory notices to a larger client base. Question: has volume risen, and was the increase authorised?
   Courier: fewer urgent deliveries because a new same-day internal process was introduced, or a contract renegotiation. Question: is the reduction genuine efficiency, or are urgent items being sent by post instead, which would explain the postage overspend? The two variances may be connected, which is why they are read together.

## Activity 2 — Classify and predict

A training company runs courses in hired rooms with freelance trainers. Classify room hire, trainer fees and the manager's salary, then explain what happens to cost per learner if a course runs with 8 learners instead of 12.

**Model answer**

- Room hire is fixed for the day within the relevant range; trainer fees are usually fixed per course but variable if paid per learner; the manager's salary is fixed and indirect, since it supports all courses.
- If the course runs with 8 rather than 12 learners, fixed costs are unchanged, so cost per learner rises: the same room and fee are spread over fewer people. Variable costs per learner fall in total but not per learner.
- The management consequence: a minimum viable class size. Below it, the course may still run for educational reasons, but it is a decision to be taken knowingly rather than discovered afterwards.`,
      check: [
        {
          prompt: "A stationery budget is £20,000 and actual spend is £22,400. What is the variance?",
          options: [
            "£2,400 favourable, 12%",
            "£2,400 adverse, 12%",
            "£2,400 adverse, 10.7%",
            "£2,400 favourable, 10.7%",
          ],
          answer: "£2,400 adverse, 12%",
          feedback:
            "22,400 − 20,000 = £2,400 overspend, which is adverse. As a percentage of the £20,000 budget: 2,400 ÷ 20,000 = 12%. Dividing by actual spend would give 10.7% and is the wrong base.",
        },
        {
          prompt: "Which cost is variable in relation to the number of client packs produced?",
          options: ["Office rent", "The print and binding cost per pack", "The manager's salary", "Insurance"],
          answer: "The print and binding cost per pack",
          feedback:
            "It rises directly with the number produced. Rent, salary and insurance are fixed within a relevant range and do not change with output.",
        },
        {
          prompt: "A training budget shows a 15% favourable variance. What is the most appropriate management response?",
          options: [
            "Record it as an efficiency saving and move on",
            "Check whether planned training was cancelled, deferring a risk rather than saving money",
            "Increase next year's training budget by 15%",
            "Reduce the training budget permanently",
          ],
          answer: "Check whether planned training was cancelled, deferring a risk rather than saving money",
          feedback:
            "Underspending can be a saving or an unmet obligation. Favourable variances on committed spend must be investigated before being counted as good news.",
        },
      ],
      recap: [
        "Budgets plan, coordinate, control and authorise spending.",
        "Classify costs by behaviour (fixed, variable, semi-variable) and traceability (direct, indirect).",
        "Variance % = (variance ÷ budget) × 100; costs above budget are adverse.",
        "A variance is a question about volume, price or control — not a conclusion about performance.",
      ],
    },
    {
      key: "l2",
      title: "Cash flow, financial controls and interpreting performance",
      objective:
        "Distinguish cash flow from profit, identify the causes of a cash shortfall, describe the controls that protect money, and calculate gross and net profit margins.",
      minutes: 20,
      understand: `## Profit is not cash

**Profit** is income minus expenses over a period, recorded when a sale is made. **Cash flow** is money actually moving in and out of the bank. A business can be profitable and run out of cash: it invoices £50,000 in December, records the profit, and receives the money in February — while paying wages in December.

A **cash flow forecast** lists expected receipts and payments by month, opening and closing balance. Its value is that it shows the shortfall *before* it happens, when there is still time to act.

Common causes of a cash shortfall:

- **Late payers** — the most common in small organisations. Chasing invoices and setting credit terms are cash management, not admin trivia.
- **Overtrading** — growing faster than working capital allows: more sales mean more stock and wages paid before customers pay.
- **Seasonality** — a predictable quiet period that was not planned for.
- **Unexpected payments** — tax, repairs, a legal settlement.
- **Poor credit control** — no terms, no follow-up, no escalation.

## Controls that protect money

- **Segregation of duties** — the person who raises a payment does not approve it.
- **Authorisation limits** — spending approved at the right level.
- **Bank reconciliation** — the cash book is checked against the bank statement, and differences are investigated.
- **Petty cash imprest** — a fixed float, topped up to the same amount, with receipts for every payment.
- **Supplier checks and purchase orders** — spending committed only against an approved order.
- **Restricted access** to banking, payroll and the purchase ledger.

These are administrative controls, and they are the part of financial management an administrator most often owns.

## Interpreting performance

Two margins answer most questions:

- **Gross profit margin = (gross profit ÷ revenue) × 100** — how much is left after the direct cost of delivering the service.
- **Net profit margin = (net profit ÷ revenue) × 100** — how much is left after all costs.

If revenue is £250,000, gross profit £75,000 and net profit £20,000: gross margin is 75,000 ÷ 250,000 = 30%, net margin 20,000 ÷ 250,000 = 8%. The gap of 22 percentage points is the overhead — premises, administration, management.

A falling gross margin suggests direct costs are rising or prices are being discounted; a falling net margin with a stable gross margin points to overhead growth. That distinction tells a manager where to look.`,
      example: `## Example: a profitable month with a cash problem

**Scenario.** A small training provider has a busy November.

| Item | Amount |
| --- | --- |
| Opening bank balance | £5,000 |
| Receipts from clients | £20,000 |
| Payments (trainers, room hire, wages, VAT) | £32,000 |
| Closing balance | −£7,000 |

**Reasoning.**

1. **The arithmetic.** 5,000 + 20,000 − 32,000 = −£7,000. The organisation is overdrawn even though November's invoiced sales were strong, because two large clients pay on 30-day terms and their invoices were issued late in the month.
2. **The cause is timing, not trading.** Nothing here says the business is unprofitable. It says cash is arriving later than it is leaving.
3. **Options, with consequences.** Chase the two invoices and ask for early payment (fastest, no cost); agree a short-term overdraft (costs interest, requires lender consent); delay a non-urgent payment such as a planned equipment purchase (no cost, but may breach terms if it is contractual); reduce December commitments.
4. **The control failure.** A 13-week rolling forecast would have shown the December trough in October. Producing a forecast only when cash is short turns a manageable timing issue into a crisis.

**Judgement point.** The weakest response is to stop paying a supplier without telling them. It converts a cash problem into a supply and reputation problem, and possibly a legal one.

**Common mistake.** Treating the closing balance as profit. Profit for November could be positive while the bank balance is negative; they measure different things.`,
      practise: `## Activity 1 — Forecast the trough

Opening balance £3,000. January receipts £12,000, payments £15,000. February receipts £9,000, payments £14,000. March receipts £18,000, payments £12,000.

1. Calculate the closing balance for each month.
2. State the month of the greatest risk and two actions available in January.

**Model answer**

1. January: 3,000 + 12,000 − 15,000 = £0. February: 0 + 9,000 − 14,000 = −£5,000. March: −5,000 + 18,000 − 12,000 = £1,000.
2. February carries the greatest risk, with a £5,000 overdrawn position. Actions in January, while there is time: chase the largest January and February receivables and offer a small early-payment discount or firmer terms; and agree an overdraft facility with the bank before it is needed, since a facility arranged in advance is cheaper and more likely to be granted than one requested during a shortfall.

## Activity 2 — Margin reasoning

A firm's revenue rises 10% while gross margin falls from 32% to 27%. Net margin falls from 9% to 5%. Explain what this pattern suggests and name two things to investigate. (4 marks)

**Model answer**

- The pattern suggests growth bought at a price: revenue is up, but a lower proportion of each pound of sales remains after direct costs, so the firm is either discounting to win work or its direct costs — materials, subcontractors, delivery — have risen faster than prices.
- Net margin has fallen further than gross margin, so overheads have also grown, possibly because the extra volume needed more administrative staff and space.
- Investigate: the pricing and discount approvals for the new work, comparing quoted price against direct cost per job; and the overhead lines that grew, checking whether they are one-off setup costs or permanent additions.
- The judgement: growth with falling margins can still be right, but only if it is deliberate and the overheads will be recovered at higher volume. Without that, the firm is working harder for less.`,
      check: [
        {
          prompt: "A business records a £40,000 profit for the quarter but its bank balance has fallen. Which explanation is most likely?",
          options: [
            "The profit figure must be wrong",
            "Customers have been invoiced but have not yet paid",
            "Profit and cash are the same thing, so an error has occurred",
            "The business has paid too much tax",
          ],
          answer: "Customers have been invoiced but have not yet paid",
          feedback:
            "Profit is recorded when a sale is made; cash arrives when the customer pays. Timing differences are normal, which is why a cash flow forecast is kept separately.",
        },
        {
          prompt: "Revenue is £250,000, gross profit £75,000 and net profit £20,000. What is the net profit margin?",
          options: ["30%", "8%", "22%", "12.5%"],
          answer: "8%",
          feedback:
            "20,000 ÷ 250,000 = 0.08, so 8%. 30% is the gross margin and 22 percentage points is the overhead gap between the two.",
        },
        {
          prompt: "Which control best prevents a single administrator from paying a fraudulent supplier invoice?",
          options: [
            "A monthly bank reconciliation",
            "Segregation of duties, so a second person approves the payment",
            "A petty cash imprest",
            "A written expenses policy",
          ],
          answer: "Segregation of duties, so a second person approves the payment",
          feedback:
            "A reconciliation detects a problem after the money has gone; segregation prevents one person completing and concealing the transaction. Both are useful, but prevention is the stronger control here.",
        },
      ],
      recap: [
        "Profit measures performance over a period; cash flow measures money moving. They differ in timing.",
        "Late payers, overtrading, seasonality and unexpected payments cause shortfalls — a forecast shows them early.",
        "Segregation of duties, authorisation limits, reconciliations and the petty cash imprest are core controls.",
        "Gross margin shows direct-cost efficiency; the gap to net margin shows overhead. Falling margins need a cause, not just a number.",
      ],
    },
  ],

  "Core — Policies and procedures": [
    {
      key: "l1",
      title: "Policies, procedures and workplace documentation",
      objective:
        "Explain the purpose and types of organisational policies and procedures, how they are developed and approved, how legal duties differ from guidance, and how their impacts are assessed.",
      minutes: 35,
      understand: `## Policy, procedure, guidance

These are different documents with different jobs:

- **Policy** — a statement of intent and principle. What the organisation has decided and why. "The organisation will not tolerate bullying or harassment."
- **Procedure** — the required steps to carry out the policy. Who does what, in what order, by when. "A complaint is acknowledged within two working days, investigated by a manager not involved, and a written outcome issued within ten."
- **Guidance** — advice on how to apply the procedure well. Helpful, not mandatory.
- **Process** — the flow of work as it actually happens, which may differ from the procedure if the procedure is out of date.

Confusing policy with procedure produces documents that state an intention and give no way to follow it — the commonest reason a policy is ignored in practice.

## Why documentation exists

Consistency (the same decision is reached whoever handles it), compliance (proving a legal or regulatory requirement is met), quality (fewer errors and rework), fairness (decisions are defensible), and onboarding (new staff can learn the expected standard). A procedure nobody can find or understand delivers none of these, so usability is part of quality, not a nicety.

## Structure that works

A usable policy or procedure usually contains:

1. **Purpose** — what it is for, in one paragraph.
2. **Scope** — who and what it applies to, and explicit exclusions.
3. **Roles and responsibilities** — who owns it, who approves, who must follow it.
4. **The policy statement or the numbered steps** — written as instructions to a person doing the task, in sequence.
5. **Records** — what must be kept as evidence, and for how long.
6. **Related documents** — linked policies, forms, legislation.
7. **Version, owner, approval date, review date.**

Numbered steps should each start with a verb and name an owner and a timescale: "The administrator logs the complaint on the case system within one working day." Vague instructions ("complaints should be dealt with promptly") cannot be followed or audited.

## Version control and review

Every document needs a **version number**, a **date**, an **owner** and a **review date**. Superseded versions are withdrawn, not left on shared drives where someone will use the wrong one. A review cycle (annual, or triggered by a legal change or an incident) keeps documents accurate; a policy that has not been reviewed for five years is a liability, because it may describe practice that has changed or law that has moved.

**Communication and training** are part of implementation. A policy issued by email and never discussed is known to exist and not known in practice — which is exactly what an auditor will test.

## Why organisations have policies and procedures

Well-designed policies and procedures:

- support **consistent workflows**, so similar cases are handled to a reliable standard rather than depending on who is on duty;
- help **maintain equality**, because decisions use clear criteria and staff can challenge inconsistent treatment;
- **formalise processes**, making responsibilities, authority, hand-offs and records clear;
- support **legal and regulatory compliance**, translating duties into practical steps and evidence.

They also preserve organisational knowledge, support induction, reduce avoidable errors and make accountability possible. They should not create unnecessary bureaucracy: the control should be proportionate to the risk and useful to the people doing the work.

## Different organisations, different policy needs

The type and purpose of an organisation influence the policies it needs and the reason for them:

- A **profit-making business** may need policies on pricing authority, sales practices, expenses, customer complaints, conflicts of interest and information security to protect customers, assets and commercial reputation.
- A **not-for-profit organisation or charity** may need safeguarding, volunteer management, fundraising, grant conditions, trustee conflicts and the use of restricted funds, because it must protect beneficiaries and demonstrate that resources support its charitable purposes.
- A **social enterprise** combines trading with a social or environmental mission, so it may need policies covering trading standards, impact reporting, reinvestment of surpluses and how it protects the people or communities it serves.
- A **philanthropic organisation or funder** may need grant-making, eligibility, due diligence, conflicts of interest, monitoring and safeguarding policies so decisions are fair and donations are used for the intended purpose.

There is no single universal policy pack. The organisation identifies its legal duties, risks, activities, stakeholders and commitments, then designs controls that fit.

## Developing and approving a policy

A sound development process is consultative and controlled:

1. **Identify the need** — a new legal duty, audit finding, incident, service change, inequality concern or repeated inconsistency.
2. **Research and scope** — check the law, regulator guidance, existing policies, risks and the people affected. Decide what the policy must achieve and who it applies to.
3. **Draft with the right expertise** — involve the policy owner and relevant specialists such as HR, health and safety, data protection or legal advisers.
4. **Consult those affected** — use staff meetings, representative groups, staff surveys and, where applicable, recognised trade unions. Consultation can reveal impractical steps, equality impacts and unintended consequences. Record the feedback and explain how it was considered.
5. **Revise and check** — assess legal compliance, equality, cost, workload, accessibility, operational impact and consistency with other policies. Obtain board or committee feedback where governance arrangements require it.
6. **Approve formally** — the authorised manager, committee or board approves the final version under the organisation's scheme of delegation. Record the decision, approver, date and version. A draft or consultation copy is not yet an approved policy.
7. **Communicate, train and implement** — publish the controlled version, withdraw obsolete copies, explain responsibilities and provide training.
8. **Monitor and review** — check whether it is followed and whether it achieves its purpose; review on a planned date or after a legal change, incident or audit finding.

Meetings provide discussion and challenge; staff consultation tests how a rule works in practice; union consultation may be required by collective arrangements or be good practice where working conditions are affected; board feedback provides governance oversight. The exact approval authority depends on the organisation's constitution, delegation framework and policy.

## Legal requirements and non-mandatory guidance

Some duties arise directly from legislation. For example, employers have health and safety duties under the Health and Safety at Work etc. Act 1974, and organisations must comply with applicable equality, employment and data-protection law. The law requires the organisation to meet its duties; a particular document called a policy is not automatically mandated in every case. Organisations use policies and procedures to explain how they will meet those duties and to evidence compliance.

Other documents may be **non-mandatory guidance**: they recommend a helpful approach but do not create the same binding requirement as legislation or an approved organisational procedure. A guideline must not be presented as if it overrides the law or a mandatory policy. If guidance is adopted as an instruction through an organisation's rules, staff may still be expected to follow it internally.

## Assessing the impact of policies and procedures

Before and after implementation, assess the likely and actual effect on:

- staff workload, skills, confidence, autonomy and working conditions;
- equality, accessibility and whether any group is disadvantaged;
- customer or service-user experience, safety and quality;
- costs, resources, time, systems and operational capacity;
- legal exposure, consistency, accountability and reputation.

Use evidence rather than assumption: consult affected staff and service users, assess equality and operational risks, estimate cost and training needs, pilot where appropriate, and monitor indicators such as errors, complaints, completion times, absence or audit findings. If the policy creates disproportionate burden or unintended harm, revise the process while preserving the underlying legal duty.`,
      example: `## Example: an expenses policy after a fraud

**Scenario.** An internal audit finds three claims for taxis that were never taken, approved by the same manager who submitted them.

**Weak response.** "All staff must be honest about expenses." This is a statement of the obvious with no control, no record and no route to compliance.

**Better response, document by document:**

1. **Policy** — expenses are reimbursed only where they are necessary for work, supported by a receipt, and approved by a manager who is not the claimant.
2. **Procedure** — claim submitted within 30 days on the expenses form with receipts attached; line manager checks against the travel booking system; claims over £250 also approved by the department head; finance checks approval before payment; rejected claims are returned with a reason and logged.
3. **Records** — the approved claim, receipts and the approval trail are retained for six years, matching the organisation's financial retention schedule.
4. **Version control** — version 2.0, owner: finance manager, approved by the board, review date in twelve months or on any further incident.
5. **Communication** — briefed at team meetings, added to induction, and a one-page summary issued with the form.

**Reasoning.** Each element closes a specific gap found by the audit: the policy states the principle, the procedure creates an independent check, the records provide evidence, and the communication makes the requirement known. Without the second and third, the policy would be an aspiration.

**Judgement point.** The document also has to be usable. A twelve-page procedure that duplicates the form will not be read; the steps that matter are the approval route and the evidence required.`,
      practise: `## Activity 1 — Tell them apart

Classify each as policy, procedure or guidance, and explain what is missing if an organisation has only that one.

1. "The company will provide a safe working environment for all staff."
2. "Report any accident to the office manager immediately, record it in the accident book, and inform the health and safety lead within 24 hours."
3. "Where possible, avoid scheduling lone working after 8pm."

**Model answer**

1. Policy. On its own it states an intention but gives no route to follow, so nobody knows what to do, who records it, or how compliance is shown.
2. Procedure. On its own it tells people what to do but may lack the stated principle and the records requirement — it needs the policy to explain why, and a retention rule to say what evidence is kept and for how long.
3. Guidance. On its own it is optional advice, so it cannot be relied on for compliance; the mandatory requirement must sit in the policy or procedure.

## Activity 2 — Write a step

Rewrite this procedure step so it can be followed and audited: "Complaints should be handled promptly and escalated if serious."

**Model answer**

- "The administrator records every complaint on the case system within one working day, using the complaint reference and the client's contact details. The team leader reviews new complaints each morning and assigns an owner. Any complaint alleging a safeguarding risk, a financial loss over £500 or a data breach is escalated to the operations manager the same day, who decides whether to notify the regulator."
- The rewrite adds an owner, a system, a timescale and defined escalation triggers, which are the four things that make a step auditable. "Promptly" and "serious" are judgements that two people would apply differently, so neither can be evidenced to an auditor.

## Activity 3 — Develop, consult and assess

A medium-sized social enterprise is introducing a new policy for handling customer complaints. It has 70 employees, volunteers and a board of trustees. The draft would require all complaints to be submitted online, with a response within two working days.

1. Identify the people who should be consulted before approval and explain why.
2. Outline how the policy should be developed, approved and introduced.
3. Identify two possible impacts on staff or customers and explain how the organisation should assess them.
4. Distinguish a legal duty from non-mandatory guidance in this context.

**Model answer**

- Consult customer-facing staff, volunteers, managers, people who use the service, accessibility representatives and the relevant union or employee representatives where applicable. The board or delegated committee should provide governance feedback. Online-only reporting may exclude people with limited digital access or disabilities, while frontline staff can identify unrealistic response targets.
- Identify the need and legal context; define scope and responsibilities; draft with the complaints owner; consult affected groups through meetings and accessible feedback routes; assess equality, capacity and cost; revise; obtain formal approval from the authorised board or committee; publish a controlled version; train staff and volunteers; monitor outcomes and review.
- Possible impacts include increased workload and missed response targets, and exclusion of customers who cannot use online forms. Assess these through workload estimates, a pilot, complaint data, accessibility testing and feedback. Provide alternative routes where needed and monitor response times and resolution quality.
- The organisation must comply with applicable legal duties, such as equality and data-protection law. A recommended template or good-practice guide may be non-mandatory guidance unless adopted as an internal requirement; it cannot override legislation.`,
      check: [
        {
          prompt: "What is the essential difference between a policy and a procedure?",
          options: [
            "A policy is written by senior managers and a procedure by administrators",
            "A policy states intent and principle; a procedure states the required steps",
            "A policy is optional and a procedure is mandatory",
            "A policy applies to staff and a procedure applies to customers",
          ],
          answer: "A policy states intent and principle; a procedure states the required steps",
          feedback:
            "Both are normally mandatory; the difference is content, not seniority or audience. A policy without a procedure cannot be followed, and a procedure without a policy lacks its stated purpose.",
        },
        {
          prompt: "Why does a document need a version number and review date?",
          options: [
            "To make it look official",
            "So the current version can be identified and the document kept accurate",
            "Because legislation requires every document to be numbered",
            "To prevent staff from printing it",
          ],
          answer: "So the current version can be identified and the document kept accurate",
          feedback:
            "Version control stops outdated copies being used, and the review date forces accuracy to be checked as law and practice change.",
        },
        {
          prompt: "Which step is written so it can be audited?",
          options: [
            "Complaints are dealt with quickly",
            "Staff should use their judgement about escalation",
            "The administrator logs the complaint within one working day and the team leader assigns an owner",
            "Complaints are important and must be taken seriously",
          ],
          answer: "The administrator logs the complaint within one working day and the team leader assigns an owner",
          feedback:
            "It names an owner, an action, a system and a timescale. The others contain no evidence that could be checked.",
        },
      ],
      recap: [
        "Policy states intent; procedure states steps; guidance advises; process describes what actually happens.",
        "Documentation exists for consistency, compliance, quality, fairness and onboarding.",
        "Every procedure needs owner, steps, records, version and review date.",
        "Policy development should involve relevant expertise, staff and unions where applicable, board feedback and formal approval.",
        "Legal duties must be met; non-mandatory guidance advises but does not replace legislation or approved organisational rules.",
        "Assess effects on staff, equality, customers, costs, capacity, compliance and reputation before and after implementation.",
        "A step is auditable when it names who, what, where and when.",
      ],
    },
  ],
};