/**
 * T Level Accounting (Pearson 610/0007/9) — core component, part 2.
 * Areas 8 to 13 of the core content.
 */
export const accountingCoreB = [
  {
    component: "Core component — examined content",
    ref: "Core 8 — Fundamentals of law",
    title: "Fundamentals of law",
    summary:
      "The legal principles an accountant meets in practice: contract formation, negligence, employment duties, company law and data protection.",
    minutes: 40,
    objectives: [
      "Explain the elements required to form a valid contract",
      "Distinguish a condition from a warranty and explain remedies for breach",
      "Explain the duty of care owed by an accountant and the risk of negligence",
      "Outline the main statutory duties owed by an employer",
      "Explain the legal significance of the separate legal person in company law",
    ],
    keyTerms: [
      "Offer",
      "Acceptance",
      "Consideration",
      "Intention to create legal relations",
      "Breach of contract",
      "Damages",
      "Duty of care",
      "Negligence",
      "Vicarious liability",
      "Separate legal person",
    ],
    notes: `## Forming a contract

A valid contract needs four elements:
1. **Offer** — a definite promise on stated terms.
2. **Acceptance** — unqualified agreement to those terms. A counter-offer (changing the price) destroys the original offer.
3. **Consideration** — something of value exchanged each way. In business, the price and the goods or service.
4. **Intention to create legal relations** — presumed in commercial dealings, presumed absent in social ones.

Terms vary in importance. A **condition** is fundamental: breaching it allows the injured party to terminate and claim damages. A **warranty** is minor: breach allows damages only. An exclusion clause can limit liability but is interpreted strictly against the party relying on it and cannot exclude liability for death or personal injury caused by negligence.

## Remedies

The usual remedy is **damages** — putting the injured party in the position they would have been in had the contract been performed. The claimant must mitigate their loss, and damages must not be too remote. Other remedies include specific performance, an injunction, or rescission.

## Negligence and professional duty

An accountant owes a **duty of care** to those they know will rely on their work. Negligence requires: a duty of care, a breach of the standard expected of a reasonably competent professional, and loss caused by that breach.

Practical protections: a clear engagement letter defining scope, working to professional standards, supervision and review, professional indemnity insurance, and clear limitation of liability where the law allows. Advising a client that a set of figures is unaudited, when it is not, can create liability to a third party who relied on it.

**Vicarious liability**: an employer can be liable for acts of employees carried out in the course of employment, which is why employers train, supervise and insure.

## Employment duties

Employers must provide a written statement of particulars, pay at least the national minimum or living wage, provide itemised payslips, deduct and remit PAYEATPA and pension contributions, provide statutory leave and rest breaks, maintain a safe working environment, and not discriminate unlawfully. Payroll errors on failure of these duties expose the employer to tribunal claims, penalties and reputational damage.

## Company law essentials

A registered company is a **separate legal person**: it owns property, contracts in its own name, and can sue and be sued. Directors act as its directing mind and have statutory duties — to act within their powers, promote the success of the company, exercise independent judgement, exercise reasonable care and skill, avoid conflicts of interest, and not accept benefits from third parties.

Directors must also keep adequate accounting records and file accounts; failure is an offence and can lead to disqualification.

## Data protection and confidentiality

Personal data must be processed lawfully and securely, held only as long as needed, and provided to the individual on request. Accountants hold payroll, customer and supplier data, so they must apply access controls and secure disposal, and must not disclose data outside the lawful basis.

## Where the law and accounting meet

The accountant's records are frequently the evidence in a legal dispute: whether a payment was made, whether terms were agreed, whether a loss occurred. That is why documentation, dates and audit trails matter beyond compliance.`,
    misconceptions: [
      "Believing a verbal agreement cannot be a contract — it can, though it is harder to prove.",
      "Thinking any breach lets the injured party walk away; only breach of a condition normally allows termination.",
      "Assuming a director is personally liable for company debts — the company is a separate legal person.",
    ],
    examTips: [
      "For contract questions, work through the four elements in order and say which is missing.",
      "For negligence, use the three-part test: duty of care, breach of that duty, and loss caused by the breach.",
    ],
    assessmentObjectives: ["AO1", "AO2"],
    cards: [
      {
        front: "State the four elements of a valid contract.",
        back: "Offer, acceptance, consideration, and intention to create legal relations.",
        difficulty: "easy",
      },
      {
        front: "Distinguish a condition from a warranty.",
        back: "A condition is a fundamental term — breach allows termination and damages. A warranty is minor — breach allows damages only.",
        difficulty: "medium",
      },
      {
        front: "What three things must a claimant prove in negligence?",
        back: "That a duty of care was owed, that the duty was breached, and that the breach caused the loss claimed.",
        difficulty: "medium",
      },
      {
        front: "Why does the 'separate legal person' principle matter to an accountant?",
        back: "The company's transactions, assets and liabilities are separate from the owners', which is why directors' personal spending is not a company expense and shareholders have limited liability.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A business agrees by email to buy 200 units at £12 each, delivery within 14 days. The supplier then emails to say the price is £14 and delivery will take 30 days. Explain the legal position.",
        answer:
          "The original offer was accepted at £12 with delivery within 14 days, so a contract exists on those terms. The supplier's email is a counter-offer, which does not vary the existing contract unless the buyer accepts it; the buyer may instead insist on performance at £12 or treat the refusal as a breach and claim damages. If the buyer simply accepts the new terms, a second contract replaces the first.",
        markPoints: [
          "Contract formed on the original terms",
          "Counter-offer does not automatically vary the contract",
          "Buyer may insist on the original terms",
          "Or treat as breach and claim damages",
        ],
        explanation: "The key idea is that a counter-offer does not rewrite an agreed contract.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 9 — Fundamentals of financial accounting",
    title: "Fundamentals of financial accounting",
    summary:
      "The accounting equation, double entry, the adjustments that make the figures honest, and the statements those figures produce — with worked examples.",
    minutes: 60,
    objectives: [
      "Apply the accounting equation and explain what each element represents",
      "Record transactions using double entry and explain debits and credits",
      "Prepare accruals, prepayments and depreciation adjustments",
      "Explain the treatment of irrecoverable debts and inventory valuation",
      "Prepare a simple statement of profit or loss and statement of financial position",
    ],
    keyTerms: [
      "Accounting equation",
      "Double entry",
      "Debit",
      "Credit",
      "Trial balance",
      "Accrual",
      "Prepayment",
      "Depreciation",
      "Irrecoverable debt",
      "Net realisable value",
      "Capital",
      "Drawings",
    ],
    notes: `## The accounting equation

**Assets = Capital + Liabilities**

Assets are resources controlled by the business; liabilities are what it owes; capital is the owner's claim on the business. Every transaction changes at least two figures and the equation always balances.

If a business buys £2,000 of equipment on credit: assets (equipment) increase £2,000 and liabilities (payables) increase £2,000. Balanced.

If the owner introduces £5,000 cash: assets increase £5,000 and capital increases £5,000.

## Double entry

Every transaction has two equal and opposite entries:
- **Debit** the receiver of value, **credit** the giver.
- Debits increase assets and expenses; credits increase liabilities, capital and income.

Worked example — pay £600 rent by bank:
- Debit rent expense £600
- Credit bank £600

Worked example — invoice a customer £900:
- Debit receivables £900
- Credit sales £900

The **trial balance** lists every account balance; total debits must equal total credits. If they do not, there is an arithmetic or posting error — but note that a trial balance can balance and still contain errors of principle, omission, commission or compensating errors.

## Accruals and prepayments

- **Accrual** — an expense incurred but not yet invoiced. Charge it in this period and show a liability.
- **Prepayment** — an expense paid in advance. Charge only the part used this period and carry the rest as an asset.

Worked example: insurance of £2,400 paid on 1 July for 12 months; year end 31 December.
- Months used this year: 6. Expense = £1,200.
- Prepayment carried forward = £1,200.

## Depreciation

Depreciation spreads the cost of a non-current asset over its useful life. It is an estimate, not a valuation.

**Straight line**: (cost − residual value) ÷ useful life.
A machine costing £12,000, residual £2,000, life 5 years → £2,000 per year.

**Reducing balance**: a fixed percentage of the carrying amount each year.
Same machine at 25% reducing balance: year 1 = £3,000; year 2 = 25% × £9,000 = £2,250.

The double entry: debit depreciation expense, credit accumulated depreciation (which reduces the carrying amount in the statement of financial position).

## Irrecoverable debts

A customer who will not pay: debit irrecoverable debts expense, credit receivables. If some of a previously written-off debt is later recovered, reverse that portion. A **provision for doubtful debts** anticipates the part of the remaining balance that may not be collected.

## Inventory

Inventory is valued at the **lower of cost and net realisable value** (selling price less costs to complete and sell). This applies prudence: never carry stock above the amount it will actually realise.

## The two statements

**Statement of profit or loss**: revenue − cost of sales = gross profit; − expenses = profit for the year.

**Statement of financial position**: non-current assets + current assets − current liabilities − non-current liabilities = net assets, which equals capital plus retained profit.

Worked mini example: revenue £40,000, cost of sales £24,000, expenses £9,000 → gross profit £16,000, profit £7,000. If opening capital was £20,000 and drawings £3,000, closing capital = £20,000 + £7,000 − £3,000 = £24,000.`,
    misconceptions: [
      "Thinking a balanced trial balance proves the accounts are correct — several error types leave it balanced.",
      "Crediting a sale when invoicing a customer; receivables are debited.",
      "Treating depreciation as money set aside — it is an allocation of cost, not cash.",
      "Valuing inventory at selling price, or at cost when net realisable value is lower.",
    ],
    examTips: [
      "Write out the double entry before calculating; it prevents most slips and earns method marks.",
      "For adjustments, state the effect on profit and the effect on the statement of financial position separately.",
      "Check that your statement of financial position balances — if it does not, look for a missing accrual or a mistyped figure.",
    ],
    assessmentObjectives: ["AO1", "AO2"],
    cards: [
      {
        front: "State the accounting equation.",
        back: "Assets = Capital + Liabilities.",
        difficulty: "easy",
      },
      {
        front: "What is the double entry for a credit sale of £900?",
        back: "Debit receivables £900, credit sales £900.",
        difficulty: "easy",
      },
      {
        front: "Insurance of £2,400 covers 12 months from 1 July; year end 31 December. What is the expense and the prepayment?",
        back: "Expense £1,200 (six months used); prepayment £1,200 carried forward as a current asset.",
        difficulty: "medium",
      },
      {
        front: "A machine costs £12,000, residual value £2,000, life 5 years. Calculate the straight-line depreciation.",
        back: "(£12,000 − £2,000) ÷ 5 = £2,000 per year.",
        difficulty: "medium",
      },
      {
        front: "At what amount is inventory valued?",
        back: "The lower of cost and net realisable value.",
        difficulty: "easy",
      },
      {
        front: "Name two errors that leave a trial balance in balance.",
        back: "Any two of: error of omission, error of principle, error of commission, compensating errors, error of original entry, reversal of entries.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A business has opening capital of £18,000. During the year it makes a profit of £9,500, the owner takes drawings of £6,000, and a new loan of £5,000 is received in cash. Calculate closing capital and closing net assets, and state why the two figures must agree.",
        answer:
          "Closing capital = £18,000 + £9,500 − £6,000 = £21,500. The loan is a liability, not capital, so it does not affect capital; it increases assets (cash) and liabilities by £5,000 equally. Closing net assets = assets − liabilities = £21,500, because the accounting equation requires assets to equal capital plus liabilities at all times.",
        markPoints: [
          "Closing capital £21,500",
          "Profit added and drawings deducted",
          "Loan correctly excluded from capital",
          "Net assets equal to closing capital",
          "Explanation via the accounting equation",
        ],
        explanation:
          "The loan is the trap: it funds the business but belongs to a lender, so it is a liability.",
        ao: "AO2",
      },
      {
        type: "calculation",
        difficulty: "hard",
        marks: 6,
        prompt:
          "At the year end a business has receivables of £24,000. It decides that £1,500 is irrecoverable and that 3% of the remaining balance is doubtful. Show the entries and the net receivables figure in the statement of financial position.",
        answer:
          "Write off £1,500: debit irrecoverable debts expense, credit receivables. Remaining receivables £22,500. Provision for doubtful debts = 3% × £22,500 = £675. Net receivables in the statement of financial position = £22,500 − £675 = £21,825. The expense for the year includes £1,500 plus the £675 provision (adjusted for any opening provision).",
        markPoints: [
          "£1,500 written off against receivables",
          "Remaining balance £22,500",
          "Provision £675",
          "Net receivables £21,825",
          "Expense treatment explained",
        ],
        explanation: "Always deduct the write-off before calculating the percentage — the doubtful balance is what remains.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 10 — Technology in accounting",
    title: "Technology in accounting",
    summary:
      "Accounting software, spreadsheets and automation: what they do well, where they fail, and the controls that keep computerised records reliable.",
    minutes: 35,
    objectives: [
      "Describe the functions of computerised accounting systems",
      "Explain the advantages and risks of cloud accounting",
      "Explain the controls needed in a computerised system",
      "Describe the risks of spreadsheet error and how to reduce them",
      "Explain how automation and AI change the accountant's role",
    ],
    keyTerms: [
      "Cloud accounting",
      "General ledger",
      "Application controls",
      "Access rights",
      "Audit trail",
      "E-invoicing",
      "Robotic process automation",
      "Data integrity",
      "Encryption",
      "Backup",
    ],
    notes: `## What accounting systems do

A computerised ledger records transactions once and posts the double entry automatically, produces a trial balance on demand, holds customer and supplier master files, raises invoices and calculates VAT, runs payroll and produces reports. The value is speed and consistency; the risk is that one wrong setup repeats the error across thousands of transactions.

## Cloud accounting

Advantages: access from anywhere, automatic backups, subscription pricing instead of capital spend, live data for the client and adviser, and easy integration with banks and invoicing apps.

Risks: dependence on connectivity, data held by a third party (so the contract, security and exit terms matter), weak access control if passwords are shared, and over-permissive user roles. The organisation remains responsible for the data even though a provider holds it.

## Controls in a computerised system

- **Unique user accounts**, never shared logins, with role-based access: a purchase ledger clerk should not be able to edit the supplier master file or post to the nominal ledger.
- **Authorisation limits** built into the workflow, so a payment over a threshold requires a second approver.
- **Audit trail** — the system records who posted what, when, and what it replaced. An audit trail that can be switched off or edited is not a control.
- **Master file change reports** reviewed regularly, especially bank detail changes.
- **Reconciliations** between the ledger, the bank and the control accounts.
- **Backups**, tested by restoration, plus a documented recovery plan.
- **Segregation of duties** maintained in the software, not just on paper.

## Spreadsheet risk

Spreadsheets are powerful and unregulated. The common failures: a formula copied down with a relative reference pointing at the wrong row, a hard-coded figure overwriting a formula, a range that misses the last row, duplicated rows, and versions emailed between staff with no version control.

Reducing the risk: separate input, calculation and output sheets; protect formula cells; use named ranges; add a check row that totals independently; document assumptions; review with a second pair of eyes; and move recurring processes into the accounting system rather than rebuilding them each month.

## Automation and AI

**Robotic process automation** handles rules-based, repetitive work: extracting invoice data, matching purchase orders, coding transactions. Machine learning is used for anomaly detection and cash forecasting. The effect on the role is a shift from data entry to checking, interpreting and advising — which raises the value of judgement, scepticism and communication.

Two cautions: automation repeats a bad rule perfectly, and a model's output is only as good as the data and the assumptions behind it. Someone must still be accountable for the figure.

## Digital reporting

Making Tax Digital requires digital records and digital filing for VAT and increasingly for other taxes. E-invoicing and structured data reduce transcription errors but require clean master data — a supplier with three spellings in the system will still break a match.`,
    misconceptions: [
      "Thinking software prevents error — it prevents arithmetic error, not coding error or a wrong setup.",
      "Assuming cloud data is automatically secure; access control and user discipline remain the organisation's job.",
      "Believing automation removes the need for review — it removes the typing, not the judgement.",
    ],
    examTips: [
      "For 'advantages and risks' questions, pair each advantage with the matching risk in the same paragraph.",
      "Name specific controls rather than saying 'better security'.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Give two advantages and two risks of cloud accounting.",
        back: "Advantages: access from anywhere, automatic backups and live data. Risks: dependence on connectivity and reliance on a third party's security and contract terms.",
        difficulty: "medium",
      },
      {
        front: "Why must user accounts in an accounting system be unique?",
        back: "So the audit trail identifies who posted each entry; shared logins destroy accountability.",
        difficulty: "easy",
      },
      {
        front: "Name three ways to reduce spreadsheet risk.",
        back: "Any three of: separate input and calculation sheets, protect formula cells, use named ranges, add an independent check total, document assumptions, second-person review, version control.",
        difficulty: "medium",
      },
      {
        front: "What does robotic process automation typically do in a finance team?",
        back: "Rules-based repetitive tasks such as extracting invoice data, matching orders to invoices and coding transactions.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A small business keeps its purchase ledger in a spreadsheet that three staff can edit, and the same person who updates it also prepares the bank payments. Explain two risks and one control for each.",
        answer:
          "First risk: with three editors and no version control, one person can overwrite another's formula or delete a row and nobody will know, so the ledger may be wrong without any record of why. Control: move the ledger into accounting software with unique logins and an audit trail, or at minimum protect the calculation cells and record changes in a change log. Second risk: the person who records the invoices also pays them, so a fictitious invoice could be entered and paid without challenge. Control: separate the duties so a second person authorises the payment run against the ledger, and reconcile the bank monthly.",
        markPoints: [
          "Risk: unauthorised or untraceable spreadsheet changes",
          "Control: access control, protected cells or a proper system with an audit trail",
          "Risk: same person records and pays (fraud or error)",
          "Control: segregation of duties plus bank reconciliation",
        ],
        explanation: "Pair every risk with a control that actually addresses it.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 11 — Data-driven innovation and design thinking",
    title: "Data-driven innovation, analytics and design thinking",
    summary:
      "How accountants turn raw data into decisions: the types of analytics, the quality tests on data, and the design-thinking process for improving a process or service.",
    minutes: 40,
    objectives: [
      "Distinguish descriptive, diagnostic, predictive and prescriptive analytics",
      "Apply tests of data quality: accuracy, completeness, consistency and timeliness",
      "Explain how visualisation supports decision making and how it can mislead",
      "Describe the stages of the design thinking process",
      "Recommend an improvement to a finance process using data and user insight",
    ],
    keyTerms: [
      "Descriptive analytics",
      "Diagnostic analytics",
      "Predictive analytics",
      "Prescriptive analytics",
      "Data quality",
      "Data visualisation",
      "Design thinking",
      "Empathy",
      "Prototype",
      "KPI",
    ],
    notes: `## Four kinds of analytics

- **Descriptive** — what happened. A monthly profit report, a sales dashboard.
- **Diagnostic** — why it happened. Variance analysis drilling into which product or region moved.
- **Predictive** — what is likely to happen. A cash forecast, a churn model, a demand projection.
- **Prescriptive** — what should be done. Optimising a payment run, recommending a price.

Most finance teams are strong on the first two and weak on the last two. Value sits in moving up the ladder.

## Data quality

Analysis is only as good as the data. Test:
- **Accuracy** — does the figure match the source document?
- **Completeness** — are any transactions missing, for example a month with no supplier invoices?
- **Consistency** — is the same customer recorded once, with the same code, across systems?
- **Timeliness** — is the data recent enough to act on?
- **Validity** — does it comply with the rules (a VAT rate that exists, a date in range)?

A quick sense check — comparing this month to last, and to the same month last year — catches most errors before they reach a decision-maker.

## Visualisation

A chart should make one point obvious. Good practice: start the y-axis at zero for bar charts, label units, use one colour for emphasis and grey for context, and avoid pie charts with more than about four slices. Poor practice: truncated axes that exaggerate change, 3D effects, and dual axes that imply a relationship that is not there.

A **KPI** is a measure tied to an objective. Good KPIs are specific, measurable, owned by a named person and reviewed on a fixed cycle. A dashboard with forty KPIs has none.

## Design thinking

A human-centred process for solving a problem:
1. **Empathise** — talk to the people who use the process. Where does it hurt?
2. **Define** — state the problem in one sentence from their point of view.
3. **Ideate** — generate options without judging them yet.
4. **Prototype** — build a cheap, quick version: a mock invoice form, a draft approval flow.
5. **Test** — try it with real users, observe, and iterate.

Applied to finance: instead of asking "how do we make people submit expenses faster?", ask "why do people avoid the expenses process?" — the answer may be a form with twelve mandatory fields and a three-week wait, and the fix may be a mobile receipt photo rather than a reminder email.

## Turning analysis into action

State the finding, the size of the effect, the cause, the recommendation, the cost and the expected benefit. A number without a decision attached is a hobby.`,
    misconceptions: [
      "Thinking a bigger dashboard is better — relevance beats volume.",
      "Assuming data from the accounting system is automatically clean; duplicates and miscoding are common.",
      "Treating design thinking as decoration rather than a structured route to a workable solution.",
    ],
    examTips: [
      "When asked to evaluate a chart or dataset, name the specific weakness rather than saying 'it is unclear'.",
      "For improvement questions, describe the problem from the user's point of view before proposing the fix.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Distinguish predictive from prescriptive analytics.",
        back: "Predictive forecasts what is likely to happen; prescriptive recommends what should be done.",
        difficulty: "medium",
      },
      {
        front: "Name four tests of data quality.",
        back: "Accuracy, completeness, consistency, timeliness (validity is a fifth).",
        difficulty: "easy",
      },
      {
        front: "List the five stages of design thinking.",
        back: "Empathise, define, ideate, prototype, test.",
        difficulty: "easy",
      },
      {
        front: "Give one way a chart can mislead.",
        back: "A truncated y-axis that exaggerates small changes, or 3D effects that distort the comparison.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 6,
        prompt:
          "A college's finance team produces a 40-page monthly report. Managers admit they do not read it. Using data analytics and design thinking, explain how you would improve the report.",
        answer:
          "Start with empathy: ask managers what decisions they actually make and what figures they cannot find, rather than adding more pages. Define the problem as 'managers cannot see whether their cost centre is on track in the first minute', not 'the report is too short'. Then reduce the report to a one-page summary of the few KPIs that map to those decisions — spend against budget, forecast outturn, overdue debts — with exceptions flagged and the detail available behind it. Prototype it with two managers for one month, observe which sections they open, and iterate. Support this with diagnostic analytics: where a variance is flagged, show the two or three transactions driving it, so the manager can act without asking the accountant.",
        markPoints: [
          "Empathise: ask managers about their decisions",
          "Define the problem from the user's point of view",
          "Reduce to a small number of relevant KPIs",
          "Exception reporting with detail behind it",
          "Prototype and test with real users, then iterate",
          "Diagnostic drill-down on variances",
        ],
        explanation: "The marks come from applying the method to this situation, not from listing the stages.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 12 — Research skills",
    title: "Research skills",
    summary:
      "How to plan, carry out and report research that stands up: questions, sources, sampling, reliability and referencing.",
    minutes: 35,
    objectives: [
      "Write a research question and plan that can actually be answered",
      "Distinguish primary from secondary sources and evaluate their reliability",
      "Explain sampling methods and the effect of sample size and bias",
      "Present findings objectively, separating evidence from interpretation",
      "Reference sources correctly and avoid plagiarism",
    ],
    keyTerms: [
      "Primary research",
      "Secondary research",
      "Quantitative",
      "Qualitative",
      "Sampling",
      "Bias",
      "Reliability",
      "Validity",
      "Triangulation",
      "Plagiarism",
    ],
    notes: `## Starting with a question

A workable research question is specific, measurable and bounded: not "is cash flow a problem?" but "what proportion of invoices in the last quarter were paid more than 30 days late, and what are the two main causes?" A question you cannot answer with the data available is not a research question, it is an ambition.

## Sources

**Primary** — you collect it: interviews, questionnaires, observation, your own analysis of the ledger. Advantage: it answers your exact question. Disadvantage: time, cost, and the risk of your own bias.

**Secondary** — someone else collected it: published accounts, ONS statistics, industry reports, the specification, government guidance. Advantage: fast, often free and large-scale. Disadvantage: it was collected for another purpose, may be out of date and its method may be invisible.

Evaluate any source on: who produced it, why, when, how, and whether it is consistent with another independent source (**triangulation**).

## Sampling

You rarely study every transaction or every customer. A **sample** must be representative. Random sampling gives every item an equal chance. Systematic sampling takes every nth item — fine unless the list has a pattern that matches the interval. Stratified sampling divides the population into groups (for example by customer size) and samples each. Convenience sampling (whatever is easiest to reach) is the most common and the least reliable.

Small samples give unstable results: one unusual invoice can dominate a sample of ten. State your sample size and how you chose it, and do not generalise beyond it.

## Quantitative and qualitative

Numbers show how much and how often; words and observation show why. A questionnaire with a rating scale tells you satisfaction fell; interviews tell you it fell because the approval took three weeks. Good research usually uses both.

Questionnaire design: one idea per question, no leading wording ("how much do you value our excellent service?"), avoid double negatives, and offer an honest "don't know" where appropriate.

## Reporting

Separate three things clearly: what you found (evidence), what you think it means (interpretation), and what you recommend (action). State limitations — small sample, one department, a single quarter — because a reader who spots an unmentioned weakness trusts the rest less.

**Referencing** gives the author, date, title and source for every claim you did not produce yourself, and prevents **plagiarism**, which in an assessment is treated as malpractice. Quoting a figure without its source is a factual claim you cannot defend.

## In the employer-set project

The examiner is looking for a clear question, a justified method, evidence that is actually used, and a conclusion that follows from the evidence. A beautifully formatted report that ignores its own data scores badly.`,
    misconceptions: [
      "Thinking more sources always means better research — irrelevant sources weaken a report.",
      "Presenting an opinion as a finding without evidence.",
      "Generalising from a convenience sample to the whole population.",
    ],
    examTips: [
      "State the method and the sample before the findings.",
      "Use the words reliability (would it give the same result again?) and validity (does it measure what it claims?) correctly.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Distinguish reliability from validity.",
        back: "Reliability: the method would give consistent results if repeated. Validity: it measures what it claims to measure.",
        difficulty: "medium",
      },
      {
        front: "What is triangulation?",
        back: "Checking a finding against two or more independent sources or methods to confirm it.",
        difficulty: "easy",
      },
      {
        front: "Give one advantage and one disadvantage of secondary research.",
        back: "Advantage: fast and often free, often large-scale. Disadvantage: collected for another purpose, possibly out of date, with an invisible method.",
        difficulty: "easy",
      },
      {
        front: "Why does sample size matter?",
        back: "Small samples are unstable — one unusual item can dominate the result — so findings cannot be generalised confidently.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "evaluate",
        difficulty: "medium",
        marks: 5,
        prompt:
          "A student surveys 12 colleagues in one department about a new expenses system and concludes that 'staff across the company find the system easy to use'. Evaluate the conclusion.",
        answer:
          "The conclusion overreaches the evidence. Twelve people in one department is a small convenience sample, so the result may reflect that team's experience, their manager's support or their particular expenses rather than the organisation. A rating scale also does not establish why people answered as they did. The finding can be reported as 'in this department, most of the twelve respondents found the system easy', with the limitation stated; to generalise, the sample would need to be larger, drawn across departments, and ideally supported by interviews and by system data such as the number of rejected claims.",
        markPoints: [
          "Sample too small and drawn from one department",
          "Convenience sampling limits generalisation",
          "Distinguishes finding from conclusion",
          "States the limitation explicitly",
          "Recommends larger, stratified sample and triangulation",
        ],
        explanation: "Name the limitation, then say what would fix it.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 13 — Project and change management",
    title: "Project and change management",
    summary:
      "Planning and delivering a finance project — a system migration, a process change, a year-end — and bringing people with you through the change.",
    minutes: 45,
    objectives: [
      "Define a project and distinguish it from business as usual",
      "Produce the elements of a project plan: scope, tasks, dependencies, milestones, resources",
      "Explain the constraints of time, cost and quality and how they trade off",
      "Identify project risks and the controls that manage them",
      "Explain a model of change and why people resist it",
    ],
    keyTerms: [
      "Scope",
      "Milestone",
      "Critical path",
      "Gantt chart",
      "Stakeholder",
      "Risk register",
      "Change control",
      "Kotter's eight steps",
      "Resistance to change",
      "Lessons learned",
    ],
    notes: `## What makes a project

A project is a temporary piece of work with a defined start, end and outcome. Business as usual is ongoing. A year-end close is a project; running the sales ledger is not.

## Planning

- **Scope** — what is in and, crucially, what is out.
- **Work breakdown** — the tasks, small enough to estimate.
- **Dependencies** — what must finish before what starts. The longest dependent chain is the **critical path**; a delay there delays the whole project.
- **Milestones** — dated checkpoints that show progress to people outside the team.
- **Resources** — who and what, and when they are needed.
- **Budget** — cost of people, software, training and contingency.

A **Gantt chart** shows tasks against time and makes the critical path visible. It is a communication tool as much as a planning one.

## The triple constraint

Time, cost and quality trade off against each other. Adding scope without adding time or money forces a cut in quality or in testing. Good project management makes the trade-off explicit rather than discovering it at the deadline.

## Risk and change control

A **risk register** lists each risk, its likelihood and impact, its owner, the mitigation and the current status. Review it at every project meeting — a register that is written once and filed is decoration.

**Change control**: any request that alters scope is logged, assessed for time and cost, approved or rejected by the sponsor, and only then built. Without it, projects fail by a thousand small favours.

## Delivering

- A named **sponsor** with authority to decide.
- A single project lead accountable for delivery.
- Short, regular progress meetings focused on exceptions, not a reading of the plan.
- Clear communication to the people affected, before they hear about it from someone else.
- A go-live plan with a fallback: parallel running, a rollback route, and support on the day.

## Change and resistance

**Kotter's eight steps**: create urgency, build a guiding coalition, form a vision, communicate it, remove obstacles, create short-term wins, build on the change, embed it in the culture.

People resist change for reasons that are usually rational from where they stand: they were not consulted, they fear losing competence or status, they have seen initiatives fail before, or the workload is already full. The response is not a better slide deck — it is involvement, honest answers, training, visible early wins and time.

## Closing

Review against the original objectives, record **lessons learned** while memories are fresh, hand over documentation and training, and release the team. A project that is never closed leaves the organisation unable to say whether the money was well spent.`,
    misconceptions: [
      "Treating a project plan as a guarantee rather than a forecast that is updated.",
      "Believing resistance is a personality problem rather than a response to how the change was handled.",
      "Skipping change control to 'keep things moving', which is how scope, cost and trust are lost.",
    ],
    examTips: [
      "For a project scenario, name the constraint that is under pressure and the trade-off you would make.",
      "Give a risk with a mitigation and an owner, not a list of worries.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "What is the critical path?",
        back: "The longest chain of dependent tasks; any delay on it delays the whole project.",
        difficulty: "medium",
      },
      {
        front: "State the triple constraint.",
        back: "Time, cost and quality — changing one affects the others.",
        difficulty: "easy",
      },
      {
        front: "What is change control?",
        back: "A formal process for logging, assessing and approving or rejecting any change to the agreed scope.",
        difficulty: "easy",
      },
      {
        front: "Give two common reasons people resist change.",
        back: "Not being consulted, and fear of losing competence or status (also: workload, past failures).",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 7,
        prompt:
          "A business is migrating its ledgers to new software with a fixed go-live in eight weeks. Halfway through, the payroll team asks for extra reporting that was not in the plan. Explain how you would manage the request and what you would do to protect the go-live.",
        answer:
          "Log the request through change control and assess it: what it needs, how long, what it would displace, and the risk to the go-live date. Present the options to the sponsor — add the reporting and move the date, add it after go-live in a phase two, or add it now by removing something of equal size — and let the sponsor decide, because the sponsor owns the trade-off. Protect the go-live with the plan's non-negotiables: complete data migration testing, parallel running for at least one payroll cycle, a rollback route, and trained users. Communicate the decision and the reason to the payroll team so they are not left guessing, and record the change in the register.",
        markPoints: [
          "Change control process applied",
          "Impact assessed on time, cost and quality",
          "Sponsor decides the trade-off",
          "Options: move date, phase two, de-scope",
          "Protects testing and parallel running",
          "Rollback plan",
          "Communicates the decision to those affected",
        ],
        explanation: "Never absorb extra scope silently — the marks are for making the trade-off explicit.",
        ao: "AO4",
      },
    ],
  },
];