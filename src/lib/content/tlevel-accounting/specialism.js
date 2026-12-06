/**
 * T Level Accounting (Pearson 610/0007/9) — occupational specialism.
 *
 * The single specialism for this qualification is Assistant Accountant, with
 * five content areas taken from the Pearson specification (v1.2, April 2026):
 * producing and analysing a trial balance, preparing primary financial
 * statements, analysing business performance, supporting tax and audit, and
 * payroll computations. Figures in the worked examples are illustrative; the
 * rates and thresholds used in an assessment are the ones supplied with it.
 */
export const accountingSpecialismTopics = [
  {
    component: "Assistant Accountant",
    ref: "AA 1 — Producing and analysing a trial balance",
    title: "Producing and analysing a trial balance",
    summary:
      "Extracting a trial balance from the ledger, finding and correcting errors, using a suspense account, and producing an extended trial balance ready for the financial statements.",
    minutes: 60,
    objectives: [
      "Extract a trial balance from a list of ledger balances",
      "Identify the six types of error and state whether each is revealed by a trial balance",
      "Correct errors using journal entries, including through a suspense account",
      "Prepare an extended trial balance with adjustments",
      "Explain the purpose of the nominal ledger and control accounts",
    ],
    keyTerms: [
      "Trial balance",
      "Suspense account",
      "Error of omission",
      "Error of commission",
      "Error of principle",
      "Error of original entry",
      "Compensating error",
      "Reversal of entries",
      "Extended trial balance",
      "Control account",
    ],
    notes: `## What a trial balance is for

The trial balance is a list of every ledger account balance at a date, with debit balances in one column and credit balances in the other. If the totals agree, the double entry has been applied consistently. It does not prove the figures are right.

Standard layout: assets and expenses on the debit side; liabilities, capital and income on the credit side.

## Errors the trial balance reveals

- A single entry only (one side of the double entry missing).
- Two debits or two credits.
- Addition or transposition error in one account.
- A balance omitted from the trial balance itself.

These leave the totals unequal, so the difference is placed in a **suspense account** until the cause is found. The suspense balance is not an asset or a liability; it is a marker of unfinished work.

## Errors it does not reveal

- **Omission** — the transaction is left out of the books entirely.
- **Commission** — the right amount, posted to the wrong account of the same class (a sale to A credited to B's account).
- **Principle** — the right amount, wrong class of account (a non-current asset purchase treated as an expense).
- **Original entry** — the wrong figure entered, then posted consistently (an invoice of £540 entered as £450).
- **Reversal** — debit and credit entered the wrong way round on both sides.
- **Compensating** — two errors that cancel each other out.

Because the totals still agree, these are found by review, by reconciliation to independent records, by comparing documents to entries, and by analytical review (a figure that looks odd against the pattern).

## Correcting an error

A correction is itself a double entry. If a £200 telephone expense was debited to motor expenses:
- Debit telephone £200
- Credit motor expenses £200

If one side of an entry was never made — a £350 sale debited to receivables but not credited to sales — the correction is:
- Credit sales £350
- Credit suspense £350 (the suspense account is credited to clear the debit difference)

## Extended trial balance

An extended trial balance adds adjustment columns so that the year-end figures can be produced in one place:
1. Enter the trial balance.
2. Enter adjustments (accruals, prepayments, depreciation, closing inventory, irrecoverable debts).
3. Total the adjustments — they must balance.
4. Transfer each figure to the statement of profit or loss or the statement of financial position column.
5. Total both statements; profit for the year is the balancing figure.

Worked example: rent paid £9,000, one quarter (£2,250) relates to next year. Adjustment: credit rent £2,250 (reducing the expense to £6,750) and debit prepayments £2,250 (an asset). The adjustment columns balance because both sides move.

## Control accounts and reconciliation

The receivables ledger control account is a summary of all customer accounts; the total of the individual customer balances must agree with it. A difference means an error in one or the other — and finding it is part of proving the trial balance. The same applies to the payables control account and to the bank reconciliation.`,
    misconceptions: [
      "Believing a balanced trial balance means the accounts are correct.",
      "Posting the suspense account balance to the statement of financial position as though it were a real asset.",
      "Correcting an error with a one-sided entry, which breaks the double entry again.",
      "Treating an error of principle as a small mistake — misclassifying capital as revenue overstates profit.",
    ],
    examTips: [
      "For each error, state the correction as a full double entry; half an entry scores nothing.",
      "When asked which errors a trial balance reveals, answer with the mechanical ones (single entry, two debits) and say why the others do not show.",
      "In an extended trial balance, check the adjustments total before you transfer anything.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Does a balanced trial balance prove the accounts are correct?",
        back: "No. It only shows that total debits equal total credits; errors of principle, commission, omission, original entry, reversal and compensating errors all leave it balanced.",
        difficulty: "easy",
      },
      {
        front: "What is a suspense account?",
        back: "A temporary account holding the difference in the trial balance until the cause of the error is found and corrected.",
        difficulty: "easy",
      },
      {
        front: "A £540 invoice was entered as £450 and posted consistently. Which error is this?",
        back: "An error of original entry — the wrong figure was used, but the double entry itself was consistent, so the trial balance still balances.",
        difficulty: "medium",
      },
      {
        front: "A repair to a van was debited to the motor vehicles asset account. Name the error and its effect.",
        back: "An error of principle. Profit is overstated (the expense is missing) and non-current assets are overstated.",
        difficulty: "medium",
      },
      {
        front: "What is the last step of an extended trial balance?",
        back: "Total the statement of profit or loss and statement of financial position columns; the difference is the profit or loss for the year.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A trial balance has total debits of £84,600 and total credits of £84,150. It is later found that a £450 payment for insurance was entered as a debit to insurance and a debit to bank. Show the correction and explain the effect on the suspense account.",
        answer:
          "The original entry debited both accounts, so debits exceed credits by £450 — which is exactly the difference. The correction is to credit bank £900 (removing the incorrect debit and recording the true credit) and to leave the insurance debit of £450 in place. The suspense account, which was credited with £450 to balance the trial balance, is then cleared by a £450 debit. After correction, total debits equal total credits and the suspense account has a nil balance.",
        markPoints: [
          "Identifies the double debit as the cause of the £450 difference",
          "Credits bank £900",
          "Confirms the insurance debit is correct",
          "Debits suspense £450 to clear it",
          "Suspense balance nil",
          "Explains that the trial balance then agrees",
        ],
        explanation:
          "Work out what the entry should have been, compare it with what was posted, and post the difference — that is always the correction.",
        ao: "AO2",
      },
      {
        type: "short_answer",
        difficulty: "medium",
        marks: 4,
        prompt: "State four errors that a trial balance will not reveal, with a one-line example of each.",
        answer:
          "Error of omission — an invoice is not recorded at all. Error of commission — a sale is posted to the wrong customer's account. Error of principle — a van repair is treated as an asset. Error of original entry — £540 is entered as £450 and posted consistently. (Compensating errors and reversal of entries are also acceptable.)",
        markPoints: [
          "Error of omission with example",
          "Error of commission with example",
          "Error of principle with example",
          "Error of original entry with example",
        ],
        explanation: "The example is what shows you understand the difference between the categories.",
        ao: "AO1",
      },
    ],
  },
  {
    component: "Assistant Accountant",
    ref: "AA 2 — Preparing primary financial statements",
    title: "Preparing primary financial statements",
    summary:
      "Building a statement of profit or loss and a statement of financial position from a trial balance, with the year-end adjustments that change the figures.",
    minutes: 70,
    objectives: [
      "Prepare a statement of profit or loss in a recognised layout",
      "Prepare a statement of financial position in a recognised layout",
      "Apply year-end adjustments for accruals, prepayments, depreciation, inventory and irrecoverable debts",
      "Distinguish capital from revenue items and explain the effect of misclassification",
      "Explain what each statement tells a reader",
    ],
    keyTerms: [
      "Revenue",
      "Cost of sales",
      "Gross profit",
      "Distribution costs",
      "Administrative expenses",
      "Profit for the year",
      "Non-current assets",
      "Current assets",
      "Equity",
      "Retained earnings",
    ],
    notes: `## Statement of profit or loss

Layout:

Revenue
less Cost of sales (opening inventory + purchases − closing inventory)
= **Gross profit**
less Distribution costs
less Administrative expenses
= **Operating profit**
add Finance income / less Finance costs
= **Profit before tax**
less Tax
= **Profit for the year**

Cost of sales contains only the costs of the goods sold. Wages of factory staff belong there; office salaries do not.

## Statement of financial position

**Non-current assets** — property, plant and equipment at carrying amount (cost less accumulated depreciation), intangibles.
**Current assets** — inventory, receivables, prepayments, cash.
**Current liabilities** — payables, accruals, tax payable, bank overdraft.
**Non-current liabilities** — long-term loans, lease obligations.
**Equity** — share capital, retained earnings (opening + profit for the year − dividends).

The statement balances because of the accounting equation: assets − liabilities = equity.

## The adjustments, and what each one does

- **Closing inventory**: reduces cost of sales (increasing profit) and creates a current asset. Opening inventory sits inside cost of sales.
- **Accrual**: increases the expense and creates a current liability.
- **Prepayment**: reduces the expense and creates a current asset.
- **Depreciation**: increases expenses and reduces the carrying amount of the asset.
- **Irrecoverable debt**: increases expenses and reduces receivables.
- **Goods taken by the owner** (sole trader): reduce purchases and reduce capital as drawings — never treat them as a sale.

## Worked example

A sole trader's figures before adjustments: revenue £120,000; opening inventory £8,000; purchases £64,000; closing inventory £10,000; wages £18,000 (of which £1,500 relates to next month); rent £9,000 (of which £750 is prepaid); depreciation £4,000.

Cost of sales = 8,000 + 64,000 − 10,000 = £62,000.
Gross profit = 120,000 − 62,000 = £58,000.
Expenses = (18,000 − 1,500) + (9,000 − 750) + 4,000 = 16,500 + 8,250 + 4,000 = £28,750.
Profit for the year = 58,000 − 28,750 = £29,250.

In the statement of financial position the accrual of £1,500 and the prepayment of £750 appear, and inventory of £10,000 is a current asset. The figures tie back to the profit calculation — if they do not, one adjustment has been posted twice or not at all.

## Capital and revenue

**Capital expenditure** buys or improves a non-current asset and is spread over its life through depreciation. **Revenue expenditure** is running cost, charged in the period. Treating a capital item as revenue understates profit and assets this year and overstates them later; the reverse overstates profit now.

## What the reader learns

The statement of profit or loss shows whether the trading model works: is gross margin healthy, are overheads controlled? The statement of financial position shows what is owned, what is owed and how the business is financed: is there enough working capital, is it over-reliant on debt? Read together, they show whether a profit is being converted into cash.`,
    misconceptions: [
      "Including office salaries in cost of sales.",
      "Forgetting to remove opening inventory from purchases — it is part of cost of sales, not an asset.",
      "Showing a bank overdraft as a non-current liability; it is current.",
      "Treating dividends or drawings as an expense.",
    ],
    examTips: [
      "Write the layout first, then slot the figures in; it prevents omissions and earns presentation marks.",
      "Show workings for cost of sales and for each adjustment — method marks are available even if the final profit is wrong.",
      "Check that equity equals net assets at the end. If it does not, find the missing adjustment.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Give the formula for cost of sales.",
        back: "Opening inventory + purchases − closing inventory.",
        difficulty: "easy",
      },
      {
        front: "What does a prepayment adjustment do to profit and to the statement of financial position?",
        back: "It reduces the expense (increasing profit) and creates a current asset.",
        difficulty: "medium",
      },
      {
        front: "How is retained earnings calculated?",
        back: "Opening retained earnings + profit for the year − dividends paid.",
        difficulty: "easy",
      },
      {
        front: "A sole trader takes goods for personal use. What is the correct treatment?",
        back: "Reduce purchases and reduce capital as drawings — it is not a sale and not an expense.",
        difficulty: "medium",
      },
      {
        front: "Where does a bank overdraft appear?",
        back: "As a current liability.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "hard",
        marks: 8,
        prompt:
          "Revenue £250,000; opening inventory £15,000; purchases £140,000; closing inventory £18,000; distribution costs £22,000; administrative expenses £41,000 (before adjusting for a £3,000 accrual); finance costs £5,000; tax £9,000. Prepare the statement of profit or loss to profit for the year.",
        answer:
          "Cost of sales = 15,000 + 140,000 − 18,000 = £137,000. Gross profit = 250,000 − 137,000 = £113,000. Administrative expenses = 41,000 + 3,000 = £44,000. Operating profit = 113,000 − 22,000 − 44,000 = £47,000. Profit before tax = 47,000 − 5,000 = £42,000. Profit for the year = 42,000 − 9,000 = £33,000.",
        markPoints: [
          "Cost of sales £137,000",
          "Gross profit £113,000",
          "Accrual added to administrative expenses (£44,000)",
          "Operating profit £47,000",
          "Profit before tax £42,000",
          "Profit for the year £33,000",
          "Correct layout with headings",
          "Finance costs and tax shown separately",
        ],
        explanation:
          "The accrual is the only adjustment here, and it is the most commonly missed mark.",
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A business reports a gross margin of 42% and a net margin of 3%. Explain what this tells a reader and one area they would investigate.",
        answer:
          "The trading model looks healthy — 42p of gross profit from each £1 of sales — but almost all of it is consumed by overheads, leaving only 3p of net profit. The reader would investigate the overhead base: which cost lines have grown faster than sales, whether there are one-off costs, and whether pricing covers the full cost of serving customers. A business in this position is vulnerable, because a small fall in sales or rise in costs wipes out the net margin.",
        markPoints: [
          "Gross margin healthy, overheads consuming it",
          "Net margin thin at 3%",
          "Vulnerability to small changes",
          "Investigate specific overhead lines or cost base",
        ],
        explanation: "Compare the two margins — the gap between them is the story.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Assistant Accountant",
    ref: "AA 3 — Analysing business performance",
    title: "Analysing business performance and presenting results",
    summary:
      "The ratio groups that matter — profitability, liquidity, efficiency and gearing — how to calculate them, and how to present the conclusions to a non-financial audience.",
    minutes: 60,
    objectives: [
      "Calculate and interpret profitability ratios",
      "Calculate and interpret liquidity ratios",
      "Calculate and interpret efficiency ratios using days",
      "Calculate and interpret gearing",
      "Present findings with comparison, cause and recommendation",
    ],
    keyTerms: [
      "Gross profit margin",
      "Net profit margin",
      "ROCE",
      "Current ratio",
      "Quick ratio",
      "Inventory days",
      "Receivable days",
      "Payable days",
      "Gearing",
      "Trend analysis",
    ],
    notes: `## Profitability

- **Gross margin** = gross profit ÷ revenue × 100.
- **Net margin** = profit before tax ÷ revenue × 100.
- **ROCE** = operating profit ÷ (equity + non-current liabilities) × 100 — the return generated on the long-term money invested.

A falling gross margin points to pricing, discounting, supplier cost or product mix. A falling net margin with a stable gross margin points to overhead growth.

## Liquidity

- **Current ratio** = current assets ÷ current liabilities. Around 1.5 to 2 is comfortable for most businesses; below 1 means short-term liabilities exceed short-term assets.
- **Quick (acid test) ratio** = (current assets − inventory) ÷ current liabilities. Around 1 is the rule of thumb. It matters where inventory is slow to sell.

A high current ratio is not automatically good: it may mean unsold stock or customers who are not paying.

## Efficiency

- **Inventory days** = inventory ÷ cost of sales × 365.
- **Receivable days** = receivables ÷ revenue × 365.
- **Payable days** = payables ÷ cost of sales × 365.

Read them as a cash cycle: receivable days + inventory days − payable days = the number of days the business funds before cash comes back. Rising receivable days is often the earliest sign of trouble, because sales are being made to customers who cannot or will not pay.

## Gearing

**Gearing** = non-current liabilities ÷ (equity + non-current liabilities) × 100. High gearing means a larger share of the financing is debt, so profit is more sensitive to interest rates and lenders have more influence. It is not automatically bad — debt is often cheaper than equity — but it raises risk.

## Interpreting, not just calculating

A ratio on its own means nothing. Use three comparisons:
1. **Last year** — the trend.
2. **Budget or target** — the plan.
3. **A comparable business or sector average** — the benchmark.

Then explain the cause and the action. "Receivable days rose from 38 to 57" is a calculation; "receivable days rose from 38 to 57, driven by two large customers now on 90-day terms, which has added roughly £60,000 to working capital; I recommend credit limits and a monthly aged debtor review" is analysis.

## Presenting results

- Lead with the answer, then the evidence.
- One page of summary, with workings behind it.
- Use a small number of clear charts, and label the axes.
- Say what you do not know and what would change your conclusion.
- Give a recommendation with an owner and a date.

Non-financial managers need the "so what", not the formula.`,
    misconceptions: [
      "Treating a high current ratio as proof of health without checking inventory and receivables quality.",
      "Comparing ratios between businesses of different sizes or accounting policies as though they were equivalent.",
      "Calculating a ratio and stopping there — the marks and the value are in the interpretation.",
    ],
    examTips: [
      "State the formula, show the figures, give the answer to one or two decimal places, then interpret.",
      "Use the phrase 'compared with' — an interpretation without a comparison is a description.",
      "For a recommendation, name the action and the effect on the ratio.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "State the ROCE formula.",
        back: "Operating profit ÷ (equity + non-current liabilities) × 100.",
        difficulty: "medium",
      },
      {
        front: "How is the quick ratio calculated and why does it exclude inventory?",
        back: "(Current assets − inventory) ÷ current liabilities. Inventory may take months to convert to cash, so it is not available to pay short-term debts.",
        difficulty: "medium",
      },
      {
        front: "Receivables are £48,000 and revenue is £292,000. Calculate receivable days.",
        back: "48,000 ÷ 292,000 × 365 = 60 days.",
        difficulty: "medium",
      },
      {
        front: "What does a gearing of 65% tell a lender?",
        back: "65% of long-term finance is debt, so the business is relatively highly geared: interest costs and covenant pressure are significant risks.",
        difficulty: "medium",
      },
      {
        front: "Name the three comparisons that give a ratio meaning.",
        back: "Prior year, budget or target, and a comparable business or sector average.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "hard",
        marks: 8,
        prompt:
          "Revenue £480,000; gross profit £168,000; operating profit £52,000; inventory £26,000; receivables £64,000; payables £38,000; current assets £118,000; current liabilities £74,000; equity £150,000; non-current liabilities £90,000; cost of sales £312,000. Calculate the gross margin, net margin, current ratio, quick ratio, receivable days and gearing, and comment on one strength and one weakness.",
        answer:
          "Gross margin = 168,000 ÷ 480,000 = 35%. Operating margin = 52,000 ÷ 480,000 = 10.8%. Current ratio = 118,000 ÷ 74,000 = 1.59. Quick ratio = (118,000 − 26,000) ÷ 74,000 = 1.24. Receivable days = 64,000 ÷ 480,000 × 365 = 48.7 days. Gearing = 90,000 ÷ (150,000 + 90,000) = 37.5%. Strength: liquidity is sound — a current ratio of 1.59 and a quick ratio of 1.24 mean short-term debts are covered even without selling stock. Weakness: receivable days of about 49 are slow for a business of this type, tying up roughly £64,000 of cash; tightening credit control would release cash and reduce the need for borrowing.",
        markPoints: [
          "Gross margin 35%",
          "Operating margin 10.8%",
          "Current ratio 1.59",
          "Quick ratio 1.24",
          "Receivable days ≈ 49",
          "Gearing 37.5%",
          "One supported strength",
          "One supported weakness with a consequence",
        ],
        explanation:
          "Marks are given for the calculation and for the sentence that explains what it means. Never leave a figure uninterpreted.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Assistant Accountant",
    ref: "AA 4 — Supporting tax and audit functions",
    title: "Providing support to tax and audit functions",
    summary:
      "Preparing VAT returns, basic corporation tax and payroll tax workings, and the schedules and evidence an auditor asks for.",
    minutes: 55,
    objectives: [
      "Calculate output VAT, input VAT and the amount payable or recoverable",
      "Explain the treatment of the main VAT categories and the records required",
      "Prepare a simple corporation tax computation from adjusted profit",
      "Prepare the schedules an auditor requests and explain the purpose of audit evidence",
      "Explain filing deadlines and the consequences of late submission",
    ],
    keyTerms: [
      "Output VAT",
      "Input VAT",
      "Standard-rated",
      "Zero-rated",
      "Exempt",
      "VAT return",
      "Corporation tax",
      "Capital allowances",
      "Audit evidence",
      "Sampling",
      "Permanent file",
    ],
    notes: `## VAT

VAT is charged on sales (**output VAT**) and reclaimed on purchases (**input VAT**). The return shows output VAT, input VAT and the difference: payable to HMRC or recoverable.

Worked example: standard-rated sales £40,000 at 20% = £8,000 output VAT. Standard-rated purchases £26,000 at 20% = £5,200 input VAT. VAT payable = £8,000 − £5,200 = £2,800.

Categories:
- **Standard-rated** (currently 20%) — most goods and services.
- **Reduced-rated** (5%) — for example domestic fuel.
- **Zero-rated** (0%) — for example most food, children's clothing, books. Still a taxable supply, so input VAT is recoverable and it must be reported.
- **Exempt** — for example some financial and medical services. No VAT charged, and input VAT relating to exempt supplies is generally not recoverable.
- **Outside the scope** — not a VAT supply at all.

Zero-rated and exempt are not the same, and confusing them is a common and expensive error. Records needed: sales invoices with VAT numbers, purchase invoices, credit notes, and a VAT account reconciling the return to the ledger. Returns and payment are due one month and seven days after the period end; late filing attracts penalties and interest.

## Corporation tax

The computation starts with accounting profit and adjusts for items HMRC does not allow or treats differently:
- add back disallowable expenses (depreciation, entertaining, fines and penalties);
- deduct capital allowances instead of depreciation;
- adjust for non-trading income taxed separately.

Worked example: accounting profit £120,000. Add back depreciation £15,000 and business entertaining £3,000 → £138,000. Deduct capital allowances £20,000 → taxable profit £118,000. Tax at the applicable rate for the year (rates depend on the company's profits and the year, so use those supplied in your assessment).

## Payroll taxes

Employers operate PAYE: they deduct income tax and employee National Insurance from pay, add employer National Insurance, and report in real time (RTI) on or before each pay day. Payments to HMRC are due by the 22nd of the following month (19th if paying by post). Errors must be corrected through an earlier year update or a supplementary return, not by adjusting the next month silently.

## Supporting the audit

An auditor needs **evidence** that figures are complete, accurate and exist. Typical requests:
- a trial balance and nominal ledger listing;
- bank reconciliations and statements for the whole period;
- aged receivables and payables listings, with the control account reconciliation;
- supplier statements and purchase invoices for a sample;
- inventory count sheets and valuation workings;
- fixed asset register and depreciation workings;
- payroll summaries reconciled to the ledger and to RTI submissions;
- minutes, contracts and correspondence for judgemental items.

Prepare schedules that **agree to the ledger**, are clearly referenced, and are supported by documents. An auditor's sample is not an accusation; it is a test of the control. Keep a **permanent file** of standing information (articles, leases, loan agreements, accounting policies) and a current file for the year's evidence, and respond to queries with the document, not an assurance.

## Why this matters to the business

Late or wrong returns cost money in penalties and interest, and occupy management time. More seriously, a pattern of errors damages credibility with HMRC and with lenders. Accuracy and timeliness are the whole job.`,
    misconceptions: [
      "Treating zero-rated supplies as exempt and losing recoverable input VAT.",
      "Deducting depreciation in a tax computation instead of adding it back and claiming capital allowances.",
      "Assuming the auditor's sample is a full check of the ledger — it is a test, and the control must work every month.",
      "Adjusting a previous period's payroll error by netting it off the next month.",
    ],
    examTips: [
      "For VAT questions, label output and input clearly and state payable or repayable.",
      "In a tax computation, use a column layout and annotate each adjustment with a reason.",
      "For audit support, name the schedule, what it proves and what it is reconciled to.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Standard-rated sales £40,000, standard-rated purchases £26,000, both at 20%. What VAT is payable?",
        back: "Output £8,000 − input £5,200 = £2,800 payable.",
        difficulty: "medium",
      },
      {
        front: "Distinguish zero-rated from exempt supplies.",
        back: "Zero-rated supplies are taxable at 0%, so input VAT is recoverable. Exempt supplies carry no VAT and related input VAT is generally not recoverable.",
        difficulty: "medium",
      },
      {
        front: "Which two items are commonly added back to accounting profit in a corporation tax computation?",
        back: "Depreciation and disallowable expenses such as business entertaining, fines and penalties.",
        difficulty: "easy",
      },
      {
        front: "When is a VAT return and payment normally due?",
        back: "One month and seven days after the end of the VAT period.",
        difficulty: "easy",
      },
      {
        front: "Why does an auditor ask for the aged receivables listing and the control account reconciliation?",
        back: "To test that receivables exist, are valued properly and agree to the ledger — evidence of completeness and accuracy.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 5,
        prompt:
          "A business makes standard-rated sales of £62,000, zero-rated sales of £18,000, standard-rated purchases of £41,000 and has an exempt rental income of £5,000. All figures exclude VAT and VAT is 20%. Calculate the VAT payable or recoverable.",
        answer:
          "Output VAT is charged on standard-rated sales only: £62,000 × 20% = £12,400. Zero-rated sales carry no output VAT. Input VAT on standard-rated purchases = £41,000 × 20% = £8,200. VAT payable = £12,400 − £8,200 = £4,200. The exempt rental income creates no VAT and, if it were significant, would restrict the recovery of input VAT under the partial exemption rules.",
        markPoints: [
          "Output VAT £12,400 on standard-rated sales only",
          "Zero-rated sales produce no output VAT",
          "Input VAT £8,200",
          "VAT payable £4,200",
          "Mentions partial exemption effect of exempt income",
        ],
        explanation:
          "The zero-rated line is a distractor: it produces no output VAT but the purchases behind it would still allow recovery.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Assistant Accountant",
    ref: "AA 5 — Preparing computations for payroll",
    title: "Preparing computations for payroll",
    summary:
      "Gross to net pay: PAYE income tax, National Insurance, pension contributions, statutory payments and the payroll journal.",
    minutes: 55,
    objectives: [
      "Calculate gross pay including overtime and bonuses",
      "Apply the PAYE tax bands to taxable pay",
      "Calculate employee and employer National Insurance",
      "Explain statutory payments and pension auto-enrolment",
      "Prepare the payroll journal and explain RTI reporting",
    ],
    keyTerms: [
      "Gross pay",
      "Net pay",
      "PAYE",
      "Personal allowance",
      "Tax band",
      "National Insurance",
      "Auto-enrolment",
      "Statutory sick pay",
      "Statutory maternity pay",
      "RTI",
      "Deductions",
    ],
    notes: `## From gross to net

**Gross pay** is total earnings for the period: basic, overtime, bonus, commission, shift allowance. **Net pay** is what reaches the employee after deductions.

Deductions: income tax (PAYE), employee National Insurance, pension contribution, student loan, and any authorised deductions such as a salary sacrifice scheme or a court order.

## PAYE income tax

Tax is calculated on **taxable pay** = gross pay − the employee's tax-free allowance (applied cumulatively across the year). The taxable amount is then taxed in bands: a basic rate band, a higher rate band and an additional rate band. Rates, bands and the personal allowance change, so use the figures supplied in your assessment.

Worked example using illustrative figures: monthly gross £3,200; annual equivalent £38,400; personal allowance £12,570 → taxable £25,830, all within the basic rate band → tax £25,830 × 20% = £5,166 a year, or £430.50 a month.

## National Insurance

Employee contributions are charged on earnings above a monthly threshold, at the main rate up to an upper limit and a lower rate above it. The employer pays a separate contribution on earnings above the secondary threshold, at the employer rate, and this is a real cost to the business that must be budgeted.

Worked example (illustrative): employee earnings £3,200 a month, threshold £1,048, main rate 8% → £2,152 × 8% = £172.16.

## Pensions

Under **auto-enrolment**, eligible employees are enrolled into a workplace pension and contribute a minimum percentage of qualifying earnings, with the employer adding a minimum contribution. Employees may opt out, and must be re-enrolled periodically. Pension contributions deducted under a net pay arrangement reduce taxable pay; under relief at source the provider claims the basic rate relief.

## Statutory payments

- **Statutory sick pay** — paid by the employer for qualifying days after the waiting days, subject to earnings thresholds, with records of absence.
- **Statutory maternity, paternity, adoption and shared parental pay** — paid for set periods at statutory rates, with eligibility conditions and notice requirements. Some small employers can reclaim part of the cost.

Statutory payments are not discretionary: getting them wrong creates a liability and an employee relations problem.

## The payroll journal

Payroll must reach the ledger:
- Debit wages and salaries (gross pay, plus employer NI and employer pension)
- Credit net pay (to wages control / bank)
- Credit PAYE and NI payable
- Credit pension payable

At payment: debit PAYE and NI payable, credit bank. The PAYE liability must agree to the RTI submission — a reconciliation that catches most payroll errors before HMRC does.

## RTI and deadlines

A Full Payment Submission is sent on or before each pay day; an Employer Payment Summary where no payment is due. HMRC payments are due by the 22nd of the following month (19th by post). Late filing and late payment both attract penalties, and repeated errors can trigger an HMRC review.

## Records and confidentiality

Keep payroll records for the period required by law, restrict access to pay data, and never discuss an individual's pay outside those who need it. A payroll administrator sees the most sensitive data in the business.`,
    misconceptions: [
      "Deducting tax from gross pay without applying the tax-free allowance first.",
      "Forgetting that employer National Insurance is a cost to the business, not a deduction from the employee.",
      "Treating statutory sick pay as discretionary.",
      "Assuming an opt-out from the pension scheme is permanent.",
    ],
    examTips: [
      "Show the deduction ladder: gross → taxable pay → tax → NI → pension → net. Each step earns a mark.",
      "State the rates you are using before you calculate, so the method is visible.",
      "For journal questions, give the debit and the credit with the amount on each line.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Define gross pay and net pay.",
        back: "Gross pay is total earnings before deductions; net pay is the amount paid to the employee after tax, National Insurance, pension and other deductions.",
        difficulty: "easy",
      },
      {
        front: "Who pays employer National Insurance, and is it a deduction from pay?",
        back: "The employer pays it as an additional cost; it is not deducted from the employee's gross pay.",
        difficulty: "easy",
      },
      {
        front: "What does auto-enrolment require of an employer?",
        back: "To enrol eligible employees into a workplace pension and contribute a minimum percentage of qualifying earnings, with periodic re-enrolment.",
        difficulty: "medium",
      },
      {
        front: "Give the double entry to record a payroll in the ledger.",
        back: "Debit wages and salaries (gross plus employer NI and pension); credit net pay, PAYE/NI payable and pension payable.",
        difficulty: "medium",
      },
      {
        front: "When must an FPS be submitted?",
        back: "On or before each pay day.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 6,
        prompt:
          "An employee earns a gross monthly salary of £2,900 plus £300 overtime. Using a personal allowance of £12,570 a year, a basic rate of 20%, an employee NI threshold of £1,048 a month at 8% and a 5% employee pension on gross pay, calculate net pay for the month.",
        answer:
          "Gross pay = £3,200. Annual equivalent = £38,400; taxable = 38,400 − 12,570 = £25,830; all within the basic rate band, so annual tax = £5,166 and monthly PAYE = £430.50. Employee NI = (£3,200 − £1,048) × 8% = £2,152 × 8% = £172.16. Pension = 5% × £3,200 = £160.00. Net pay = 3,200 − 430.50 − 172.16 − 160.00 = £2,437.34.",
        markPoints: [
          "Gross pay £3,200",
          "Taxable pay calculated after the allowance",
          "PAYE £430.50",
          "NI £172.16",
          "Pension £160.00",
          "Net pay £2,437.34",
        ],
        explanation:
          "Work down the ladder in order and keep two decimal places. NI is charged on gross pay, not on taxable pay.",
        ao: "AO2",
      },
      {
        type: "short_answer",
        difficulty: "medium",
        marks: 4,
        prompt: "Explain why the PAYE and National Insurance liability in the ledger must be reconciled to the RTI submission each month.",
        answer:
          "The RTI submission tells HMRC what was paid and deducted, and the ledger records what the business believes it owes; if the two disagree, the payment to HMRC will either underpay (creating penalties and interest) or overpay (tying up cash). A monthly reconciliation catches a leaver left on the payroll, a wrong tax code, a missed statutory payment or a journal posted twice, while the detail is still available and correctable.",
        markPoints: [
          "RTI states the liability reported to HMRC",
          "Ledger states what the business owes",
          "Disagreement causes under or overpayment",
          "Reconciliation catches specific errors while correctable",
        ],
        explanation: "Link the reconciliation to the errors it catches — that is the commercial reason for it.",
        ao: "AO3",
      },
    ],
  },
];