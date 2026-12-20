/**
 * T Level Management and Administration (City & Guilds 8715) — the two core
 * content areas that the first pass did not cover.
 *
 * Checked against the official specification v1.5 (March 2026) and the City &
 * Guilds introduction document, which list seven core content areas:
 * 1 Business context · 2 People · 3 Quality and compliance · 4 Finance ·
 * 5 Policies and procedures · 6 Project and change management · 7 Business behaviours.
 * Areas 4 and 5 are written here; the references use the official area numbers.
 */
export const coreTopics3 = [
  {
    component: "Core component — examined content",
    ref: "Core — Finance for business managers",
    title: "Finance for business managers",
    component: "Core component — examined content",
    summary:
      "Financial terminology, reporting, sources of finance, expenditure, budgets, bookkeeping and financial controls for management decisions.",
    minutes: 200,
    objectives: [
      "Explain the purpose of budgeting and the stages of the budgeting cycle",
      "Distinguish revenue expenditure from capital expenditure",
      "Calculate a budget variance and say whether it is adverse or favourable",
      "Explain why a profitable organisation can still run out of cash",
      "Identify the financial controls that protect an organisation's money",
    ],
    keyTerms: [
      "Budget",
      "Variance",
      "Adverse variance",
      "Favourable variance",
      "Revenue expenditure",
      "Capital expenditure",
      "Cash flow forecast",
      "Working capital",
      "Cost centre",
      "Imprest system",
    ],
    notes: `## Why a manager needs finance skills

Managers in every function spend money, request money and are asked to justify it. You do not need to prepare full accounts, but you do need to plan spending, read the figures you are given and explain a decision in money terms.

## Budgets

A **budget** is a financial plan for a defined period, usually a year split into months. Its purposes are to plan, to coordinate departments, to authorise spending, to motivate and to control by comparing what was planned with what happened.

The budgeting cycle:
1. Set objectives for the period.
2. Estimate income and expenditure for each cost centre.
3. Negotiate and agree the budget with budget holders.
4. Monitor actual figures against the budget through the year.
5. Investigate significant variances and take action.
6. Review the process for the next round.

A **cost centre** is a department or activity whose costs are recorded separately, so responsibility for spending can be assigned to a named budget holder.

## Revenue and capital expenditure

- **Revenue expenditure** is day-to-day running cost: salaries, stationery, rent, utilities, training. It is charged to the period in which it is incurred.
- **Capital expenditure** buys or improves an asset used for more than a year: a building, a vehicle, computer equipment. The cost is spread over the asset's useful life through **depreciation** rather than hitting one year's budget in full.

Confusing the two is a common and expensive error: treating a capital purchase as a running cost charges its whole cost to a single year, so that year's running costs are overstated and its reported profit is understated, while the later years that use the asset carry none of its cost and their profit is overstated.

## Variances

A variance is the difference between the budgeted figure and the actual figure.

\`Variance = Actual − Budget\`

For **costs**, spending more than budget is **adverse** (bad); spending less is **favourable**. For income, more than budget is favourable.

Worked example: the administration team budgeted £2,400 for stationery for the quarter and spent £2,760.
- Variance = £2,760 − £2,400 = £360.
- Actual spending is above budget on a cost line, so the variance is **£360 adverse**.

State it plainly: spending was £360 (15%) above budget, which is adverse. A variance is only useful if it is investigated: was the cause price (a supplier increase), volume (more printing than planned) or waste?

## Cash is not profit

Profit is income minus expenses over a period. Cash is money in and out of the bank. They differ because:
- sales on credit count as income before the customer pays;
- buying equipment is a cash outflow but not an expense of the period;
- paying off a loan is cash out but not an expense (only the interest is).

A business can be profitable and still fail if it cannot pay wages on Friday. That is why a **cash flow forecast** — expected receipts and payments by month — matters, and why **working capital** (current assets minus current liabilities) is monitored.

## Financial controls

- **Segregation of duties**: the person who authorises a payment is not the person who makes it or reconciles the bank.
- **Authorisation limits**: spending above a set amount needs a named manager's approval.
- **Petty cash imprest**: a fixed float, topped up to the same amount when receipts are produced.
- **Reconciliation**: bank statements checked against the cash book monthly.
- **Purchase orders and three-way matching**: order, delivery note and invoice must agree before payment.
- **Asset register**: capital items recorded, numbered and checked.

## Explaining a financial decision

Use a structure: what is proposed, what it costs, what it saves or earns, when the money is needed, the risk, and the recommendation. Quote figures, state the period, and say what is an estimate.`,
    misconceptions: [
      "Treating profit and cash as the same thing — a sale on credit is profit but not yet cash.",
      "Calling any overspend a 'loss' — it is an adverse variance against budget.",
      "Classifying a laptop as revenue expenditure because it was cheap.",
      "Assuming a favourable variance is always good — underspending on maintenance or training may cost more later.",
    ],
    examTips: [
      "When asked to calculate a variance, always state the figure, then whether it is adverse or favourable, then one likely cause.",
      "Show your working: marks are given for the method even when the final figure slips.",
      "For a 'recommend' question, give the financial effect and one non-financial factor, then a clear decision.",
    ],
    assessmentObjectives: ["AO1", "AO2", "AO3"],
    cards: [
      {
        front: "Define a budget.",
        back: "A financial plan for a set period, agreed in advance, that authorises spending and provides the benchmark for control.",
        difficulty: "easy",
      },
      {
        front: "Revenue or capital expenditure: replacing the office's laptops?",
        back: "Capital expenditure — the laptops are assets used for more than a year, so the cost is spread over their useful life rather than charged in one month.",
        difficulty: "easy",
      },
      {
        front: "A team budgeted £2,400 for stationery and spent £2,760. State the variance.",
        back: "£360 adverse (15% over budget).",
        difficulty: "medium",
      },
      {
        front: "Give two reasons profit and cash differ.",
        back: "Credit sales count as income before payment arrives; buying an asset is a cash outflow that is not an expense of the period. Loan repayments are also cash out but not an expense.",
        difficulty: "medium",
      },
      {
        front: "What does segregation of duties mean in financial control?",
        back: "No single person both authorises and records or pays the same transaction, so error or fraud needs collusion.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A cost centre budgeted £18,000 for wages and £4,500 for training in a quarter. Actual wages were £19,200 and actual training was £3,900. Calculate the variance on each line, state whether each is adverse or favourable, and give one possible cause of the wages variance.",
        answer:
          "Wages: £19,200 − £18,000 = £1,200 adverse (6.7% over). Training: £4,500 − £3,900 = £600 favourable (13.3% under). A likely cause of the wages overspend is overtime cover for sickness or an unplanned temporary hire; the training underspend may mean planned courses were cancelled, which is only 'good' if the training need has gone away.",
        markPoints: [
          "Wages variance calculated as £1,200",
          "Wages identified as adverse",
          "Training variance calculated as £600",
          "Training identified as favourable",
          "One credible cause of the wages overspend",
        ],
        explanation:
          "Always calculate, then label, then interpret. A favourable training variance can hide a missed development need, so say so rather than assuming it is good news.",
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A small training company made a profit last year but had to delay paying two suppliers. Explain how this is possible and name one control that would have warned the managers earlier.",
        answer:
          "Profit is earned when income is recognised, not when cash arrives. If customers were invoiced late in the year and had not paid by the year end, the profit is recorded while the bank balance is low, and supplier payments fall due before the receipts arrive. A monthly cash flow forecast (or a working capital review) would have shown the shortfall in advance.",
        markPoints: [
          "Profit and cash are different measures",
          "Income recognised before the cash is received (credit sales)",
          "Timing of supplier payments creating a shortfall",
          "A named control: cash flow forecast, aged debtor review or working capital monitoring",
        ],
        explanation:
          "The examiner is testing whether you can separate the profit and loss account from the bank balance.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core — Policies and procedures",
    title: "Policies, procedures and workplace documentation",
    component: "Core component — examined content",
    summary:
      "The difference between a policy and a procedure, how both are written, version-controlled and kept compliant, and how an organisation monitors whether they are actually followed.",
    minutes: 35,
    objectives: [
      "Distinguish a policy from a procedure and explain why an organisation needs both",
      "Describe the stages of writing and approving a workplace procedure",
      "Explain version control and why superseded documents must be withdrawn",
      "Explain how policies are communicated, trained and monitored",
      "Identify the consequences of non-compliance for the individual and the organisation",
    ],
    keyTerms: [
      "Policy",
      "Procedure",
      "Standard operating procedure",
      "Version control",
      "Compliance",
      "Audit trail",
      "Non-compliance",
      "Review cycle",
    ],
    notes: `## Policy and procedure are not the same thing

- A **policy** states what the organisation has decided and why. It is written in plain language, approved at a senior level and changes rarely. Example: "The organisation will not tolerate bullying or harassment."
- A **procedure** states how that decision is carried out, step by step, and who does what. It changes more often as systems change. Example: "A complaint of bullying is reported to the line manager, recorded on the incident log within 24 hours and referred to HR within two working days."

A policy without a procedure is an intention nobody can follow. A procedure without a policy has no authority behind it.

## Why documentation matters

- **Consistency**: every customer and colleague gets the same treatment.
- **Legal and regulatory compliance**: health and safety, data protection, employment law and sector rules all require documented arrangements.
- **Training**: a new starter can be trained to a known standard.
- **Accountability**: an **audit trail** shows who did what, when, and on what authority.
- **Defence**: in a dispute or inspection, a written, followed procedure is evidence.

## Writing a procedure

1. Agree the purpose and scope — what it covers and, importantly, what it does not.
2. Identify the owner, who is accountable for keeping it current.
3. Map the steps in order, with the decision points and who is responsible at each.
4. Name the records created and where they are stored.
5. Reference the law, standard or policy it satisfies.
6. Draft, then have it checked by someone who does the job and someone who owns the risk.
7. Approve, date, number and publish.
8. Train the people affected and record that training.

Good procedures are short, use active verbs ("check", "record", "escalate"), and avoid jargon. A **standard operating procedure (SOP)** is the same idea applied to a routine task.

## Version control

Every controlled document carries a version number, an issue date, an owner and a next review date. When a procedure changes:
- the new version is approved and published;
- the old version is withdrawn from every place it appears, including shared drives and printouts;
- the change is communicated to the people affected.

Keeping an old version in circulation is one of the most common causes of an audit finding, because two people can follow two different rules and both believe they are compliant.

## Communication and monitoring

Publishing a document does not make it happen. Organisations:
- induct and train staff, keeping a record of attendance;
- remind staff at team meetings and through the intranet;
- build checks into routine work (a supervisor sign-off, a checklist);
- sample and audit — read a handful of records to see whether the steps were really followed;
- review on a fixed **review cycle** (for example annually, or after any incident or change in the law).

## Non-compliance

For the individual: disciplinary action, dismissal in serious cases, and personal liability where the law imposes a duty (for example health and safety breaches).

For the organisation: fines and enforcement notices, compensation claims, loss of a contract, loss of a licence, reputational damage, and weaker evidence in any legal defence.

## Getting the balance right

Too little documentation leaves decisions to habit and personality. Too much buries staff in paperwork they ignore. The test is whether the document changes what someone does — if not, it is decoration.`,
    misconceptions: [
      "Calling a one-page list of rules a 'policy and procedure' when it says neither what is decided nor who does what.",
      "Assuming a document is compliant because it exists — compliance means it is followed and the evidence is kept.",
      "Leaving the old version on the shared drive 'in case someone needs it'.",
      "Thinking procedures are only for regulated industries.",
    ],
    examTips: [
      "When asked to 'evaluate the impact of non-compliance', give one consequence for the individual and one for the organisation, then a judgement on severity.",
      "Use the words policy and procedure precisely — examiners award marks for the distinction.",
      "For an improvement question, suggest a review date and an audit sample as your two controls.",
    ],
    assessmentObjectives: ["AO1", "AO2", "AO4"],
    cards: [
      {
        front: "Distinguish a policy from a procedure.",
        back: "A policy states what the organisation has decided and why; a procedure states how it is carried out, step by step, and who is responsible.",
        difficulty: "easy",
      },
      {
        front: "Why must a superseded version of a procedure be withdrawn?",
        back: "So that everyone follows one current rule — two live versions mean two different practices and a failed audit.",
        difficulty: "medium",
      },
      {
        front: "What four details should a controlled document carry?",
        back: "Version number, issue date, document owner, and next review date.",
        difficulty: "medium",
      },
      {
        front: "Give one consequence of non-compliance for the individual and one for the organisation.",
        back: "Individual: disciplinary action, or personal liability under health and safety law. Organisation: fines or enforcement notices, compensation claims and reputational damage.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A college's data protection procedure was updated in September to require all student records to be stored in the new system. In November an audit found that two teams were still saving spreadsheets to a shared drive. Explain two weaknesses in how the change was managed and recommend one control to prevent a repeat.",
        answer:
          "First weakness: the change was published but the old practice was not withdrawn — the shared drive remained available and the previous version stayed in circulation, so teams continued with what they knew. Second weakness: there is no evidence of training or communication with the affected teams, and no check between September and November, so the gap was found only by an audit two months later. Recommendation: withdraw the old location's write access on the day the new procedure goes live, brief the teams with a recorded training session, and add a monthly sample check by the data protection lead for the first quarter.",
        markPoints: [
          "Old practice or version left available",
          "No evidence of training or communication",
          "No interim monitoring before the audit",
          "Recommendation to remove or lock the old location",
          "Recommendation to record training for affected staff",
          "Recommendation for a scheduled sample check",
        ],
        explanation:
          "A document change is a change project: publish, remove the old route, train, then check. Naming a check and a timescale earns the higher marks.",
        ao: "AO3",
      },
    ],
  },
];