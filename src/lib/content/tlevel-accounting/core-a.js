/**
 * T Level Accounting (Pearson 610/0007/9) — core component, part 1.
 *
 * Core content areas taken from the Pearson specification (Version 1.2,
 * April 2026, first teaching September 2026) and the Pearson qualification
 * description. Content is platform-written for revision; it is not
 * specification wording and not official assessment material.
 */
export const accountingCoreA = [
  {
    component: "Core component — examined content",
    ref: "Core 1 — The business environment",
    title: "The business environment",
    summary:
      "The legal forms a business can take, what each means for liability and reporting, the sectors organisations operate in, and the external factors that change the numbers an accountant produces.",
    minutes: 45,
    objectives: [
      "Compare sole trader, partnership, limited company and not-for-profit forms, including liability",
      "Explain the purpose and objectives of organisations in the private, public and voluntary sectors",
      "Identify internal and external stakeholders and what each needs from financial information",
      "Explain how interest rates, inflation, exchange rates and competition affect an organisation's finances",
      "Explain why the legal form of a business changes its accounting and reporting obligations",
    ],
    keyTerms: [
      "Sole trader",
      "Partnership",
      "Limited liability partnership",
      "Private limited company (Ltd)",
      "Public limited company (plc)",
      "Unlimited liability",
      "Limited liability",
      "Stakeholder",
      "Third sector",
      "Working capital",
    ],
    notes: `## Why the accountant needs to know the business

The same transaction is recorded differently depending on who owns the business and why it exists. A sole trader's drawings are not a salary; a company pays corporation tax and files accounts publicly; a charity reports to a regulator. Before you record anything, establish the form, the sector and the objective.

## Legal forms

**Sole trader** — one owner, no separate legal personality. The owner is personally liable for the debts (**unlimited liability**) and is taxed through self assessment. Accounts are simple and private, but raising finance is harder.

**Partnership** — two or more owners sharing capital, profit and risk under a partnership agreement (or, without one, the Partnership Act 1890). General partners have unlimited liability.

**Limited liability partnership (LLP)** — a separate legal person; members' liability is limited to their capital. Common in professional practice.

**Private limited company (Ltd)** — a separate legal person owned by shareholders. Shareholders have **limited liability**: they lose only what they invested. It pays corporation tax, must keep statutory accounting records and files accounts at Companies House.

**Public limited company (plc)** — a Ltd that may offer shares to the public; subject to heavier disclosure and governance requirements.

**Not-for-profit and charity** — exists to pursue a purpose, not to distribute profit. Any surplus is retained for the purpose. Charities report to the Charity Commission and must show restricted and unrestricted funds separately.

## Sectors and objectives

- **Private**: profit, growth, market share, cash.
- **Public**: service delivery within a budget, value for money (economy, efficiency, effectiveness).
- **Third / voluntary**: mission and beneficiary outcomes, often with tight, ring-fenced funding.

Objectives drive which numbers matter. A charity that reports a "profit" has not understood its own reporting: the question is whether restricted funds were spent as the funder required.

## Stakeholders and their information needs

- **Owners and shareholders** — profit, return and the value of the investment.
- **Managers** — cost, margin and variance against budget.
- **Employees** — job security and the ability to pay wages and pensions.
- **Lenders** — the ability to repay interest and capital (liquidity and gearing).
- **Suppliers** — whether they will be paid on time.
- **HMRC** — correct tax, on time.
- **Customers** — whether the business will still exist to honour warranties.

The same figures answer different questions. Presenting management accounts to a lender and to a shop-floor supervisor requires different levels of detail and different language.

## External factors that move the numbers

- **Interest rates**: raise the cost of borrowing and of overdrafts, and change the discount rate used in appraisal.
- **Inflation**: raises costs, can squeeze margins, and distorts comparisons between years unless you are careful.
- **Exchange rates**: change the sterling cost of imports and the sterling value of exports and overseas receivables.
- **Competition and technology**: shorten product life cycles and push up the investment needed to stay current.
- **Regulation and tax**: change what must be recorded, reported and paid.

An accountant who ignores these produces figures that are arithmetically right and commercially useless.

## Financing the business

Short-term finance (overdraft, trade credit, invoice finance) funds **working capital**. Long-term finance (share capital, retained profit, long-term loans, leases) funds assets. Matching the life of the finance to the life of the asset is the basic rule: do not fund a building with an overdraft.`,
    misconceptions: [
      "Saying a shareholder of a Ltd is liable for the company's debts — liability is limited to their investment unless they gave a personal guarantee.",
      "Treating drawings by a sole trader as a business expense; they are a reduction of capital.",
      "Assuming 'not-for-profit' means 'no surplus is allowed' — a surplus is necessary and is retained for the purpose.",
      "Ignoring restricted funds in a charity and reporting one combined total.",
    ],
    examTips: [
      "When asked to compare forms of ownership, structure the answer around liability, finance, control, taxation and disclosure — that is where the marks sit.",
      "For stakeholder questions, name the stakeholder, state the decision they face and the figure that helps them.",
      "Link every external factor to a specific effect on cost, revenue or cash rather than describing the factor.",
    ],
    assessmentObjectives: ["AO1", "AO2", "AO3"],
    cards: [
      {
        front: "What does limited liability mean for a shareholder?",
        back: "They can lose only the amount they invested in the shares, not their personal assets, unless they gave a personal guarantee.",
        difficulty: "easy",
      },
      {
        front: "Which document sets out how partners share profit if no agreement exists?",
        back: "The Partnership Act 1890 — without a written partnership agreement, profits and losses are shared equally.",
        difficulty: "medium",
      },
      {
        front: "Why must a charity show restricted and unrestricted funds separately?",
        back: "Restricted funds may only be spent on the purpose the funder specified, so combining them overstates what the charity is free to spend.",
        difficulty: "medium",
      },
      {
        front: "State the basic rule for matching finance to assets.",
        back: "Match the life of the finance to the life of the asset: short-term finance for working capital, long-term finance for long-term assets.",
        difficulty: "medium",
      },
      {
        front: "Give two external factors that change an organisation's costs and say how.",
        back: "Inflation raises input costs and squeezes margin; a rise in interest rates increases the cost of overdrafts and loans, reducing profit and cash.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "mcq",
        difficulty: "easy",
        marks: 1,
        prompt: "A business has two owners who each invested £20,000. It is now unable to pay a £60,000 debt. Which statement is correct if the business is a private limited company?",
        options: [
          "Each owner must pay £30,000 of the debt",
          "The owners lose their £40,000 in total but are not personally liable for the rest",
          "The owners have unlimited liability and must pay the whole debt",
          "The debt is written off because the company has no money",
        ],
        answer: "The owners lose their £40,000 in total but are not personally liable for the rest",
        explanation:
          "A Ltd is a separate legal person. Shareholders' liability is limited to their investment; the company's creditors cannot normally pursue their personal assets.",
        ao: "AO1",
      },
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A bakery trading as a sole trader wants to borrow £150,000 to open a second shop. Explain two ways in which becoming a private limited company could help, and one disadvantage.",
        answer:
          "First, incorporation gives limited liability, which makes the owner more willing to take the risk and can make lenders and landlords more comfortable because the business has its own legal identity and must file public accounts. Second, a company can issue shares to raise capital and can retain profit more formally, widening the sources of finance beyond the owner's own money. The disadvantage is the extra administrative and disclosure burden: statutory records, annual accounts filed at Companies House and public visibility of the figures, which a sole trader does not have.",
        markPoints: [
          "Limited liability protecting personal assets",
          "Access to share capital or wider sources of finance",
          "Greater credibility with lenders",
          "Disadvantage: statutory records and public filing at Companies House",
        ],
        explanation:
          "Notice the structure: two advantages with the mechanism explained, then one clear disadvantage. 'It is better' earns nothing without the reason.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 2 — Careers in accounting",
    title: "Careers, roles and professional bodies",
    summary:
      "The jobs inside a finance function, what each actually does, the professional bodies and qualifications that structure progression, and the behaviours employers expect.",
    minutes: 30,
    objectives: [
      "Describe the main roles in a finance function and their responsibilities",
      "Distinguish working in practice from working in industry or the public sector",
      "Identify the main professional bodies and the routes they offer",
      "Explain continuing professional development and why it is required",
      "Describe the transferable skills and behaviours expected in an accounting role",
    ],
    keyTerms: [
      "Purchase ledger",
      "Sales ledger",
      "Credit control",
      "Payroll administrator",
      "Assistant accountant",
      "Management accountant",
      "Financial accountant",
      "Auditor",
      "AAT",
      "ACCA",
      "ICAEW",
      "CIMA",
      "CIPP",
      "CPD",
    ],
    notes: `## The finance function

**Transactional roles** keep the records moving:
- **Purchase ledger clerk** — records supplier invoices, checks them against orders and delivery notes, prepares payment runs.
- **Sales ledger clerk** — raises invoices, allocates receipts, chases unpaid debts.
- **Credit controller** — manages the aged debtor list, agrees payment plans, decides when to stop supply.
- **Payroll administrator** — calculates pay, deductions and statutory payments, and reports to HMRC through RTI.
- **Cashier / treasury assistant** — bank reconciliations, petty cash, short-term cash monitoring.

**Reporting roles** turn records into information:
- **Assistant accountant** — month-end journals, accruals and prepayments, reconciliations, draft management accounts.
- **Management accountant** — budgets, forecasts, variance analysis, costing, decision support for managers.
- **Financial accountant** — statutory accounts, consolidation, tax workings, audit liaison, policy compliance.
- **Financial controller** — owns the finance function, controls and reporting timetable.

**Assurance and specialist roles**:
- **Auditor** — obtains evidence on whether the accounts give a true and fair view.
- **Tax adviser** — compliance and planning within the law.
- **Payroll specialist / bureau** — high-volume or complex payroll for clients.
- **Forensic accountant** — investigates fraud and disputes.

## Practice, industry and public sector

**Practice** (an accountancy firm) means many clients, varied work, deadline peaks, chargeable hours and a strong training culture. **Industry** (a finance department inside a business) means one organisation, deeper systems knowledge and closer operational involvement. **Public sector** adds budget accountability, procurement rules and audit by bodies such as the National Audit Office.

## Professional bodies and routes

- **AAT** — Level 2 to 4 technician qualifications; the usual entry route into practice.
- **ACCA** and **ICAEW** — chartered accountancy bodies; ACA/ACCA qualifications after A Level or a degree, usually with a training agreement.
- **CIMA** — management accounting and business partnering.
- **CIPFA** — public finance.
- **CIPP** — payroll.
- **ATT / CIOT** — taxation.

Apprenticeships (Assistant Accountant Level 3, Professional Accountant Level 4) combine paid work with study and map directly onto this T Level.

## CPD and regulation of members

Members must complete **continuing professional development** each year: recorded learning that keeps technical knowledge and ethics current. It exists because tax law, reporting standards and technology change constantly, and because clients rely on the member's competence. Breaching a body's code can lead to sanctions, including removal from membership.

## Skills and behaviours employers look for

Accuracy and attention to detail; numeracy and spreadsheet competence; clear written and spoken communication with non-financial colleagues; organisation and meeting deadlines; discretion with confidential information; curiosity to ask why a figure looks wrong; and integrity to raise a problem rather than hide it.`,
    misconceptions: [
      "Thinking accounting is only arithmetic — most of the job is interpreting, explaining and checking.",
      "Confusing management accounting (internal, forward-looking, unregulated format) with financial accounting (statutory, historical, regulated).",
      "Believing a qualification is finished once exams are passed — CPD continues for as long as the member practises.",
    ],
    examTips: [
      "For 'describe the role of X' questions, give the tasks, who they report to and one output they produce.",
      "If a question asks about progression, name a specific qualification or apprenticeship rather than 'further training'.",
    ],
    assessmentObjectives: ["AO1", "AO4"],
    cards: [
      {
        front: "What is the main duty of a credit controller?",
        back: "To manage money owed by customers: monitor the aged debtor list, chase overdue balances, agree payment arrangements and recommend when credit should be withdrawn.",
        difficulty: "easy",
      },
      {
        front: "Distinguish management accounting from financial accounting.",
        back: "Management accounting is internal, forward-looking and unregulated in format; financial accounting is statutory, historical and governed by accounting standards and company law.",
        difficulty: "medium",
      },
      {
        front: "What is CPD and why is it compulsory?",
        back: "Continuing professional development — recorded learning each year that keeps technical and ethical knowledge current, because standards, tax law and technology change.",
        difficulty: "easy",
      },
      {
        front: "Name two professional bodies a payroll specialist might join.",
        back: "The CIPP (Chartered Institute of Payroll Professionals) and, for accountancy routes, ACCA or ICAEW.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "short_answer",
        difficulty: "easy",
        marks: 3,
        prompt:
          "A purchase ledger clerk receives an invoice for £4,800 from a supplier. Describe two checks they should make before the invoice is approved for payment.",
        answer:
          "They should match the invoice to the purchase order and the delivery note (three-way matching) to confirm the goods were ordered and received, and check the invoice arithmetic, prices and VAT against the agreed terms. They should also confirm the supplier's bank details against a verified record rather than the details printed on the invoice, since bank detail changes are a common fraud.",
        markPoints: [
          "Match to purchase order and delivery note",
          "Check price, quantity, arithmetic and VAT",
          "Verify bank details independently of the invoice",
        ],
        explanation:
          "Three-way matching plus a bank detail check is the standard control answer, and the bank detail point shows commercial awareness.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 3 — Regulation in accounting",
    title: "Regulation and the accounting framework",
    summary:
      "Who regulates accounting and why, the standards that govern how figures are prepared, the concepts that underpin them, and the consequences of getting it wrong.",
    minutes: 45,
    objectives: [
      "Explain why accounting is regulated and who the main regulators are",
      "Distinguish UK GAAP (FRS 102) from IFRS and say when each applies",
      "Explain the meaning of a true and fair view",
      "Apply the key accounting concepts: going concern, accruals, consistency, prudence and business entity",
      "Explain the main requirements placed on companies by the Companies Act 2006",
    ],
    keyTerms: [
      "GAAP",
      "FRS 102",
      "IFRS",
      "True and fair view",
      "Going concern",
      "Accruals",
      "Prudence",
      "Consistency",
      "Business entity",
      "Companies House",
      "FRC",
      "Money laundering regulations",
    ],
    notes: `## Why regulate?

Accounting information is used by people outside the business — lenders, investors, suppliers, HMRC — who cannot check the records themselves. Regulation provides **comparability** (the same transaction is treated the same way by different businesses), **reliability** (figures are not simply what management would like) and **protection** (against misstatement and fraud). It also underpins the tax system, which depends on consistent records.

## Who regulates

- **Companies Act 2006** — the legal framework: keep adequate accounting records, prepare annual accounts, file them at **Companies House**, have an audit where thresholds require it, and publish a directors' report.
- **FRC** (Financial Reporting Council) — sets UK accounting standards and oversees audit.
- **IASB** — issues **IFRS**, used by listed groups and available for others.
- **HMRC** — tax law, filing deadlines, record-keeping requirements and penalties.
- **Professional bodies** — supervise members' conduct and audit work.
- **Money laundering regulations** — require customer due diligence, record keeping and suspicious activity reports.

## The standards

**UK GAAP** is built on **FRS 102** (with FRS 105 for the smallest companies). **IFRS** applies to groups listed on a regulated market and may be adopted voluntarily. The difference matters for the notes to the accounts, valuations and disclosures, but the underlying concepts are shared.

## A true and fair view

Accounts give a true and fair view when they are prepared under the applicable standards, contain no material misstatement and present the position honestly. "True" is about factual accuracy; "fair" is about whether the overall picture could mislead. A set of accounts can comply with every rule and still fail the fair test if a material item is presented in a way designed to mislead.

## The concepts you must be able to apply

- **Business entity** — the business is accounted for separately from its owners. A sole trader's personal spending is drawings, not an expense.
- **Going concern** — assume the business will continue for the foreseeable future, so assets are not valued at break-up prices. If that assumption fails, the basis of preparation changes and must be disclosed.
- **Accruals (matching)** — income and expenses are recognised in the period they relate to, not when cash moves. Hence accruals and prepayments at a period end.
- **Prudence** — do not anticipate gains, but provide for known losses and liabilities. Inventory is valued at the lower of cost and net realisable value.
- **Consistency** — apply the same policies each period so comparisons are meaningful; a change must be disclosed and explained.
- **Materiality** — an omission or error matters if it could change a user's decision. There is no fixed figure: it is judged by size and nature.

## Consequences of poor compliance

Late or incorrect filing brings automatic penalties from Companies House and HMRC. Misstatement can lead to a qualified audit report, lender covenants being breached, and in serious cases disqualification of directors or prosecution. For a member of a professional body, it can mean disciplinary action.`,
    misconceptions: [
      "Treating prudence as a licence to understate assets deliberately — it means not overstating them, not creating hidden reserves.",
      "Applying IFRS to a small private company because 'it is more modern' — UK GAAP normally applies.",
      "Thinking accruals means recording the cash — accruals record the obligation, not the payment.",
      "Assuming compliance with standards automatically produces a true and fair view.",
    ],
    examTips: [
      "When a scenario mentions an item after the year end, ask first whether it is an adjusting event (condition already existed) or non-adjusting.",
      "Name the concept, define it in one line, then apply it to the numbers in the scenario — three marks in three sentences.",
      "For regulator questions, match the body to its job rather than listing names.",
    ],
    assessmentObjectives: ["AO1", "AO2"],
    cards: [
      {
        front: "What is the going concern assumption?",
        back: "That the business will continue in operation for the foreseeable future, so assets are valued on a going-concern basis rather than at break-up values.",
        difficulty: "easy",
      },
      {
        front: "Which standard forms the basis of UK GAAP?",
        back: "FRS 102 (with FRS 105 for the smallest entities). IFRS applies to listed groups.",
        difficulty: "easy",
      },
      {
        front: "State the accruals concept.",
        back: "Income and expenses are recognised in the period to which they relate, not when the cash is received or paid.",
        difficulty: "easy",
      },
      {
        front: "What does the prudence concept require?",
        back: "Do not anticipate gains; provide for known losses and liabilities. Inventory is valued at the lower of cost and net realisable value.",
        difficulty: "medium",
      },
      {
        front: "Which body sets UK accounting standards and oversees audit?",
        back: "The Financial Reporting Council (FRC).",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A business pays £1,800 on 1 October for insurance covering the twelve months to 30 September. Its year end is 31 December. Show the amount charged as an expense in the year and the amount carried forward, and name the concept you have applied.",
        answer:
          "Three months of cover relates to the current year: £1,800 × 3/12 = £450 charged as an expense. The remaining nine months, £1,350, is a prepayment carried forward as a current asset. This applies the accruals (matching) concept, recognising the cost in the periods that benefit from it.",
        markPoints: [
          "£450 charged to the current year",
          "Calculation shown as 3/12 of £1,800",
          "£1,350 carried forward as a prepayment (current asset)",
          "Accruals / matching concept named",
        ],
        explanation:
          "Always count the months that fall inside the accounting period before you calculate. A prepayment is an asset; an accrual is a liability.",
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        marks: 5,
        prompt:
          "A company's directors wish to value a building at a figure well above its purchase cost to improve the balance sheet before applying for a loan. Explain, using the concepts of prudence and a true and fair view, why the accountant should resist.",
        answer:
          "Prudence requires that assets are not overstated and that only gains that are reasonably certain are recognised. An unsupported uplift is not a completed gain; it is an estimate chosen to produce a result. A true and fair view requires the accounts to present the position honestly and not to mislead: presenting a building above a supportable valuation would overstate net assets and could persuade a lender to advance money on a false picture. If a revaluation is genuinely appropriate, it must follow the applicable standard, be based on a professional valuation and be disclosed with the basis and the effect on depreciation.",
        markPoints: [
          "Prudence: do not overstate assets or anticipate gains",
          "Uplift is an unsupported estimate, not a realised gain",
          "True and fair view: accounts must not mislead users",
          "Effect on lender's decision — overstatement of net assets",
          "Legitimate alternative: proper revaluation under the standard with professional valuation and disclosure",
        ],
        explanation:
          "The strongest answers do not just say 'it is wrong'; they say what the correct treatment would be if the directors had a genuine case.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 4 — Professionalism and ethics",
    title: "Professionalism and ethics",
    summary:
      "The five fundamental ethical principles, the threats that undermine them, the safeguards that manage those threats, and how to work through a real ethical dilemma.",
    minutes: 45,
    objectives: [
      "State and explain the five fundamental principles of professional ethics",
      "Identify the five categories of ethical threat in a scenario",
      "Recommend appropriate safeguards",
      "Explain professional scepticism and confidentiality in practice",
      "Work through an ethical dilemma to a justified course of action",
    ],
    keyTerms: [
      "Integrity",
      "Objectivity",
      "Professional competence and due care",
      "Confidentiality",
      "Professional behaviour",
      "Self-interest threat",
      "Self-review threat",
      "Advocacy threat",
      "Familiarity threat",
      "Intimidation threat",
      "Safeguard",
      "Professional scepticism",
      "Whistleblowing",
    ],
    notes: `## The five fundamental principles

1. **Integrity** — be straightforward and honest in all professional and business relationships. Do not be associated with information that is materially false, misleading or recklessly given.
2. **Objectivity** — do not let bias, conflict of interest, or the influence of others override professional judgement.
3. **Professional competence and due care** — keep knowledge and skill up to date, and act diligently in line with current standards. Do not take on work you are not competent to do.
4. **Confidentiality** — do not disclose information acquired through work without authority, unless there is a legal or professional right or duty to disclose; do not use it for personal advantage.
5. **Professional behaviour** — comply with relevant laws and regulations, and avoid conduct that discredits the profession.

## The five threats

- **Self-interest** — a financial or personal interest in the outcome (a bonus linked to the reported profit).
- **Self-review** — checking your own work, or reporting on a system you designed.
- **Advocacy** — promoting a client's position so strongly that objectivity is compromised.
- **Familiarity** — being too close to a client or colleague (a long-standing friendship, a relative in the finance team).
- **Intimidation** — pressure, actual or perceived, from a director, client or colleague (a threat to lose your job).

## Safeguards

Safeguards reduce the threat to an acceptable level; they do not remove it. Common examples: independent review of the work, rotation of staff, separate teams for preparing and auditing, a documented conflicts policy, declaring gifts in a register, escalating to a line manager or the ethics partner, and declining the engagement.

If no safeguard can reduce a threat to an acceptable level, the correct answer is to refuse the work or resign from the engagement. That is a legitimate outcome, not a failure.

## Professional scepticism

Scepticism is a questioning mind: do not accept an explanation because it is plausible, look for evidence. An unexplained increase in a supplier's invoice values, a journal posted late at year end, or a customer paying exactly the same amount each month are all reasons to ask. Scepticism is not suspicion of everyone; it is proportionate challenge backed by evidence.

## Confidentiality in practice

Confidentiality continues after the working relationship ends. It is not breached by disclosing information where there is a legal duty (for example money laundering reporting, a court order, or a regulatory investigation) or where the client has authorised disclosure. Do not discuss client matters in public, on unsecured channels, or with colleagues who do not need to know.

## Working through a dilemma

1. Establish the facts — what is actually being asked, by whom, and what evidence exists?
2. Identify the principles at risk and the threats involved.
3. Consider the alternatives and who is affected.
4. Apply safeguards and consult — a manager, the ethics helpline, the professional body.
5. Decide, act, and record the decision and the reasoning.
6. If the matter is serious and internal routes fail, consider **whistleblowing** to the relevant regulator, which has legal protection when done through the proper channels.

## Gifts and hospitality

Small, infrequent, openly recorded hospitality is normal business courtesy. The test is whether it could influence a decision, or appear to. A gift offered during a tender process should be declined and declared whatever its value.`,
    misconceptions: [
      "Thinking ethics only applies to obvious fraud — most dilemmas are pressure, familiarity and small compromises.",
      "Believing confidentiality prevents reporting money laundering; there is a legal duty to report.",
      "Treating 'my manager told me to' as a defence — professional responsibility is personal.",
      "Assuming a safeguard removes a threat rather than reducing it to an acceptable level.",
    ],
    examTips: [
      "For a threat question, name the threat, quote the detail that creates it, then give a safeguard — three marks in one sentence.",
      "Always offer escalation or refusal as a final option when the pressure is significant.",
      "Use the exact principle names; 'being honest' is weaker than 'integrity'.",
    ],
    assessmentObjectives: ["AO1", "AO4"],
    cards: [
      {
        front: "Name the five fundamental ethical principles.",
        back: "Integrity, objectivity, professional competence and due care, confidentiality, professional behaviour.",
        difficulty: "easy",
      },
      {
        front: "A finance director tells an assistant accountant to post a large journal with no supporting document 'or find another job'. Which threat is this?",
        back: "Intimidation threat, with an integrity issue — the safeguard is to refuse, document the request and escalate to the audit committee or the professional body.",
        difficulty: "medium",
      },
      {
        front: "What is a self-review threat?",
        back: "A threat to objectivity when you evaluate or report on work you produced or a system you designed, because you are unlikely to find your own error.",
        difficulty: "medium",
      },
      {
        front: "Define professional scepticism.",
        back: "A questioning mind and a critical assessment of evidence rather than accepting an explanation because it is plausible.",
        difficulty: "easy",
      },
      {
        front: "When may confidential information be disclosed?",
        back: "With the client's authority, or where there is a legal or professional right or duty to disclose, such as a court order or a money laundering report.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 8,
        prompt:
          "You are an assistant accountant. Your manager asks you to release a payment to a supplier whose bank details were changed by email last week, 'because the supplier is chasing and we trust them'. The email came from an address one character different from the supplier's usual one. Explain the risks, the ethical principles engaged, and the steps you should take.",
        answer:
          "The pattern — a change of bank details by email from a near-identical address, combined with pressure to pay quickly — is the classic signature of invoice or mandate fraud. Paying would transfer company money to a fraudster, and the company may still owe the genuine supplier, so the loss is doubled. The principles engaged are integrity (not being associated with a payment you believe may be false), professional competence and due care (following the verification control), objectivity (not letting the relationship override evidence) and confidentiality (not discussing the matter outside those who need to know). I should refuse to release the payment until the change is verified, using a known telephone number from the supplier master file rather than any contact detail in the email, confirm the change in writing with the genuine supplier, report the attempt to the finance manager and, if the pressure continues, escalate to the financial controller and record the request. The bank's fraud team and a suspicious activity report may be needed if money has already moved.",
        markPoints: [
          "Recognises bank-detail/mandate fraud pattern",
          "States the financial loss risk (payment to fraudster, still owing supplier)",
          "Applies integrity and due care",
          "Applies objectivity despite pressure from manager",
          "Refuses to pay until independently verified",
          "Verifies using a known number, not the email",
          "Escalates and records the request",
          "Mentions reporting to the bank or a suspicious activity report",
        ],
        explanation:
          "Notice the answer refuses, verifies, escalates and records — the four moves that score on almost every ethics scenario.",
        ao: "AO4",
      },
      {
        type: "short_answer",
        difficulty: "medium",
        marks: 3,
        prompt: "State three safeguards that could reduce a familiarity threat where a long-standing client is also a close friend.",
        answer:
          "Independent review of the work by another qualified person; rotating the engagement or review partner; and documenting and declaring the relationship so the firm can assess and monitor it.",
        markPoints: ["Independent review", "Rotation of staff or partner", "Declare and document the relationship"],
        explanation: "Safeguards work best in combination and when they are recorded.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 5 — Security and risk",
    title: "Security, fraud and risk management",
    summary:
      "The risks that threaten an organisation's money and data, the internal controls that reduce them, and how to assess and report risk proportionately.",
    minutes: 45,
    objectives: [
      "Identify the main financial and data risks facing an organisation",
      "Describe common frauds and the control that detects or prevents each",
      "Explain the principles of internal control",
      "Carry out a simple risk assessment using likelihood and impact",
      "Explain the organisation's duties under data protection law",
    ],
    keyTerms: [
      "Internal control",
      "Segregation of duties",
      "Teeming and lading",
      "Ghost employee",
      "Mandate fraud",
      "Phishing",
      "Risk assessment",
      "Business continuity",
      "GDPR",
      "Personal data breach",
    ],
    notes: `## What can go wrong

**Financial risk**: theft of cash, fraudulent payments, supplier fraud, expense claims for goods never bought, payroll for staff who do not exist, error in invoices or reconciliations.

**Data risk**: loss or theft of personal data, ransomware, phishing, unsecured spreadsheets emailed externally, outdated access rights for leavers.

**Operational risk**: key-person dependency, system downtime, single supplier failure, loss of premises.

**Compliance risk**: late filing, incorrect VAT or payroll returns, breach of data protection, money laundering exposure.

## Common frauds and their controls

- **Teeming and lading** — cash or receipts from one customer are used to cover a shortfall from another, with the gap moved forward each month. Control: receipts banked intact daily, bank reconciliation by someone independent of cash handling, and aged debtor review.
- **Ghost employee** — a fictional person on the payroll, with the fraudster collecting the wages. Control: new starters authorised by HR, payroll change reports reviewed, and pay compared to personnel records.
- **Mandate / bank detail fraud** — a supplier's bank details are changed by a convincing email. Control: verify any change by telephone with a known contact before the next payment, and require dual authorisation for changes to the supplier master file.
- **Expense fraud** — inflated or duplicated claims. Control: receipts required, manager approval, a sample audit.
- **Cheque or card fraud** — control: dual signatories above a limit, card receipts reconciled, no shared passwords.

## Principles of internal control

1. **Segregation of duties** — no one person controls a transaction from start to finish.
2. **Authorisation** — spending approved by someone with the authority to do so.
3. **Documentation** — every transaction supported by evidence and traceable.
4. **Reconciliation** — records compared to an independent source.
5. **Physical and logical access** — safes, locked offices, system permissions by role, removal of access on leaving.
6. **Monitoring** — someone checks that the controls are operating, not merely written down.

Controls cost money and slow work down. The art is proportionate control: heavy controls on cash and payments, lighter ones on low-value routine items.

## Risk assessment

Score each risk by **likelihood** (rare to almost certain) and **impact** (minor to severe). Plot on a matrix: high likelihood and high impact risks need action now; low and low can be accepted and monitored. Record the owner, the existing controls, the residual risk after controls, and the action with a date. A risk register that nobody updates is worse than none, because it creates false assurance.

## Data protection

Under the UK GDPR and the Data Protection Act 2018 an organisation must process personal data lawfully, keep it accurate and secure, retain it no longer than necessary, and report certain breaches to the ICO within 72 hours. Accounting teams handle payroll, customer and supplier data daily, so practical duties include: only collecting what is needed, role-based access, encrypted storage, secure disposal, and a clear retention policy for records such as invoices and payroll.

## Business continuity

Assume the system will fail. Backups tested by restoring them, documented manual procedures for payroll and payments, cyber insurance, and a nominated deputy for each critical task turn a disaster into an inconvenience.`,
    misconceptions: [
      "Thinking a control exists because it is written in a manual — it only exists if it operates and is evidenced.",
      "Assuming fraud is committed by junior staff; managers and directors commit fraud too, which is why oversight is needed.",
      "Believing backups are a control on their own — an untested backup is a hope, not a control.",
    ],
    examTips: [
      "For 'recommend controls' questions, give the control, who performs it and how often — that detail separates a 4-mark answer from a 2-mark answer.",
      "Tie each control to a named risk; an unconnected list scores poorly.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "What is teeming and lading?",
        back: "A fraud where receipts from one customer are used to cover a shortfall from another, with the gap rolled forward each period. Detected by independent bank reconciliation and aged debtor review.",
        difficulty: "medium",
      },
      {
        front: "How is a ghost employee fraud detected?",
        back: "By comparing the payroll to HR personnel records, reviewing new starter authorisations and checking payroll change reports.",
        difficulty: "medium",
      },
      {
        front: "State the principle of segregation of duties.",
        back: "No single person should authorise, record and pay the same transaction, so error or fraud requires collusion.",
        difficulty: "easy",
      },
      {
        front: "How quickly must certain personal data breaches be reported to the ICO?",
        back: "Within 72 hours of becoming aware of the breach, where it is likely to result in a risk to people's rights and freedoms.",
        difficulty: "easy",
      },
      {
        front: "What two factors are combined in a risk assessment score?",
        back: "Likelihood of the risk occurring and the impact if it does.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 7,
        prompt:
          "A charity's finance volunteer records all supplier invoices, approves them and prepares the bank payments. The treasurer checks the bank statement once a year. Identify three risks this creates and recommend the controls you would introduce, explaining how each reduces the risk.",
        answer:
          "The volunteer controls the whole payment cycle, so a fictitious supplier invoice or a payment to their own account would not be noticed until the annual check, and the annual check is far too infrequent to detect a rolling fraud. Risks: (1) fictitious supplier invoices paid to the volunteer; (2) payments to real suppliers manipulated, for example a duplicate payment diverted; (3) errors or overspending going undetected for months. Controls: separate the duties so a second person approves payments and a third (the treasurer) reconciles the bank monthly — this makes collusion necessary and creates a timely trail; verify all new suppliers independently and maintain an approved supplier list with bank details checked by telephone; introduce dual authorisation above a small limit; and require the treasurer to review an aged creditor listing and bank reconciliation each month, reporting to the trustees. Each control works by putting an independent person between the record and the money, and by shortening the time before an irregularity is seen.",
        markPoints: [
          "Risk: fictitious invoices or self-payment",
          "Risk: duplicate or diverted payments",
          "Risk: errors undetected for a year",
          "Control: segregation of duties (approval separate from preparation)",
          "Control: independent monthly bank reconciliation",
          "Control: supplier verification and approved list",
          "Explanation of how the control reduces the risk",
        ],
        explanation:
          "Name the risk, then the control, then the mechanism. The explanation is where the marks hide.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 6 — Equality, diversity and inclusion",
    title: "Equality, diversity and inclusion",
    summary:
      "The legal duties under the Equality Act 2010, the difference between equality, diversity and inclusion, and what inclusive practice looks like in a finance team and in financial communication.",
    minutes: 30,
    objectives: [
      "Name the nine protected characteristics under the Equality Act 2010",
      "Distinguish direct discrimination, indirect discrimination, harassment and victimisation",
      "Explain what a reasonable adjustment is and give examples",
      "Explain the business case for diversity and inclusion",
      "Describe inclusive communication of financial information",
    ],
    keyTerms: [
      "Equality Act 2010",
      "Protected characteristic",
      "Direct discrimination",
      "Indirect discrimination",
      "Harassment",
      "Victimisation",
      "Reasonable adjustments",
      "Unconscious bias",
      "Inclusion",
    ],
    notes: `## The legal framework

The **Equality Act 2010** consolidates UK discrimination law and protects nine **protected characteristics**: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, and sexual orientation.

It applies to employment (recruitment, pay, promotion, dismissal), the provision of services, and education. Public bodies also have a duty to consider equality in their decisions.

## Forms of discrimination

- **Direct discrimination** — treating someone less favourably because of a protected characteristic. Example: rejecting an applicant because of their age.
- **Indirect discrimination** — a rule or practice that applies to everyone but disadvantages a group, with no objective justification. Example: a requirement to work full time that excludes most carers, when the role could be done flexibly.
- **Harassment** — unwanted conduct related to a protected characteristic that violates dignity or creates an intimidating environment.
- **Victimisation** — treating someone badly because they complained or supported a complaint.

## Reasonable adjustments

Employers must make **reasonable adjustments** for disabled employees and applicants: changing how a job is done, providing equipment, allowing flexible hours, adapting premises, or providing information in an accessible format. "Reasonable" weighs the cost and resources of the employer against the benefit; it is not optional because it is inconvenient.

## Equality, diversity and inclusion are not synonyms

**Equality** is about fair treatment and removing barriers. **Diversity** is the mix of people. **Inclusion** is whether those people can contribute and progress. A team can be diverse and not inclusive, in which case the diversity delivers nothing.

## Why it matters commercially

Wider recruitment widens the talent pool. Diverse teams challenge assumptions, which improves decisions and reduces the risk of groupthink — valuable in audit and forecasting. Inclusive employers retain trained staff, avoiding recruitment and training costs. Customers and clients increasingly expect it, and public sector contracts require evidence of it.

**Unconscious bias** — automatic assumptions about people based on background — affects shortlisting, performance ratings and who gets stretch work. Countermeasures: structured interviews with scoring against criteria, more than one interviewer, and reviewing decisions for patterns.

## Inclusive financial communication

Finance is full of jargon, which excludes. Good practice:
- explain figures in plain English and define technical terms;
- use accessible formats — large print, high contrast, readable fonts, alt text on charts;
- offer information in different channels, not only a spreadsheet;
- check understanding by asking, not assuming;
- respect confidentiality when discussing an individual's pay or circumstances.

An accountant who presents a budget so that only another accountant can follow it has failed at the communication part of the job.`,
    misconceptions: [
      "Thinking equality means treating everyone identically — it means removing barriers so people can compete on merit.",
      "Assuming indirect discrimination requires intent; it does not.",
      "Believing reasonable adjustments are optional if they cost money — cost is one factor in reasonableness, not a veto.",
    ],
    examTips: [
      "Use the statutory terms (direct, indirect, harassment, victimisation) and name the protected characteristic.",
      "For a business case question, give one financial benefit and one decision-quality benefit.",
    ],
    assessmentObjectives: ["AO1", "AO4"],
    cards: [
      {
        front: "Name four protected characteristics under the Equality Act 2010.",
        back: "Any four of: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, sexual orientation.",
        difficulty: "easy",
      },
      {
        front: "Distinguish direct from indirect discrimination.",
        back: "Direct: treating someone less favourably because of a protected characteristic. Indirect: a neutral rule or practice that disadvantages a group without objective justification.",
        difficulty: "medium",
      },
      {
        front: "What is a reasonable adjustment?",
        back: "A change to the job, environment or arrangements that removes a barrier for a disabled person, where it is reasonable given cost and resources.",
        difficulty: "easy",
      },
      {
        front: "Give one way finance teams can communicate inclusively.",
        back: "Explain figures in plain English and provide information in accessible formats such as large print, high contrast or screen-reader-friendly documents.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A firm advertises an accounts assistant post as 'full time, office based, 8am start' because the team currently works those hours. A candidate with a disability affecting morning mobility asks for a later start and two days at home. Explain whether the firm's advertisement is a problem and what it should do.",
        answer:
          "The blanket requirement is likely to be indirect discrimination: it applies to everyone but disadvantages disabled applicants and carers, and it is hard to justify objectively if the work can be done at different times. The firm should consider reasonable adjustments — a later start, hybrid working, and any equipment or software the candidate needs — and judge reasonableness against the cost and the needs of the role. It should also justify any genuine operational requirement (for example a daily 8am reconciliation) rather than relying on custom.",
        markPoints: [
          "Identifies indirect discrimination",
          "Explains the group disadvantage",
          "Requires objective justification of any genuine requirement",
          "Recommends considering reasonable adjustments (hours, hybrid working, equipment)",
        ],
        explanation:
          "The trap is to say 'the firm can set its hours'. It can, but it must justify the requirement rather than assume it.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 7 — Professional services",
    title: "Professional services and client work",
    summary:
      "What accountancy practices actually sell, how engagements are scoped and priced, and the standards of service and confidentiality that come with client work.",
    minutes: 35,
    objectives: [
      "Describe the main services offered by accountancy practices",
      "Explain the purpose of an engagement letter and a scope of work",
      "Compare time-based, fixed-fee and contingent fee arrangements",
      "Explain client confidentiality, client money rules and anti-money-laundering checks",
      "Describe how service standards and complaints are managed",
    ],
    keyTerms: [
      "Engagement letter",
      "Scope",
      "Time-based fee",
      "Fixed fee",
      "Contingent fee",
      "Service level agreement",
      "Client money",
      "Customer due diligence",
      "Advisory services",
    ],
    notes: `## The service lines

- **Bookkeeping and management accounts** — recording transactions and producing monthly information for managers.
- **Statutory accounts preparation** — year-end accounts under the applicable framework, filed at Companies House.
- **Audit** — independent opinion on whether the accounts give a true and fair view. Regulated and reserved to appropriately qualified firms.
- **Tax compliance and planning** — returns, computations and advice within the law (corporation tax, VAT, personal tax, payroll taxes).
- **Payroll** — pay, deductions, statutory payments, RTI reporting, pensions auto-enrolment.
- **Advisory** — forecasting, cash flow modelling, business valuation, systems advice, transaction support.
- **Specialist** — insolvency, forensic accounting, internal audit, risk.

## Practice versus industry

In practice you serve many clients, so variety is high, deadlines cluster around filing dates, and time is chargeable. In industry you serve one organisation, know the systems deeply and are judged on the quality of decision support. Both require the same ethical framework.

## Engagement letters and scope

An **engagement letter** is the contract for the work. It sets out the services, the responsibilities of each side, the fee basis, the deadlines, what is excluded, and how disputes are handled. Its practical value is that it defines **scope**: when a client asks for "a quick look at the accounts", the letter shows whether that is included or is extra work.

Scope creep — doing extra work for free because it seemed small — is the main commercial risk in practice. Agree variations in writing.

## Fee arrangements

- **Time-based** — an hourly rate by grade of staff. Fair where the work is unpredictable; it can reward inefficiency if not managed.
- **Fixed fee** — a set price for a defined scope. Gives the client certainty and rewards the firm's efficiency; risky if the scope is unclear.
- **Contingent** — a fee payable on a result, such as a successful claim. Not permitted where it would impair objectivity, notably in audit.

## Confidentiality and client money

Client information is confidential, and confidentiality survives the end of the engagement. Firms also handle money belonging to clients — for example payroll funds — and must keep it in a separate designated client account, never mixed with the firm's own money, with reconciliations and dual authorisation.

## Anti-money-laundering duties

Before acting, a firm must carry out **customer due diligence**: identify the client and, where relevant, the beneficial owner, understand the purpose of the relationship, and keep records. Suspicious activity must be reported internally to the nominated officer, who decides whether to make a suspicious activity report to the National Crime Agency. Tipping off the client is a criminal offence.

## Service standards

A **service level agreement** states what the client can expect: response times, reporting dates, the named contact. Firms monitor turnaround, errors and client feedback. A complaint should be acknowledged promptly, investigated by someone independent of the work, resolved with a clear explanation, and used to change the process. Professional bodies require a documented complaints procedure.

## Adding value

The difference between a compliance supplier and a trusted adviser is whether the client understands their own numbers better because of you. That means translating the figures into decisions: which product makes money, which customer costs more to serve than they pay, when cash will run short.`,
    misconceptions: [
      "Thinking audit and accounts preparation are the same service — audit is an opinion, accounts preparation is producing the figures.",
      "Assuming a fixed fee means unlimited work; the scope defines what is included.",
      "Believing client money can be held in the firm's own bank account as long as it is recorded.",
    ],
    examTips: [
      "When asked why an engagement letter matters, give one legal reason and one commercial reason.",
      "For fee questions, link the method to the certainty the client needs and the risk the firm carries.",
    ],
    assessmentObjectives: ["AO1", "AO2"],
    cards: [
      {
        front: "What is the purpose of an engagement letter?",
        back: "To set out the agreed services, responsibilities, fee basis, deadlines and exclusions — it defines scope and is the contract for the work.",
        difficulty: "easy",
      },
      {
        front: "Why must client money be held in a separate client account?",
        back: "So it is not mixed with the firm's own funds and cannot be used for the firm's purposes or lost if the firm fails.",
        difficulty: "medium",
      },
      {
        front: "What does customer due diligence involve?",
        back: "Identifying the client and beneficial owner, understanding the purpose of the relationship, and keeping records to prevent money laundering.",
        difficulty: "medium",
      },
      {
        front: "Which fee basis suits unpredictable work, and which suits a clearly defined job?",
        back: "Time-based for unpredictable work; fixed fee for a clearly defined scope.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A client asks their accountant to 'just sort out the VAT' two weeks before the deadline, having provided no records for the quarter. Explain why the accountant should agree the scope in writing before starting.",
        answer:
          "Without a written scope the accountant cannot tell whether the request covers only the return or also reconstructing missing records, chasing invoices and dealing with HMRC, so the work could expand far beyond what the client expects to pay for. A written scope protects both sides: it states what will be delivered, by when, on what assumptions and at what fee, and it records that the client is responsible for providing complete records. It also manages the deadline risk, because if records are missing the accountant can show what was agreed rather than absorbing the delay.",
        markPoints: [
          "Scope creep risk — work larger than the client expects",
          "Defines deliverable, deadline and fee",
          "Records client responsibility for records",
          "Manages risk and the professional relationship",
        ],
        explanation: "Link the letter to money, responsibility and evidence — that is what it is for.",
        ao: "AO3",
      },
    ],
  },
];