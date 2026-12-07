/**
 * Ascend lessons — T Level Accounting (Pearson 610/0007/9), core component.
 * One teaching lesson per core topic, following the same Understand → Example →
 * Practise → Check structure as the Management and Administration course.
 * Written for revision against the Pearson specification; not specification wording.
 */

const lesson = (title, objective, minutes, understand, example, practise, check, recap) => ({
  key: "l1",
  title,
  objective,
  minutes,
  understand,
  example,
  practise,
  check,
  recap,
});

export const accountingCoreLessons = {
  "Core 1 — The business environment": [
    lesson(
      "How businesses are organised and who has a stake in them",
      "Identify the main forms of business organisation, explain the sectors they operate in, and describe how each stakeholder's interest affects what the accounts must show.",
      18,
      `## Forms of organisation

| Form | Owned by | Liability | Accounts filed |
| --- | --- | --- | --- |
| Sole trader | One person | Unlimited | Not public |
| Partnership | Two or more partners | Usually unlimited | Not public |
| Private limited company (Ltd) | Shareholders | Limited | Filed at Companies House |
| Public limited company (plc) | Shareholders, traded shares | Limited | Filed and published |

**Limited liability** means the owners risk only what they invested, not their personal assets. That protection is why companies must publish accounts: strangers have put money in and cannot inspect the books themselves.

## Sectors

- **Primary** — extracting raw materials (farming, mining).
- **Secondary** — manufacturing and construction.
- **Tertiary** — services (retail, accounting, healthcare).
- **Quaternary** — knowledge work (software, research, consultancy).

## Stakeholders and what they need

| Stakeholder | Wants from the accounts |
| --- | --- |
| Owners and shareholders | Profit, return on capital, growth |
| Lenders | Cash flow and the ability to repay |
| Suppliers | Whether they will be paid, and when |
| Employees | Job security and fair pay |
| HMRC | Correct tax, VAT and payroll |
| Customers | That the business will still exist next year |

Every accounting decision serves at least one of these readers, which is why "the figure is correct" is never the whole answer — it also has to be relevant to whoever is reading it.`,
      `## Example: the same shop, three structures

**Scenario.** Two friends want to open a bike shop. They expect £40,000 of profit in year one and need a £25,000 bank loan.

**As a partnership.** Each partner is personally liable for the shop's debts. The bank will want both partners' personal guarantees, and neither can sell their share without the other's agreement. Accounts stay private.

**As a limited company.** The pair become directors and shareholders. The bank lends to the company, and the directors' personal assets are protected unless they give a personal guarantee. The company must file accounts at Companies House, so competitors can read its turnover and margin.

**Judgement point.** Limited liability is not free: the price is public disclosure. A strong answer names both the protection and the reporting obligation, then says which matters more for this business — a small shop with one lender gains little from publishing accounts, while a business seeking outside investment needs the structure that makes investment possible.`,
      `## Activity 1 — Choose and justify

A sole trader running a successful bakery wants to raise £200,000 from an outside investor. Recommend a structure and give two consequences.

**Model answer**

- Incorporate as a private limited company: shares can be issued to the investor, who becomes a part-owner with limited liability.
- Consequence one: accounts must be filed and are publicly available, so turnover, margin and directors are visible to competitors and customers.
- Consequence two: the business becomes a separate legal person, so contracts, debts and tax sit with the company rather than the owner — and corporation tax replaces income tax on profits.
- The reasoning: outside investment requires a mechanism for owning part of the business, which a sole trader structure cannot provide.

## Activity 2 — Identify the stakeholder

A company's gross margin has fallen for three years while revenue has grown. State which two stakeholders are most affected and why. (4 marks)

**Model answer**

- Lenders: falling margin with rising revenue suggests discounting or cost inflation, which squeezes the cash available to service debt.
- Employees: sustained margin decline usually precedes cost-cutting, so job security is at risk.
- Both read the same figures for different purposes, which is why the accounts must be comparable year on year rather than merely arithmetically correct.`,
      [
        {
          prompt: "What does limited liability protect?",
          options: [
            "The company from paying its debts",
            "The owners' personal assets beyond what they invested",
            "The company from filing accounts",
            "Customers from poor service",
          ],
          answer: "The owners' personal assets beyond what they invested",
          feedback:
            "Limited liability caps the owners' loss at their investment. It does not reduce the company's own debts, and it brings a duty to file accounts publicly.",
        },
        {
          prompt: "Which stakeholder is most interested in whether the business can pay its suppliers on time?",
          options: ["Shareholders", "Suppliers", "Customers", "HMRC"],
          answer: "Suppliers",
          feedback:
            "Suppliers read liquidity — current assets against current liabilities — to judge whether they will be paid. Shareholders look mainly at profit and return, HMRC at tax due.",
        },
      ],
      [
        "Sole traders and partnerships are usually unlimited; companies give limited liability but must publish accounts.",
        "Primary, secondary, tertiary and quaternary describe what the business actually does.",
        "Each stakeholder reads the accounts for a different question — relevance matters as much as accuracy.",
      ],
    ),
  ],

  "Core 2 — Careers in accounting": [
    lesson(
      "Routes into accounting and what each role actually does",
      "Describe the main accounting roles, the qualifications that lead to them, and the skills and behaviours employers expect at each stage.",
      16,
      `## The roles

| Role | Typical work |
| --- | --- |
| Accounts assistant | Purchase and sales ledgers, reconciliations, payment runs |
| Bookkeeper | Recording transactions, VAT returns, management information |
| Assistant accountant | Month-end, accruals and prepayments, draft management accounts |
| Management accountant | Budgets, variance analysis, costing, decision support |
| Financial accountant | Statutory accounts, year-end, audit liaison |
| Auditor | Testing controls and balances, forming an opinion |
| Tax adviser | Compliance and planning for individuals and companies |
| Finance business partner | Translating numbers into decisions for a non-finance team |

## Routes in

- **Apprenticeship** — earn while you study; the T Level is itself a route into an accounting apprenticeship.
- **University** — an accounting or finance degree, often with a placement year.
- **AAT** — the technician-level qualification most assistants hold or study for.
- **Chartered bodies** — ICAEW, ACCA, CIMA and ICAS: the professional qualifications that follow, usually funded by an employer.

## Skills that get tested at interview

Accuracy and double-checking, spreadsheets, clear written explanation, confidentiality, and the habit of asking before guessing. Technical knowledge gets you the interview; reliability keeps the job.`,
      `## Example: two routes, same destination

**Scenario.** Two students want to become management accountants.

**Student A** leaves school at 18 and joins a firm as an AAT apprentice, studying one day a week. By 21 they have three years of ledger experience, a Level 4 AAT qualification and an employer funding their CIMA studies.

**Student B** takes a accounting degree with a placement year, then joins a graduate scheme that funds ACCA.

**Judgement point.** Both reach the same professional qualification. A finishes sooner with no debt and more practical experience; B has a broader academic base and a placement network. Neither is "better" — the answer to give is which fits the person's circumstances, and why the employer cares about the same underlying skills either way.`,
      `## Activity 1 — Match the role

A business needs someone to reconcile the bank, chase overdue customers and prepare the quarterly VAT return. Which role and which qualification is most likely?

**Model answer**

- An accounts assistant or bookkeeper — the work is transactional and compliance-focused, not judgemental.
- AAT Level 2 or 3 is the typical qualification, with supervision from a qualified accountant for the VAT return.
- The reasoning: the tasks are defined procedures with clear right answers, which is exactly the level at which a technician qualification sits.

## Activity 2 — Explain the progression

Explain two differences between an assistant accountant and a management accountant. (4 marks)

**Model answer**

- The assistant accountant prepares and reconciles information — accruals, prepayments, draft accounts — against a deadline set by someone else.
- The management accountant interprets it: building budgets, explaining variances and recommending action, which requires judgement about what the numbers mean rather than only that they are correct.
- The progression is from producing reliable data to advising on it, and the professional qualification tracks that shift.`,
      [
        {
          prompt: "Which qualification is the technician-level route most accounts assistants follow?",
          options: ["AAT", "ICAEW", "CIMA", "ACCA"],
          answer: "AAT",
          feedback:
            "AAT covers the practical bookkeeping and accounts preparation that assistant roles need. ICAEW, ACCA and CIMA are the chartered qualifications that follow.",
        },
        {
          prompt: "What most distinguishes a management accountant's work from an assistant accountant's?",
          options: [
            "Management accountants do not use software",
            "Management accountants interpret figures to support decisions",
            "Assistant accountants are always qualified",
            "Assistant accountants set the budget",
          ],
          answer: "Management accountants interpret figures to support decisions",
          feedback:
            "The assistant produces reliable information to a deadline; the management accountant explains it and recommends what to do next.",
        },
      ],
      [
        "Roles run from accounts assistant through management and financial accountant to auditor, tax and business partner.",
        "Apprenticeship, university and AAT are all legitimate entry routes; chartered study usually follows.",
        "Employers test accuracy, explanation and confidentiality as much as technical knowledge.",
      ],
    ),
  ],

  "Core 3 — Regulation in accounting": [
    lesson(
      "Who regulates accounting, and why the rules exist",
      "Name the bodies that regulate financial reporting and tax in the UK, explain what each requires, and describe the consequences of non-compliance.",
      19,
      `## Why accounting is regulated

Accounts are used by people who did not prepare them and cannot check them: lenders, investors, HMRC, employees. Regulation makes those numbers comparable and trustworthy, and it makes the preparer accountable.

## The main bodies

| Body | What it does |
| --- | --- |
| **FRC** | Oversees UK accounting and auditing standards |
| **IASB** | Issues IFRS, used by listed groups |
| **FRS 102** | The UK standard most smaller companies apply |
| **Companies Act 2006** | Sets what accounts must contain, filing deadlines and directors' duties |
| **Companies House** | Receives and publishes filed accounts |
| **HMRC** | Administers tax, VAT and payroll; receives returns |
| **Recognised supervisory bodies** (ICAEW, ACCA, CIMA, ICAS) | Regulate members' conduct and professional standards |

## What compliance looks like in practice

- Accounts prepared under the correct framework and filed on time.
- Records kept accurately and retained (normally six years for tax purposes).
- Returns submitted by the statutory deadline, with penalties for lateness and for errors.
- Directors signing to confirm the accounts give a true and fair view.

## Consequences

Late filing brings automatic penalties that escalate with delay; careless or deliberate misstatement can bring fines, disqualification of directors, and for the professional, loss of the right to practise. Regulation is not paperwork for its own sake — it is what makes an audit opinion worth anything.`,
      `## Example: a filing deadline missed

**Scenario.** A small company with a 31 December year end must file accounts at Companies House nine months after the year end, so by 30 September. The director is ill and the accounts are filed on 20 November.

**Step 1 — Identify the rule.** Private companies file within nine months of the accounting reference date; the deadline was 30 September.

**Step 2 — Identify the consequence.** Filing 51 days late falls in the second penalty band, so the penalty is larger than the first band and doubles again if the accounts were also late the previous year.

**Step 3 — Identify the professional issue.** If an accountant was engaged, the delay is a matter for the engagement: the client must be warned in writing, and the accountant should not backdate anything to hide the lateness.

**Judgement point.** The examinable skill is naming the specific rule and the specific consequence, not saying "there would be a fine". Precision is the mark scheme.`,
      `## Activity 1 — Name the body

For each task, state which body is responsible.

1. Publishing a company's filed accounts so the public can read them.
2. Issuing the accounting standard most UK smaller companies apply.
3. Receiving a company's VAT return.
4. Disciplining a chartered accountant for misconduct.

**Model answer**

1. Companies House.
2. The FRC, which issues FRS 102 (the IASB issues IFRS for listed groups).
3. HMRC.
4. The professional body the accountant belongs to — ICAEW, ACCA, CIMA or ICAS — overseen by the FRC.

## Activity 2 — Explain the purpose

Explain why regulation makes accounts more useful to a lender. (4 marks)

**Model answer**

- It requires a consistent framework, so the lender can compare this business with another and with last year.
- It requires disclosure of the information a lender needs: liabilities, security given, going concern statements and related-party transactions.
- It attaches consequences to misstatement, so the lender can rely on the figures rather than commissioning its own audit of everything.
- The reasoning: comparability plus accountability is what converts a set of numbers into evidence.`,
      [
        {
          prompt: "Which body publishes filed company accounts?",
          options: ["HMRC", "Companies House", "The FRC", "The IASB"],
          answer: "Companies House",
          feedback:
            "Companies House receives and publishes filed accounts. The FRC sets and oversees standards; HMRC administers tax.",
        },
        {
          prompt: "Why must a company's accounts follow a recognised framework?",
          options: [
            "To reduce the tax payable",
            "So readers can compare and rely on them",
            "Because software requires it",
            "To avoid having an audit",
          ],
          answer: "So readers can compare and rely on them",
          feedback:
            "A common framework makes accounts comparable between businesses and years, and gives readers grounds to rely on them. It does not change the tax due.",
        },
      ],
      [
        "Regulation exists so that people who did not prepare the accounts can rely on them.",
        "The FRC, IASB/FRS 102, Companies Act, Companies House, HMRC and the professional bodies each do a distinct job.",
        "Penalties escalate: late filing, misstatement, director disqualification, loss of practice rights.",
      ],
    ),
  ],

  "Core 4 — Professionalism and ethics": [
    lesson(
      "The five ethical principles and how to apply them under pressure",
      "Apply the fundamental ethical principles to realistic dilemmas, identify the threat each creates, and choose an appropriate safeguard.",
      20,
      `## The fundamental principles

| Principle | What it demands |
| --- | --- |
| **Integrity** | Be straightforward and honest in all professional dealings |
| **Objectivity** | Do not let bias, conflict of interest or undue influence override judgement |
| **Professional competence and due care** | Keep your knowledge current and work to the required standard |
| **Confidentiality** | Do not disclose information without authority, and do not use it for personal advantage |
| **Professional behaviour** | Comply with the law and avoid anything that discredits the profession |

## The five threats

- **Self-interest** — a financial or personal benefit, such as a bonus tied to reported profit.
- **Self-review** — checking your own work, so a mistake is less likely to be found.
- **Advocacy** — promoting a client's position so strongly that objectivity is lost.
- **Familiarity** — being too close to a client or colleague to challenge them.
- **Intimidation** — pressure, threats or fear of the consequences of saying no.

## Safeguards

Escalate to a supervisor, declare the interest and step back, have the work independently reviewed, document the decision, consult the professional body's guidance, or decline the engagement. If no safeguard reduces the threat to an acceptable level, the answer is to refuse.

## The test to apply

Ask three questions: who benefits if I do this, what would the file look like if an inspector read it, and would I be content for the client to read my reasoning in full? If any answer is uncomfortable, escalate before acting.`,
      `## Example: the year-end adjustment

**Scenario.** It is the last day of the year. The finance director asks you to leave a £60,000 credit note out of the accounts until next year so the profit target is met, and points out that your bonus depends on the reported figure. The credit note is valid and dated this year.

**Step 1 — Name the principle.** Integrity and objectivity. The adjustment is required; omitting it misstates revenue and profit.

**Step 2 — Name the threat.** Self-interest (your bonus) and intimidation (a director instructing you). Both are significant.

**Step 3 — Name the safeguard.** Record the credit note correctly, then escalate in writing to the finance director and, if refused, to the audit committee or the most senior person independent of the decision. Keep a dated record of the instruction and of your response.

**Step 4 — Know the limit.** If the misstatement proceeds, you do not sign or certify anything you know to be wrong, and you consider reporting the matter under your professional body's guidance.

**Judgement point.** The weak answer says "it is unethical". The strong answer names the principle, the threat, the safeguard and the point at which you stop participating.`,
      `## Activity 1 — Identify the threat

For each situation, name the threat and one safeguard.

1. You prepare and then review the same month-end file.
2. A supplier offers you tickets to a sporting event worth £300.
3. You have audited the same client for nine years and know the finance team socially.
4. A manager says the deadline will be missed and asks you to post an entry you cannot support.

**Model answer**

1. Self-review — have someone independent review the file before it is finalised.
2. Self-interest (and potentially intimidation if refusal is awkward) — decline, or declare and record it; gifts that could influence judgement are refused.
3. Familiarity — rotate the engagement team or have a second partner review the judgements.
4. Intimidation and integrity — do not post the entry; escalate the deadline problem in writing and let a more senior person decide how to handle it.

## Activity 2 — Apply the principles

A colleague asks you to share a client's payroll file so they can "check something" for a friend who works at the client. Explain your response. (4 marks)

**Model answer**

- Confidentiality: client information may not be disclosed without authority, and the request has no business purpose.
- I would decline, explain that I cannot share client data outside the engagement, and offer to raise any legitimate query through the client's own contact.
- If the request persisted, I would escalate to my manager and record the exchange, because a repeated request is a conduct matter, not a favour.
- The reasoning: confidentiality protects the client and the firm, and "checking something for a friend" is exactly the situation the principle exists for.`,
      [
        {
          prompt: "Which threat arises when you review your own work?",
          options: ["Intimidation", "Self-review", "Advocacy", "Familiarity"],
          answer: "Self-review",
          feedback:
            "Reviewing your own work means an error you made is less likely to be caught. The safeguard is independent review.",
        },
        {
          prompt: "What should you do when no safeguard reduces a threat to an acceptable level?",
          options: [
            "Proceed and document the risk",
            "Ask the client to decide",
            "Decline the work",
            "Reduce the fee",
          ],
          answer: "Decline the work",
          feedback:
            "Safeguards must bring the threat to an acceptable level. If none does, the professional answer is to refuse the engagement.",
        },
      ],
      [
        "Five principles: integrity, objectivity, competence and due care, confidentiality, professional behaviour.",
        "Five threats: self-interest, self-review, advocacy, familiarity, intimidation.",
        "Name the principle, the threat and the safeguard — and know when to refuse.",
      ],
    ),
  ],

  "Core 5 — Security and risk": [
    lesson(
      "Fraud, cyber risk and the controls that reduce them",
      "Identify common frauds and data risks in a finance function, describe the controls that prevent them, and explain why segregation of duties matters.",
      18,
      `## Why finance is a target

The finance function holds money and personal data, and it processes transactions on trust. That combination attracts both opportunists and organised fraud.

## Common frauds

| Fraud | How it works | Control that stops it |
| --- | --- | --- |
| Payment diversion | Supplier bank details changed by email | Verify changes by phone with a known number |
| False invoice | Invoice for goods never supplied | Match invoice to order and goods received note |
| Expenses abuse | Inflated or invented claims | Receipts, limits, review by a second person |
| Payroll fraud | Ghost employee or altered bank details | Reconcile payroll to starters and leavers |
| Data theft | Records copied or removed | Access rights, encryption, audit logs |

## Segregation of duties

No single person should be able to raise an invoice, approve it and pay it. Splitting those steps means fraud requires collusion. Where a small team makes full segregation impossible, compensating controls apply: owner review of all payments, bank mandates requiring two signatures, and exception reports.

## Cyber and data protection

- **Phishing** is the main route in; staff are the control that matters most.
- **Ransomware** makes backups the difference between an incident and a closure.
- **UK GDPR** requires personal data to be processed lawfully, kept only as long as needed, and protected by appropriate security. A breach must be reported to the ICO within 72 hours where it is likely to risk people's rights.
- **Access control** — least privilege, prompt removal when people leave.

## Risk assessment in one line

For each risk: how likely, how damaging, what control reduces it, and who owns the control. A control nobody owns is not a control.`,
      `## Example: the supplier bank change

**Scenario.** An email apparently from a regular supplier asks for payment to a new bank account, quoting the correct invoice number and signed with the finance director's name. The amount is £28,000.

**Step 1 — Recognise the pattern.** This is the classic payment-diversion fraud. The correct invoice number is easy to obtain; the email address is the giveaway.

**Step 2 — Apply the control.** Never act on bank details received by email. Call the supplier on a number already held in the approved supplier record — never a number in the email.

**Step 3 — Record and escalate.** Log the attempt, inform the supplier and the finance director, and check whether any earlier payment went astray.

**Step 4 — Consider the wider risk.** If the email used the director's name, the mailbox may be compromised; passwords and access should be reviewed.

**Judgement point.** The control is not "be careful" — it is a specific, documented call-back procedure that any member of the team follows every time, including when the request looks urgent.`,
      `## Activity 1 — Design the control

A small firm has one bookkeeper who raises invoices, approves payments and reconciles the bank. Recommend three controls.

**Model answer**

- The owner reviews and approves every payment run against supporting invoices before it is released.
- Bank payments require two authorisers, so the bookkeeper alone cannot release funds.
- The bank reconciliation is reviewed monthly by someone else, and supplier bank details can only be changed by the owner after a documented call-back.

## Activity 2 — Explain segregation of duties

Explain why splitting the raising, approving and paying of an invoice reduces fraud risk. (4 marks)

**Model answer**

- Each step is performed by a different person, so a false invoice must pass someone who did not create it.
- Fraud then requires collusion, which is harder to arrange, easier to detect and a more serious matter when it occurs.
- It also reduces error: a second pair of eyes catches mistakes as well as dishonesty.
- The reasoning: the control works by removing the single point at which one person can complete a fraudulent transaction alone.`,
      [
        {
          prompt: "What is the correct response to an emailed request to change a supplier's bank details?",
          options: [
            "Pay quickly to avoid delay",
            "Reply to the email to confirm",
            "Call the supplier on a number already held on file",
            "Change the details and note it on the file",
          ],
          answer: "Call the supplier on a number already held on file",
          feedback:
            "The email itself may be the fraud. Verify using an independently held number, never a contact detail supplied in the request.",
        },
        {
          prompt: "Why is segregation of duties an effective control?",
          options: [
            "It makes the work faster",
            "It requires collusion to commit fraud",
            "It removes the need for reconciliation",
            "It transfers risk to the bank",
          ],
          answer: "It requires collusion to commit fraud",
          feedback:
            "Splitting the steps means no single person can complete a fraudulent transaction alone, so fraud requires two or more people acting together.",
        },
      ],
      [
        "Most finance fraud exploits missing verification — supplier changes, false invoices, expense claims, payroll.",
        "Segregation of duties means no one person can raise, approve and pay.",
        "Personal data must be protected, minimised and breaches reported where they risk people's rights.",
      ],
    ),
  ],

  "Core 6 — Equality, diversity and inclusion": [
    lesson(
      "The legal framework and what inclusive practice looks like at work",
      "Name the protected characteristics under the Equality Act, distinguish direct and indirect discrimination, and describe reasonable adjustments an employer must consider.",
      16,
      `## The Equality Act 2010

Nine protected characteristics: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, sexual orientation.

Discrimination can be:

- **Direct** — treating someone less favourably because of a protected characteristic.
- **Indirect** — a rule that applies to everyone but disadvantages a group without justification (for example, a requirement to work full-time that excludes most carers, where part-time work would do).
- **Harassment** — unwanted conduct that violates dignity or creates a hostile environment.
- **Victimisation** — punishing someone for making or supporting a complaint.

## Reasonable adjustments

An employer must make reasonable adjustments for a disabled employee or applicant — adjusted hours, equipment, workspace, or a change to how work is allocated. "Reasonable" weighs the cost and disruption against the benefit; it is not optional because it is inconvenient.

## Inclusion in a finance team

Inclusive practice is concrete: job adverts that state only genuine requirements, consistent interview questions, accessible documents, meetings that do not assume everyone can attend in person, and pay decisions that can be explained. Diversity of thought is also a control benefit — a team that all think alike misses the same errors.`,
      `## Example: the job advert

**Scenario.** A firm advertises an accounts assistant role requiring "five years' experience, full-time, office-based, must be available at short notice".

**Step 1 — Test each requirement.** Does the role genuinely need five years, or the ability to do the work? Could the hours be split? Is attendance in person necessary, or would hybrid work?

**Step 2 — Identify the risk.** "Full-time, office-based" may be indirectly discriminatory against carers and disabled applicants unless objectively justified. "Available at short notice" may exclude parents with childcare arrangements.

**Step 3 — Redraft.** "Experience of purchase and sales ledgers; 30 hours per week with hybrid working; occasional month-end flexibility."

**Judgement point.** The strong answer keeps the business need and removes the unnecessary barrier. It does not remove standards — it states them accurately.`,
      `## Activity 1 — Classify

For each, name the type of discrimination.

1. A candidate is rejected because of their accent.
2. A promotion requires 100% attendance, which excludes a disabled employee whose treatment needs regular appointments.
3. An employee is moved to a less desirable desk after complaining about a manager.

**Model answer**

1. Direct race discrimination — the decision is based on a protected characteristic.
2. Indirect disability discrimination unless the requirement is objectively justified, and the employer should first consider reasonable adjustments.
3. Victimisation — a detriment following a complaint.

## Activity 2 — Recommend adjustments

An experienced accounts assistant returning from illness needs regular breaks and cannot work long days. Recommend adjustments and explain the reasoning. (4 marks)

**Model answer**

- Adjust hours or pattern so breaks are built into the day, and allow flexibility around appointments.
- Review workload so deadlines are achievable within the adjusted hours, and provide equipment or software that reduces strain.
- Discuss the adjustments with the employee, record what was agreed and review it — the person knows their own needs best.
- The reasoning: the duty is to make adjustments that are reasonable, and the cheapest adjustment is usually a change in how work is organised rather than a change in what the job is.`,
      [
        {
          prompt: "Which is indirect discrimination?",
          options: [
            "Refusing to hire someone because of their religion",
            "A requirement that disadvantages a group without justification",
            "Paying a man more for the same job",
            "Dismissing someone for misconduct",
          ],
          answer: "A requirement that disadvantages a group without justification",
          feedback:
            "Indirect discrimination comes from a neutral rule that disadvantages a protected group and cannot be objectively justified.",
        },
        {
          prompt: "What must an employer do for a disabled employee?",
          options: [
            "Nothing unless asked",
            "Make reasonable adjustments",
            "Reduce their pay",
            "Move them to a different employer",
          ],
          answer: "Make reasonable adjustments",
          feedback:
            "The duty to make reasonable adjustments is anticipatory and applies to how the job is done, the environment and any absence or attendance rules.",
        },
      ],
      [
        "Nine protected characteristics; direct, indirect, harassment and victimisation are distinct.",
        "Reasonable adjustments are a legal duty, judged on what is reasonable for that employer.",
        "Inclusive job design removes unnecessary barriers without lowering the standard.",
      ],
    ),
  ],

  "Core 7 — Professional services": [
    lesson(
      "What accounting firms sell, and how a service is delivered well",
      "Describe the services an accounting practice provides, explain the difference between compliance and advisory work, and set out what a good client engagement looks like.",
      17,
      `## The service range

| Service | Nature |
| --- | --- |
| Bookkeeping | Recording transactions accurately and on time |
| VAT and payroll | Compliance with statutory deadlines |
| Statutory accounts | Preparing and filing year-end accounts |
| Tax returns | Compliance, and planning within the law |
| Audit | Independent opinion on the financial statements |
| Management accounts | Monthly information for decisions |
| Advisory | Forecasting, pricing, structuring, systems, funding |

**Compliance** work has a correct answer and a deadline. **Advisory** work has judgement and options, and it is usually charged on value rather than hours.

## What a good engagement looks like

- A clear **scope**: what is included, what is not, and when it will be delivered.
- Agreed **deadlines** and the client's responsibilities, in writing.
- A named contact and a response time.
- **Confidentiality** and secure handling of records.
- **Fee transparency** — the basis of charging, and what triggers an additional charge.
- A **review** at the end: what was found, and what the client should do next.

## Why this matters to an assistant

Most complaints come from expectations, not errors: work assumed to be included, a deadline never agreed, a question answered by nobody. Confirming scope in writing, and flagging early when information is missing, prevents almost all of them.`,
      `## Example: the missing records

**Scenario.** A client's year-end accounts are due in two weeks. Their purchase invoices for the last quarter have not arrived, and they have not responded to two emails.

**Step 1 — Protect the deadline.** Confirm in writing which records are outstanding, the date they are needed and what happens if they do not arrive.

**Step 2 — Offer the route.** Explain the options: wait and file late with the penalty, or prepare accounts on the information available with a clear note of the limitation.

**Step 3 — Record the decision.** Whoever decides, the decision and the client's instruction are documented, so responsibility sits where it belongs.

**Judgement point.** The professional answer does not guess the missing figures and does not silently miss the deadline. It puts the choice to the client in writing, with the consequences stated.`,
      `## Activity 1 — Compliance or advisory?

Classify each and say how it would normally be charged.

1. Preparing and filing the annual VAT return.
2. Advising whether to buy or lease a delivery van.
3. Completing the payroll for 12 staff.
4. Modelling the effect of a 10% price rise on profit.

**Model answer**

1. Compliance — fixed fee or time-based, deadline driven.
2. Advisory — value-based; the answer depends on the client's circumstances and tax position.
3. Compliance — often a fixed monthly fee per employee.
4. Advisory — judgement and modelling, charged for the insight rather than the hours.

## Activity 2 — Write the scope

List four things you would put in writing before starting monthly management accounts for a new client. (4 marks)

**Model answer**

- What the pack contains — profit and loss, balance sheet, cash, variance commentary — and what it excludes.
- The deadline each month, and the date by which the client must supply records.
- The fee and its basis, plus what counts as extra work.
- The named contact, the response time, and how confidential information will be shared securely.`,
      [
        {
          prompt: "Which is advisory rather than compliance work?",
          options: [
            "Filing a VAT return",
            "Preparing statutory accounts",
            "Advising on whether to incorporate",
            "Running the payroll",
          ],
          answer: "Advising on whether to incorporate",
          feedback:
            "Advisory work involves judgement and options. The others have a statutory requirement, a deadline and a correct output.",
        },
        {
          prompt: "What prevents most client complaints?",
          options: [
            "Charging less",
            "Agreeing scope and deadlines in writing",
            "Working faster",
            "Avoiding email",
          ],
          answer: "Agreeing scope and deadlines in writing",
          feedback:
            "Most complaints come from expectations that were never agreed. A written scope, deadline and fee basis removes the ambiguity.",
        },
      ],
      [
        "Services split into compliance (correct answer, fixed deadline) and advisory (judgement, options, value).",
        "Every engagement needs scope, deadlines, responsibilities, fees and confidentiality in writing.",
        "Flag missing information early and put the decision to the client in writing.",
      ],
    ),
  ],

  "Core 8 — Fundamentals of law": [
    lesson(
      "Contract, consumer and employment law that a finance team meets",
      "Explain what makes a contract enforceable, describe the duties a business owes consumers, and identify the employment law points that affect payroll and records.",
      18,
      `## A valid contract

Four elements: **offer**, **acceptance**, **consideration** (something of value each way) and **intention to create legal relations**. A contract can be written, spoken or implied by conduct.

Terms that matter in business:

- **Express terms** — what the parties agreed.
- **Implied terms** — supplied by statute or custom, such as goods being of satisfactory quality.
- **Exclusion clauses** — only effective if reasonable and properly incorporated; they cannot exclude liability for death or personal injury caused by negligence, or for fraud.

A breach gives the injured party a remedy: damages to put them in the position they would have been in, or, for a serious breach, the right to end the contract.

## Consumer law

The Consumer Rights Act 2015 requires goods to be of satisfactory quality, fit for purpose and as described; services to be performed with reasonable care and skill, within a reasonable time and at a reasonable price. Consumers have short-term rights to reject faulty goods and longer rights to repair or replacement.

## Employment law points a finance team handles

| Issue | Requirement |
| --- | --- |
| Written statement of particulars | Within two months of starting |
| Minimum wage | Paid at the correct rate for age and status |
| Working time | 48-hour average limit unless opted out; rest breaks |
| Payroll deductions | Only where lawful or agreed |
| Record keeping | Accurate pay, tax and hours records retained |

## Why finance needs this

Payroll is where employment law and accounting meet: the wrong deduction, a missing written statement or an incorrect hourly rate is both a legal and a financial exposure, and the records must withstand inspection.`,
      `## Example: the exclusion clause

**Scenario.** A business sells a machine with a contract term stating "the seller accepts no liability for any loss arising from use of this machine". The machine injures an employee because of a defect.

**Step 1 — Test incorporation.** Was the clause part of the contract before it was made? A term added on a delivery note after agreement is unlikely to be incorporated.

**Step 2 — Test validity.** Liability for death or personal injury caused by negligence cannot be excluded. A clause attempting to do so is void.

**Step 3 — Test reasonableness.** For other losses, an exclusion must be reasonable; a blanket exclusion of all liability by a business dealing with a consumer is unlikely to be.

**Judgement point.** The answer is structured: incorporation, then validity, then reasonableness. Saying "exclusion clauses are not allowed" is wrong — many are, if they pass all three tests.`,
      `## Activity 1 — Identify the elements

A customer asks for a quote, the business sends one, the customer emails "agreed", and the business delivers the goods. Identify the four elements of the contract.

**Model answer**

- Offer: the quotation, provided it is detailed enough to accept as it stands.
- Acceptance: the customer's email agreeing to it.
- Consideration: the price paid and the goods supplied.
- Intention to create legal relations: both parties are acting in the course of business, so the intention is presumed.

## Activity 2 — Payroll and the law

An employee is paid £6.50 an hour and has £40 deducted each month for a uniform they never agreed to. Identify two legal issues. (4 marks)

**Model answer**

- The rate is likely below the national minimum wage for their age band, which is unlawful and cannot be agreed away.
- The deduction is unauthorised: deductions must be required by law or agreed in writing before they are made.
- Both create financial exposure — arrears, penalties and a requirement to repay — which is why payroll records must be accurate and retained.`,
      [
        {
          prompt: "Which is not required for a valid contract?",
          options: ["Offer", "Acceptance", "Consideration", "A written document"],
          answer: "A written document",
          feedback:
            "A contract can be oral or implied by conduct. Offer, acceptance, consideration and intention are what make it enforceable.",
        },
        {
          prompt: "When can liability for death caused by negligence be excluded?",
          options: [
            "When both parties agree",
            "When the contract is in writing",
            "Never",
            "When the customer is a business",
          ],
          answer: "Never",
          feedback:
            "Such an exclusion is void. Other exclusions may be valid if properly incorporated and reasonable.",
        },
      ],
      [
        "A contract needs offer, acceptance, consideration and intention; it need not be written.",
        "Consumers have statutory rights over quality, fitness and description that cannot be contracted away.",
        "Payroll must meet minimum wage, working time, written statement and authorised-deduction rules.",
      ],
    ),
  ],

  "Core 10 — Technology in accounting": [
    lesson(
      "What accounting systems do, and the controls automation still needs",
      "Describe the components of an accounting system, explain the benefits and risks of automation and cloud software, and identify the controls that must remain human.",
      18,
      `## The system

A modern accounting system has: a **ledger** at its centre, **modules** feeding it (sales, purchases, payroll, inventory, bank), a **reporting** layer, and **integrations** to banks and other software.

**Cloud accounting** moves the software and data to a provider's servers. Benefits: access anywhere, automatic updates, bank feeds, easy collaboration. Risks: internet dependency, data residency and protection, provider lock-in, and access control becoming the main defence.

## What automation does well

- Repeating entries from a bank feed and matching them to invoices.
- Calculating VAT, payroll deductions and depreciation.
- Flagging duplicate invoices, unusual payments and out-of-policy expenses.
- Producing reports on demand.

## What automation does not do

It does not know whether a payment was genuine, whether the description matches reality, or whether a supplier is legitimate. **Every automated process still needs a human control**: review of exceptions, approval of payments, reconciliation of the feed to the bank, and periodic checks that the rules still match the business.

## Data quality

Automation amplifies whatever is fed in. Duplicate supplier records, wrong nominal codes and unreconciled bank feeds produce confident, wrong reports. Master data discipline — one supplier, one record, one code — is the foundation.`,
      `## Example: the duplicate invoice

**Scenario.** A business moves to cloud software with automated invoice capture. Three months later the purchase ledger is £14,000 higher than the supplier statements.

**Step 1 — Diagnose.** Automated capture read the same invoice twice from a PDF and a scanned copy, creating two liabilities. The system flagged duplicates but the flag was never reviewed.

**Step 2 — Fix.** Reverse the duplicate entries, reconcile the ledger to supplier statements, and clear the exception queue.

**Step 3 — Control.** Make exception review a daily task with an owner, and set the duplicate rule to block rather than warn.

**Judgement point.** The software behaved exactly as configured. The failure was the missing human control, which is why "we have software for that" is not an answer to a controls question.`,
      `## Activity 1 — Benefits and risks

Give two benefits and two risks of moving the ledger to cloud software.

**Model answer**

- Benefits: bank feeds reduce manual entry and reconciliation time; access from anywhere supports remote working and collaboration with the accountant.
- Risks: an internet or provider outage stops work, and data protection depends on the provider's security and location; access control becomes critical because a single compromised login exposes everything.
- Mitigation: two-factor authentication, role-based permissions, and a documented backup and export routine.

## Activity 2 — Design the control

A business wants to pay suppliers automatically from matched invoices. State two controls that must remain. (4 marks)

**Model answer**

- Human approval of the payment run, with a limit above which a second approver is required.
- Review of exceptions — unmatched invoices, new bank details, amounts outside tolerance — before the run is released.
- A monthly reconciliation of the ledger to bank statements and supplier statements by someone independent of the payment process.
- The reasoning: automation reduces effort but not accountability; the control has to sit with a person who can be asked why.`,
      [
        {
          prompt: "What is the main control risk of cloud accounting?",
          options: [
            "The software cannot calculate VAT",
            "Access control, because a single login can reach all data",
            "Reports cannot be exported",
            "Bank feeds are always wrong",
          ],
          answer: "Access control, because a single login can reach all data",
          feedback:
            "In the cloud, identity is the perimeter. Two-factor authentication and role-based permissions are the controls that matter most.",
        },
        {
          prompt: "Why does automation still need human review?",
          options: [
            "Software is always slow",
            "It cannot judge whether a transaction is genuine or correctly coded",
            "Auditors require paper records",
            "Automation cannot handle VAT",
          ],
          answer: "It cannot judge whether a transaction is genuine or correctly coded",
          feedback:
            "Automation processes what it is given. Judgement about legitimacy, coding and exception handling stays with a person.",
        },
      ],
      [
        "A system is a ledger plus modules, reporting and integrations; cloud moves it to a provider.",
        "Automation speeds up repetitive work but needs human controls: approval, exception review, reconciliation.",
        "Data quality determines output quality — master data discipline comes first.",
      ],
    ),
  ],

  "Core 11 — Data-driven innovation and design thinking": [
    lesson(
      "Turning financial data into a decision someone can act on",
      "Assess data quality, choose an appropriate presentation for an audience, and apply a simple design process to a finance problem.",
      18,
      `## From data to decision

Raw data becomes information when it is accurate, complete, timely and relevant to a question someone is actually asking. A report nobody acts on has failed, however correct it is.

## Data quality checks

| Check | Question |
| --- | --- |
| Accuracy | Does the figure agree to the ledger or source? |
| Completeness | Is anything missing — a month, a cost centre, a customer? |
| Consistency | Same definition everywhere, or does "revenue" change meaning? |
| Timeliness | Is it current enough to act on? |
| Granularity | Can it be cut the way the decision needs? |

## Design thinking, briefly

1. **Empathise** — find out what the decision maker actually needs to decide.
2. **Define** — state the problem in one sentence with numbers in it.
3. **Ideate** — list the possible measures, reports or changes.
4. **Prototype** — a rough version, quickly.
5. **Test** — does the reader act differently? If not, iterate.

## Presenting to a non-finance audience

Lead with the answer, not the method. One headline number, three supporting figures, one recommendation. Put the workings in an appendix. Use a chart when the question is about trend or comparison, and a table when exact figures matter.`,
      `## Example: the report nobody read

**Scenario.** A finance team issues a 14-page monthly pack. The operations director reads the first page and asks the same question every month: "are we over budget, and where?"

**Step 1 — Empathise.** The decision is where to cut cost this month, so the answer needs to be a ranked list, not a full ledger.

**Step 2 — Define.** "Which three cost centres are furthest over budget this month, by how much, and why?"

**Step 3 — Prototype.** One page: headline variance, the three largest adverse variances with a one-line cause each, and a recommended action with an owner.

**Step 4 — Test.** The director now starts the meeting with the page. The detail remains available but is no longer the report.

**Judgement point.** Nothing was made more accurate; the information was made usable. That is the innovation.`,
      `## Activity 1 — Assess the data

A dashboard shows revenue up 12% but only 9 of 12 months of data have loaded. What do you do?

**Model answer**

- Do not publish the figure: comparing nine months with twelve overstates the position and destroys trust in the dashboard.
- Check the load, backfill the missing months, and add a completeness check that blocks the report until all periods are present.
- State the period covered on the face of the report, so a reader cannot mistake a part-year figure for a full year.

## Activity 2 — Design the output

A college wants to know whether its course fees cover their costs. Describe the report you would produce. (4 marks)

**Model answer**

- Headline: each course's contribution — fee income less direct costs — ranked from best to worst.
- Supporting: direct costs per course (staff, materials, rooms), student numbers, and the margin per student.
- Recommendation: which courses to grow, which to review, and the evidence behind each.
- Presentation: one page for the decision, workings in an appendix; the reader is a principal, not an accountant.`,
      [
        {
          prompt: "What makes data useful rather than merely correct?",
          options: [
            "Being stored in a database",
            "Being accurate, complete, timely and relevant to a decision",
            "Having many decimal places",
            "Being produced monthly",
          ],
          answer: "Being accurate, complete, timely and relevant to a decision",
          feedback:
            "Accuracy alone is not enough. Data is useful when it is complete, current and answers a question someone is actually asking.",
        },
        {
          prompt: "What is the first step of design thinking?",
          options: ["Prototype", "Ideate", "Empathise with the decision maker", "Test"],
          answer: "Empathise with the decision maker",
          feedback:
            "Understanding the decision that has to be made determines everything about the report that follows.",
        },
      ],
      [
        "Check accuracy, completeness, consistency, timeliness and granularity before publishing.",
        "Design thinking starts with the decision maker, not the data.",
        "Lead with the answer; put the workings in an appendix.",
      ],
    ),
  ],

  "Core 12 — Research skills": [
    lesson(
      "Finding reliable sources and using them honestly",
      "Distinguish primary from secondary sources, judge reliability, avoid plagiarism, and reference sources so a reader can check them.",
      16,
      `## Types of source

- **Primary** — you collected it: a survey, an interview, your own analysis of a ledger.
- **Secondary** — someone else collected it: legislation, HMRC guidance, the specification, an industry report, a news article.

For accounting work the hierarchy is clear: **legislation and the regulator first, then the awarding organisation and professional body, then reputable press, then everything else.** A blog post summarising HMRC guidance is not a substitute for the guidance.

## Judging reliability

| Question | Why it matters |
| --- | --- |
| Who published it? | Authority and accountability |
| When? | Tax rates, thresholds and standards change |
| Is it evidenced? | Claims without sources are assertions |
| Is it balanced? | A supplier's own comparison is marketing |
| Can you verify it elsewhere? | Corroboration is the test |

## Using sources honestly

- Quote exactly, or paraphrase and cite — never present someone's wording as your own.
- Keep the distinction between what a source says and what you conclude.
- Record the source as you use it; reconstructing references later produces errors.
- Date your research. "Current" is a claim that needs a date attached.

## Referencing, minimally

Author or body, title, date, and where it was published (URL and the date you accessed it). Enough for a reader to find the same page and check you represented it fairly.`,
      `## Example: two sources, one question

**Scenario.** You need the current VAT registration threshold for a report.

**Source A** — a blog post from 2023 saying £85,000.
**Source B** — GOV.UK's page on VAT registration, accessed today.

**Step 1 — Authority.** GOV.UK is HMRC's own publication; the blog is a third party summarising it, possibly correctly and possibly not.

**Step 2 — Currency.** The threshold changes with the Budget, so a 2023 figure may be out of date even if it was right when written.

**Step 3 — Use.** Cite GOV.UK with the access date, state the figure as at that date, and note that thresholds change.

**Judgement point.** The failure to avoid is quoting a number without a date or source, because in tax and accounting a correct figure from the wrong year is simply wrong.`,
      `## Activity 1 — Rank the sources

Rank these for a report on statutory audit requirements, and justify the top and bottom choice: an ICAEW technical release; a firm's marketing page; the Companies Act 2006; a student forum post.

**Model answer**

- Order: Companies Act 2006, ICAEW technical release, the firm's marketing page, the student forum post.
- Top: the Act is the law itself — authoritative and checkable.
- Bottom: a forum post has no named authority, no editorial process and cannot be verified; it may still point you to a real source, which is the only legitimate use for it.

## Activity 2 — Reference properly

Write a reference for GOV.UK guidance on VAT registration, accessed today, and state one thing you must not do with it. (4 marks)

**Model answer**

- HM Revenue & Customs, "VAT registration", GOV.UK, accessed [today's date], with the URL.
- Do not copy its wording into your report without quotation marks and a citation, and do not present its content as your own analysis.
- State clearly what the guidance says and separately what you conclude from it, so the reader can tell the two apart.
- The reasoning: a reference exists so a reader can check you represented the source fairly.`,
      [
        {
          prompt: "Which source is most authoritative for a tax threshold?",
          options: ["A news article", "HMRC guidance on GOV.UK", "A textbook from five years ago", "A supplier's blog"],
          answer: "HMRC guidance on GOV.UK",
          feedback:
            "The tax authority's own current guidance is the primary reference. Textbooks and articles date quickly and summarise.",
        },
        {
          prompt: "Why must a source carry an access date?",
          options: [
            "To make the reference longer",
            "Because web content changes, so the reader needs to know which version you used",
            "Because it is required by law",
            "To prove you read it",
          ],
          answer: "Because web content changes, so the reader needs to know which version you used",
          feedback:
            "A figure is only meaningful as at a date. Recording when you accessed a page lets a reader judge whether it has since changed.",
        },
      ],
      [
        "Legislation and the regulator outrank summaries, press and forums.",
        "Judge reliability on authority, currency, evidence, balance and corroboration.",
        "Quote or paraphrase with a citation, and separate the source's words from your conclusion.",
      ],
    ),
  ],

  "Core 13 — Project and change management": [
    lesson(
      "Running a finance project: scope, plan, risks and the human side of change",
      "Describe the stages of a project, explain how scope, time and cost constrain each other, and set out how to bring people through a change.",
      19,
      `## The project lifecycle

1. **Define** — the outcome, the sponsor, the constraints, what is out of scope.
2. **Plan** — tasks, owners, dates, dependencies, budget.
3. **Deliver** — do the work, track progress, manage issues.
4. **Close** — confirm the outcome, hand over, review what to do differently.

## The triple constraint

**Scope, time and cost** are linked. Fix any two and the third moves: add scope and you need more time or money. When a sponsor asks for more without more of either, the professional answer is to show the trade-off, not to absorb it silently.

## A workable plan

Break the work into tasks of a few days each, each with one owner and a clear definition of done. Identify dependencies (the bank feed cannot be tested before the accounts are mapped). Estimate, then add contingency for the risks you have listed — not a blanket percentage.

## Risks and issues

A **risk** might happen; an **issue** already has. Log both with an owner and a next action. The most common finance project risks are unavailable client data, unclear requirements and key-person dependency.

## Change management

People resist change that is done to them. What works: explain the reason before the mechanics, involve the people who do the work in designing it, pilot before rolling out, train properly, and name the benefit they will feel. Expect a dip in performance while people learn, and say so in advance — otherwise the dip is read as failure.`,
      `## Example: moving to a new ledger

**Scenario.** A firm will move 40 clients to new accounting software in eight weeks, with one person leading it and no extra budget.

**Step 1 — Test the constraint.** Eight weeks, one person, no budget. Scope must flex: migrate in three waves by complexity rather than all at once.

**Step 2 — Plan the dependencies.** Map each client's chart of accounts, test the bank feed, reconcile the first month in both systems, then switch. Historical data migrates once, tested.

**Step 3 — Manage risk.** The biggest risk is a client's records not being ready. Mitigation: a readiness checklist agreed with each client two weeks before their wave.

**Step 4 — Manage the change.** Train the team on the new system before the first wave, not during it; explain that month-end will take longer for two cycles and that this was planned.

**Judgement point.** The strong answer changes the plan to fit the constraint rather than pretending the constraint is not there, and it names the people risk as prominently as the technical one.`,
      `## Activity 1 — Handle the scope change

Halfway through, the sponsor asks for a new reporting pack "as well, by the same date". What do you do?

**Model answer**

- Set out the trade-off explicitly: adding the pack needs either more time, more resource, or something removed from scope.
- Offer options with consequences — a later date, a reduced first version, or a phased delivery — and ask the sponsor to choose.
- Record the decision in writing so the change is authorised, not absorbed.
- The reasoning: silently absorbing extra work is how projects fail late, and it removes the sponsor's chance to prioritise.

## Activity 2 — Plan the change

The team is worried the new system will make their work slower. Recommend three actions. (4 marks)

**Model answer**

- Explain the reason for the change and what it fixes, before any training on the mechanics.
- Involve two or three team members in testing and in writing the new month-end procedure, so the process reflects how the work is actually done.
- Train before go-live, run a pilot on the simplest client, and say openly that the first two month-ends will be slower while people learn.
- The reasoning: resistance is usually about competence and control, so involvement and preparation address it more effectively than reassurance.`,
      [
        {
          prompt: "What are the three constraints of a project?",
          options: [
            "Scope, time and cost",
            "People, software and data",
            "Risk, quality and audit",
            "Budget, tax and profit",
          ],
          answer: "Scope, time and cost",
          feedback:
            "Scope, time and cost are interlinked: fixing two forces the third to change. Quality follows from how well they are balanced.",
        },
        {
          prompt: "What most reduces resistance to a change?",
          options: [
            "Announcing it late to avoid worry",
            "Involving the people who do the work in designing it",
            "Increasing the deadline pressure",
            "Replacing the team",
          ],
          answer: "Involving the people who do the work in designing it",
          feedback:
            "Involvement gives people control and makes the new process fit reality. Change done to people is resisted; change designed with them is adopted.",
        },
      ],
      [
        "Define, plan, deliver, close — with an owner and a definition of done for every task.",
        "Scope, time and cost trade off; show the trade-off rather than absorbing it.",
        "Change succeeds through reason, involvement, piloting and honest expectation-setting.",
      ],
    ),
  ],
};