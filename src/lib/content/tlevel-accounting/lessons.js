/**
 * Ascend lessons — T Level Accounting (Pearson 610/0007/9).
 * Examined core financial accounting, plus the Assistant Accountant specialism
 * topics where worked calculations carry the teaching.
 */
export const accountingLessons = {
  "AA 5 — Preparing computations for payroll": [
    {
      key: "l1",
      title: "From gross pay to net pay, and the records behind it",
      objective:
        "Calculate gross pay for hourly and salaried staff, apply the main statutory deductions in the correct order, and explain the records and deadlines an employer must meet.",
      minutes: 20,
      understand: `## Gross pay

| Basis | Calculation |
| --- | --- |
| Hourly | Hours worked × rate; overtime at the contractual or statutory premium |
| Salaried | Annual salary ÷ periods per year (12 monthly, 52 weekly) |
| Commission or bonus | Agreed percentage or amount, added to the period's pay |

**Gross pay** is everything earned before deductions. **Net pay** — take-home — is what remains after statutory and voluntary deductions.

## The deductions, in order

1. **Income tax (PAYE)** — calculated on taxable pay using the employee's tax code, which reflects their personal allowance. A code of 1257L on a monthly payroll gives roughly £1,047.50 of tax-free pay each month.
2. **National Insurance** — employee contributions above the primary threshold, at the rate for their category. Employer contributions are an additional cost to the business, not a deduction from the employee.
3. **Pension** — the employee's contribution, plus the employer's own contribution, which is a business cost.
4. **Voluntary and court-ordered deductions** — student loan, cycle to work, attachment of earnings. Deductions must be lawful or agreed in writing.

**Net pay = gross pay − total deductions.**

## What the employer must do

- Pay at least the national minimum wage for the employee's age band.
- Give a payslip showing gross pay and each deduction.
- Report to HMRC on or before each payday (Real Time Information) and pay over PAYE and NI by the 22nd of the following month (19th if paid by post).
- Keep payroll records — pay, deductions, tax codes, absence and hours — normally for three years after the tax year.
- Auto-enrol eligible staff into a pension and pay the employer contribution.

## Common misunderstandings

- Deducting tax before NI or the other way round and arriving at the wrong net figure — follow the payroll software's order and show each line.
- Treating employer NI and pension as employee deductions. They are additional employer costs.
- Making a deduction the employee never agreed to, which is unlawful even if the employee "does not mind".`,
      example: `## Example: a monthly payroll calculation

**Scenario.** An employee earns £2,400 gross in the month, has tax code 1257L, pays 5% pension on gross pay, and has a £60 student loan deduction. Employee NI is £151.30 for the month (figures are illustrative).

**Step 1 — Taxable pay.** Monthly allowance 12,570 ÷ 12 = £1,047.50. Taxable pay = 2,400 − 1,047.50 = £1,352.50. At 20% basic rate, PAYE = **£270.50**.

**Step 2 — Pension.** 5% of £2,400 = **£120.00** employee contribution. The employer also contributes, for example 3% = £72.00, as a separate business cost.

**Step 3 — Deductions total.** 270.50 + 151.30 + 120.00 + 60.00 = **£601.80**.

**Step 4 — Net pay.** 2,400.00 − 601.80 = **£1,798.20**.

**Employer's total cost.** Gross pay £2,400 + employer NI + employer pension £72 = more than the gross figure. This is why headcount costs exceed the salaries in the budget.

**Judgement point.** Show every line. An examiner awards marks for the order and the labels, and the employer-cost line is the one most students omit.`,
      practise: `## Activity 1 — Compute net pay

An employee earns £3,000 gross. PAYE £420, employee NI £214, pension 4% of gross, and a £40 season ticket loan repayment.

Calculate the pension deduction, total deductions and net pay, and state two employer costs not shown in the deductions.

**Model answer**

- Pension: 4% × 3,000 = **£120**.
- Total deductions: 420 + 214 + 120 + 40 = **£794**.
- Net pay: 3,000 − 794 = **£2,206**.
- Employer costs not in the deductions: employer National Insurance and the employer pension contribution — both are paid by the business on top of gross pay.

## Activity 2 — Records and deadlines

Explain what the employer must report and by when, and why the payroll records matter. (4 marks)

**Model answer**

- Report the payroll to HMRC on or before each payday under Real Time Information, and pay over PAYE and NI by the 22nd of the following month.
- Keep records of pay, deductions, tax codes and hours for at least three years after the tax year, because HMRC can check compliance and the employer must be able to evidence every deduction.
- Deductions must be lawful or agreed in writing, so the agreement itself is part of the record.
- The reasoning: the records are the evidence that the correct amount was paid to the employee, to HMRC and to the pension scheme — and an unexplained deduction is both a legal and a reputational risk.`,
      check: [
        {
          prompt: "Which is not a statutory deduction from pay?",
          options: ["PAYE income tax", "Employee National Insurance", "Employer pension contribution", "Student loan repayment"],
          answer: "Employer pension contribution",
          feedback:
            "The employer contribution is an additional business cost, not money taken from the employee's pay. PAYE, NI and student loans are deducted from gross pay.",
        },
        {
          prompt: "Gross pay £2,000, deductions £480. What is net pay, and what does it represent?",
          options: [
            "£1,520 — the amount the employee receives",
            "£2,480 — the total cost to the employer",
            "£480 — the amount paid to HMRC",
            "£1,520 — the taxable pay",
          ],
          answer: "£1,520 — the amount the employee receives",
          feedback:
            "Net pay is gross pay less all deductions, and it is what reaches the employee. It is not the employer's cost, which also includes employer NI and pension.",
        },
      ],
      recap: [
        "Gross pay is earnings before deductions; net pay is what the employee receives.",
        "Order: PAYE, National Insurance, pension, then voluntary or court-ordered deductions.",
        "Employer NI and employer pension are extra business costs, not employee deductions.",
        "Report to HMRC on or before payday and pay over PAYE and NI by the 22nd of the following month.",
      ],
    },
  ],

  "Core 9 — Fundamentals of financial accounting": [
    {
      key: "l1",
      title: "Double entry: how a transaction becomes two entries",
      objective:
        "Apply the debit and credit rules to record common transactions, explain why every transaction affects two accounts, and state the purpose of a trial balance.",
      minutes: 20,
      understand: `## The accounting equation underpins everything

**Assets = Capital + Liabilities.** Assets are what the business owns or is owed; liabilities are what it owes; capital is the owner's stake. Every transaction keeps this equation true, which is why it must be recorded twice — once where value goes, once where it comes from.

## Debit and credit

A **debit (Dr)** is the left side of an account; a **credit (Cr)** is the right side. These are not "good" and "bad" — they are directions.

| Account type | Increases with | Decreases with |
| --- | --- | --- |
| Assets (bank, inventory, equipment, receivables) | Debit | Credit |
| Expenses (rent, wages, purchases) | Debit | Credit |
| Liabilities (payables, loans) | Credit | Debit |
| Income (sales, interest received) | Credit | Debit |
| Capital | Credit | Debit |

The practical rule: **debits go to where value is going, credits to where it came from.** A business buys £2,000 of equipment for cash — equipment increases (debit equipment £2,000), cash decreases (credit bank £2,000).

## Worked transactions

| Transaction | Debit | Credit | Amount |
| --- | --- | --- | --- |
| Buy equipment for cash | Equipment | Bank | £2,000 |
| Sell goods on credit | Receivables | Sales | £1,500 |
| Pay rent by bank transfer | Rent expense | Bank | £600 |
| Buy inventory on credit | Purchases | Payables | £900 |
| Customer pays their account | Bank | Receivables | £1,500 |

Note the fourth and fifth lines: buying on credit creates a payable; the customer paying later clears the receivable. Neither is a sale at the moment cash moves — that is why profit and cash differ.

## Why the trial balance works

If every transaction has equal debits and credits, the total of all debit balances must equal the total of all credit balances. A **trial balance** lists every account balance at a date and proves that arithmetic. It does not prove the records are correct — several types of error leave it in balance — which is the subject of the next lesson.

## Common misunderstandings

- **Debit is not "money out".** A debit to bank increases the bank balance when money comes in.
- **"Purchases" is not all buying.** In accounting, purchases means goods bought for resale; buying a van is a non-current asset, not a purchase.
- **Receivables and payables are not expenses.** They are amounts owed to and by the business.`,
      example: `## Example: five transactions, ten entries

**Scenario.** A sole trader starts a business with £10,000 of their own money, then: buys equipment for £3,000 cash; buys inventory on credit £1,200; sells goods on credit for £2,000; pays £400 rent by bank.

**Step 1 — Owner's capital.** Dr Bank £10,000 / Cr Capital £10,000. The bank asset increases; the owner's stake increases.

**Step 2 — Equipment.** Dr Equipment £3,000 / Cr Bank £3,000. Bank falls to £7,000; a non-current asset is recognised.

**Step 3 — Inventory on credit.** Dr Purchases £1,200 / Cr Payables £1,200. Cost is recorded when the goods are bought, not when the supplier is paid.

**Step 4 — Sale on credit.** Dr Receivables £2,000 / Cr Sales £2,000. Revenue is recognised when the sale is made, even though no cash has moved.

**Step 5 — Rent.** Dr Rent £400 / Cr Bank £400. Bank is now £6,600.

**Checking the arithmetic.**

| Account | Debit | Credit |
| --- | --- | --- |
| Bank | £10,000 | £3,400 |
| Capital | | £10,000 |
| Equipment | £3,000 | |
| Purchases | £1,200 | |
| Payables | | £1,200 |
| Receivables | £2,000 | |
| Sales | | £2,000 |
| Rent | £400 | |
| **Totals** | **£16,600** | **£16,600** |

**What this proves.** The entries balance, and the ledger tells a story: the business has £6,600 cash, is owed £2,000, owes £1,200, and has made £800 gross profit before rent. It also shows why a profitable sale on credit does not appear in the bank.`,
      practise: `## Activity 1 — Record the entries

Write the double entry for each transaction, stating debit and credit accounts and amounts.

1. Pay £250 for advertising by bank transfer.
2. Buy a delivery van for £12,000 on a loan.
3. Receive £800 from a credit customer.
4. Pay a supplier £1,200.

**Model answer**

1. Dr Advertising expense £250 / Cr Bank £250 — an expense is incurred and cash leaves.
2. Dr Motor vehicles £12,000 / Cr Loan £12,000 — a non-current asset is acquired and a liability created. There is no expense at purchase; the cost is spread through depreciation over its useful life.
3. Dr Bank £800 / Cr Receivables £800 — cash arrives and the amount owed by the customer is cleared. No sale is recorded, because the sale was recorded when the invoice was raised.
4. Dr Payables £1,200 / Cr Bank £1,200 — the liability is reduced as cash leaves.

## Activity 2 — Explain the difference

A business made sales of £40,000 in its first month but its bank balance fell. Explain how this is possible, using double entry. (4 marks)

**Model answer**

- Sales are credited when the sale is made, with the debit going to receivables if the customer has not yet paid, so revenue can be high while cash is unchanged.
- Cash falls if payments exceed receipts in the month — for example buying inventory, paying a deposit on equipment, or paying suppliers for earlier purchases.
- Purchases of inventory are recorded as an asset or expense at the time of buying, not when the supplier is paid, so payment timing and profit are independent.
- The trial balance still agrees in both cases, which shows that a balanced ledger says nothing about liquidity: profit and cash are different measures.`,
      check: [
        {
          prompt: "A business buys inventory on credit for £900. What is the correct double entry?",
          options: [
            "Dr Bank £900 / Cr Purchases £900",
            "Dr Purchases £900 / Cr Payables £900",
            "Dr Payables £900 / Cr Purchases £900",
            "Dr Inventory £900 / Cr Bank £900",
          ],
          answer: "Dr Purchases £900 / Cr Payables £900",
          feedback:
            "The purchase is an expense (debit) and the amount owed to the supplier is a liability (credit). Nothing has left the bank yet, so no bank entry arises.",
        },
        {
          prompt: "Which statement about a debit is correct?",
          options: [
            "A debit always reduces a bank balance",
            "A debit increases an asset and increases an expense",
            "A debit increases income",
            "A debit is recorded on the right of an account",
          ],
          answer: "A debit increases an asset and increases an expense",
          feedback:
            "Debits increase assets and expenses and are recorded on the left. A debit to bank increases it when money is received, and income increases with a credit.",
        },
        {
          prompt: "What does a trial balance actually prove?",
          options: [
            "That the accounts are free from error",
            "That total debit balances equal total credit balances",
            "That the business is profitable",
            "That all transactions have been recorded",
          ],
          answer: "That total debit balances equal total credit balances",
          feedback:
            "It proves arithmetic equality only. Errors of principle, omission and commission all leave the trial balance in agreement, and it says nothing about profit.",
        },
      ],
      recap: [
        "Assets = Capital + Liabilities; every transaction keeps it true by being recorded twice.",
        "Debits increase assets and expenses; credits increase liabilities, income and capital.",
        "Revenue is recorded when the sale is made, not when the customer pays.",
        "A trial balance proves the arithmetic, not the accuracy of the records.",
      ],
    },
  ],

  "AA 1 — Producing and analysing a trial balance": [
    {
      key: "l1",
      title: "Trial balance errors, the suspense account and corrections",
      objective:
        "Distinguish errors that leave the trial balance in agreement from those that do not, use a suspense account for a difference, and journal the correction for a given error.",
      minutes: 20,
      understand: `## Two families of error

Some errors break the trial balance; most do not. Knowing which is which is the assessed skill.

**Errors that do NOT affect the trial balance** (both sides still agree):

| Error | What happened | Example |
| --- | --- | --- |
| Omission | A transaction was left out entirely | An invoice never recorded at all |
| Commission | Right class of account, wrong account within it | Sale to A posted to B's receivable account |
| Principle | Wrong class of account | Van purchase debited to motor expenses instead of motor vehicles |
| Original entry | Wrong amount used consistently in both entries | Invoice £540 recorded as £450 in both accounts |
| Reversal | Debit and credit entered the wrong way round | Sale credited to receivables, debited to sales |
| Compensating | Two errors cancel each other | £100 overcast in sales, £100 undercast in purchases |

**Errors that DO affect the trial balance** (a difference arises):

- A **single entry** — one side posted, the other missed.
- An **addition or casting error** in a day book or account.
- A **transposition or extraction error** — £2,340 written as £2,430 on one side only, or a balance copied wrongly to the trial balance.

## The suspense account

When the trial balance does not agree, the difference is entered in a **suspense account** so the trial balance can be completed while the cause is found. If debits are £48,910 and credits £49,000, credits exceed debits by £90, so a **debit of £90** is entered in the suspense account.

When the error is found, the correction clears suspense:

**Sales day book overcast by £90** → too much credited to sales → Dr Sales £90 / Cr Suspense £90.

Suspense must end at nil. A residual suspense balance means an error is still unlocated, and accounts cannot be finalised on that basis.

## Method for any correction

1. State what was actually recorded.
2. State what should have been recorded.
3. Post the **difference** — the correction, not the whole transaction again.
4. If a trial balance difference existed, clear suspense by the same amount.

## Common misunderstandings

- Correcting an error by reversing the whole transaction, which doubles the work and can create a new error.
- Assuming an error of principle is acceptable because "the profit is the same" — it misstates assets and expenses, and the statement of financial position is wrong.
- Leaving suspense open at year end because the difference is small.`,
      example: `## Example: a £90 difference

**Scenario.** A trainee prepares the trial balance: debit column £48,910, credit column £49,000. The difference is £90, credits higher.

**Step 1 — Open suspense.** A debit of £90 is entered in the suspense account so the trial balance agrees at £49,000 each side.

**Step 2 — Investigate.** The sales day book total is recast: the individual invoices total £18,610, but £18,700 was posted. The day book was overcast by £90.

**Step 3 — Correct.** Sales have been credited £90 too much, so the correction is **Dr Sales £90 / Cr Suspense £90**. Suspense is now nil.

**Step 4 — Consider the effect.** Profit was overstated by £90, and receivables were correctly stated (the individual customer accounts were right; only the total posted was wrong). Correcting sales reduces profit by £90.

**A second case, for contrast.** A £540 invoice was recorded as £450 in both the sales account and the customer's account. The trial balance still agrees — both sides are equally wrong — so there is no suspense entry. The correction is **Dr Receivables £90 / Cr Sales £90**, and profit was understated by £90.

**Judgement point.** The two cases produce the same correction to sales but different treatments of suspense, and only the second leaves receivables wrong. Saying which accounts are affected, and in which direction, is what earns the marks.`,
      practise: `## Activity 1 — Classify the error

For each error, state the type and whether the trial balance still agrees.

1. A £2,340 credit sale was entered as £2,430 in the sales account only.
2. A computer purchase was debited to office expenses.
3. A sale to J. Patel was posted to J. Patil's account.
4. A purchase invoice was not recorded at all.

**Model answer**

1. Transposition error affecting one side only — the trial balance will **not** agree, because the sales credit differs from the receivable debit by £90. Suspense is needed.
2. Error of principle — the trial balance **agrees**, but a non-current asset has been treated as an expense, so profit is understated and assets understated.
3. Error of commission — the trial balance **agrees** (the right class of account, wrong personal account), but J. Patel's account is overstated and J. Patil's understated. The correction is Dr J. Patel / Cr J. Patil.
4. Error of omission — the trial balance **agrees** because nothing was recorded on either side, but both sales and receivables are understated.

## Activity 2 — Journal the correction

The purchases day book was undercast by £150. The trial balance showed debits of £61,250 and credits of £61,100. Show the suspense entry and the correction, and state the effect on profit. (4 marks)

**Model answer**

- Debits exceed credits by £150, so a **credit of £150** is entered in the suspense account to make the trial balance agree at £61,250.
- Purchases were understated by £150, so the correction is **Dr Purchases £150 / Cr Suspense £150**, clearing suspense to nil.
- Effect on profit: purchases increase by £150, so gross profit and net profit fall by £150. If the goods are still in inventory, the closing inventory valuation would also need checking, because the undercast affects the cost of goods sold calculation rather than the value of stock on hand.
- The reasoning to state: the day book total was wrong, not the individual invoices, so the supplier accounts are correct and only the purchases account needs correcting.`,
      check: [
        {
          prompt: "Which error causes the trial balance to disagree?",
          options: [
            "An error of principle",
            "A sale recorded in the wrong customer's account",
            "A transaction recorded twice in one account only",
            "An invoice recorded at the wrong amount in both entries",
          ],
          answer: "A transaction recorded twice in one account only",
          feedback:
            "Duplicating one side creates a one-sided difference, so the trial balance will not agree. Errors of principle, commission and original entry affect both sides equally and leave it balanced.",
        },
        {
          prompt: "Debits total £30,400 and credits £30,000. What entry is needed in the suspense account?",
          options: [
            "Debit £400",
            "Credit £400",
            "Debit £800",
            "No entry is needed",
          ],
          answer: "Credit £400",
          feedback:
            "Debits exceed credits, so a credit of £400 in suspense brings the two sides to £30,400. The suspense account is then cleared when the cause is found.",
        },
        {
          prompt: "A business buys a van and debits motor expenses. What is the effect?",
          options: [
            "Assets and profit are both overstated",
            "Profit is understated and assets are understated",
            "Profit is overstated and assets are overstated",
            "There is no effect on the financial statements",
          ],
          answer: "Profit is understated and assets are understated",
          feedback:
            "The cost was treated as an expense, reducing profit, instead of being capitalised as a non-current asset. The trial balance still agrees, which is why the error survives until the accounts are reviewed.",
        },
      ],
      recap: [
        "Most errors leave the trial balance in agreement; only one-sided errors create a difference.",
        "A trial balance difference is parked in a suspense account and cleared when the cause is found.",
        "Correct by posting the difference, not by reversing the whole transaction.",
        "Suspense must end at nil before accounts are finalised.",
      ],
    },
  ],

  "AA 2 — Preparing primary financial statements": [
    {
      key: "l1",
      title: "From trial balance to statement of profit or loss and financial position",
      objective:
        "Calculate cost of sales and profit from a trial balance, and present a statement of financial position that balances, using the correct headings.",
      minutes: 22,
      understand: `## The statement of profit or loss

The structure, in order:

| Line | How it is calculated |
| --- | --- |
| Revenue | Sales for the period, net of VAT and returns |
| Cost of sales | Opening inventory + purchases − closing inventory |
| **Gross profit** | Revenue − cost of sales |
| Expenses | Administration, distribution and selling costs |
| **Operating profit** | Gross profit − expenses |
| Finance costs | Interest payable |
| **Profit before tax** | Operating profit − finance costs |
| Tax | Corporation tax charge for the period |
| **Profit for the year** | Profit before tax − tax |

Cost of sales is the line students most often get wrong. It adjusts purchases for the inventory the business already held and the inventory still on hand: you only charge to this period the cost of goods actually sold.

## The statement of financial position

| Section | Contents |
| --- | --- |
| Non-current assets | Property, equipment, vehicles, less accumulated depreciation |
| Current assets | Inventory, receivables, bank and cash |
| Current liabilities | Payables, bank overdraft, tax due, accruals |
| Non-current liabilities | Loans repayable after more than a year |
| Equity | Capital, retained profit for the year |

The test of a correct statement is that **total assets − total liabilities = equity**. If it does not balance, the error is usually a misclassified item or a missing adjustment, not an arithmetic slip.

## Adjustments that change the numbers

- **Accruals** — an expense incurred but not yet invoiced is added to the expense and shown as a current liability.
- **Prepayments** — an expense paid in advance is removed from this period's expense and shown as a current asset.
- **Depreciation** — the cost of a non-current asset spread over its useful life; it reduces the asset's carrying value and is charged to profit.
- **Closing inventory** — valued at the lower of cost and net realisable value.

Each adjustment does two things: it changes profit and it changes the statement of financial position. That dual effect is why the two statements must be prepared together.`,
      example: `## Example: a complete set from a trial balance

**Scenario.** Extract figures for the year: revenue £250,000; opening inventory £20,000; purchases £150,000; closing inventory £25,000; expenses £70,000.

**Step 1 — Cost of sales.** 20,000 + 150,000 − 25,000 = **£145,000**.

**Step 2 — Gross profit.** 250,000 − 145,000 = **£105,000** (42.0% of revenue).

**Step 3 — Operating profit.** 105,000 − 70,000 = **£35,000** (14.0%).

**Statement of financial position at the same date:**

| Item | £ |
| --- | --- |
| Non-current assets | 180,000 |
| Inventory | 25,000 |
| Receivables | 40,000 |
| Bank | 10,000 |
| **Total assets** | **255,000** |
| Current liabilities | (55,000) |
| **Net current assets** | **20,000** |
| Non-current liabilities | (60,000) |
| **Net assets** | **140,000** |
| Equity (capital and retained profit) | **140,000** |

**Working check.** Total assets 180,000 + 25,000 + 40,000 + 10,000 = 255,000. Less current liabilities 55,000 = 200,000. Less non-current liabilities 60,000 = 140,000, which equals equity. The statement balances.

**Why the closing inventory matters twice.** It reduces cost of sales (raising gross profit by £25,000) and it appears as a current asset. Entering it once only is the classic error, and it is why an inventory mistake unbalances the statement of financial position.

**Presentation points.** Show workings, label the period, and keep the headings — an examiner looking for "gross profit" will not search a list of unlabelled numbers.`,
      practise: `## Activity 1 — Calculate the missing figures

Revenue £180,000; opening inventory £12,000; purchases £96,000; closing inventory £15,000; expenses £48,000.

Calculate cost of sales, gross profit, gross margin and operating profit.

**Model answer**

- Cost of sales: 12,000 + 96,000 − 15,000 = **£93,000**.
- Gross profit: 180,000 − 93,000 = **£87,000**.
- Gross margin: 87,000 ÷ 180,000 × 100 = **48.3%**.
- Operating profit: 87,000 − 48,000 = **£39,000**, a net margin of 21.7%.
- Show the cost of sales working in full: an examiner awards method marks for the adjustment even where the final figure is wrong, and the adjustment is the part that shows understanding.

## Activity 2 — Correct the statement

A student's statement of financial position shows total assets £300,000, current liabilities £40,000, non-current liabilities £50,000 and equity £250,000. Explain why it cannot be right and identify the likely error. (4 marks)

**Model answer**

- Net assets should be 300,000 − 40,000 − 50,000 = **£210,000**, but equity is stated as £250,000, so the statement does not balance by £40,000.
- The most likely error is that current liabilities have been omitted from the net assets calculation, leaving equity equal to total assets less only the non-current liability — a difference equal to the current liabilities, which is exactly the £40,000 gap.
- A second possibility is that an adjustment affecting equity has not been made: profit for the year not transferred to retained earnings, or a prepayment or accrual omitted from both statements.
- The method to state: recalculate net assets independently, compare with equity, and treat the difference as a clue to the missing item rather than as an arithmetic slip.`,
      check: [
        {
          prompt: "Opening inventory £8,000, purchases £60,000, closing inventory £10,000. What is cost of sales?",
          options: ["£58,000", "£62,000", "£68,000", "£78,000"],
          answer: "£58,000",
          feedback:
            "8,000 + 60,000 − 10,000 = £58,000. Adding closing inventory instead of deducting it gives £78,000, which is the commonest error.",
        },
        {
          prompt: "Where does a prepayment appear in the financial statements?",
          options: [
            "As an expense in the statement of profit or loss",
            "As a current asset in the statement of financial position",
            "As a current liability",
            "As a reduction of revenue",
          ],
          answer: "As a current asset in the statement of financial position",
          feedback:
            "The business has paid for something it has not yet consumed, so it owns a benefit — a current asset. The expense is removed from this period and charged when the benefit is used.",
        },
        {
          prompt: "What is the final check that a statement of financial position is correct?",
          options: [
            "Gross profit equals revenue less cost of sales",
            "Total assets less total liabilities equals equity",
            "Current assets exceed current liabilities",
            "The bank balance is positive",
          ],
          answer: "Total assets less total liabilities equals equity",
          feedback:
            "The statement must balance to equity. A positive bank balance is not required, and a current ratio above 1 is desirable but not a proof of accuracy.",
        },
      ],
      recap: [
        "Cost of sales = opening inventory + purchases − closing inventory.",
        "Gross profit → operating profit → profit before tax → profit for the year.",
        "Assets − liabilities = equity; if it does not balance, look for a missing adjustment or misclassification.",
        "Every adjustment has two effects: one on profit, one on the statement of financial position.",
      ],
    },
  ],

  "AA 3 — Analysing business performance": [
    {
      key: "l1",
      title: "Calculating and interpreting the ratios that matter",
      objective:
        "Calculate profitability, efficiency and liquidity ratios from given figures, and explain what each one shows and what would cause it to move.",
      minutes: 21,
      understand: `## Four groups of ratios

| Ratio | Formula | What it shows |
| --- | --- | --- |
| Gross margin | Gross profit ÷ revenue × 100 | Mark-up achieved after direct cost |
| Net margin | Operating profit ÷ revenue × 100 | Profit after all operating costs |
| ROCE | Operating profit ÷ (equity + non-current liabilities) × 100 | Return earned on long-term funds |
| Current ratio | Current assets ÷ current liabilities | Ability to meet short-term debts |
| Receivables days | Receivables ÷ revenue × 365 | How long customers take to pay |

Ratios are only meaningful in comparison: against the prior year, against a budget, or against the industry. A 6% net margin is neither good nor bad on its own.

## Worked calculation

Using revenue £250,000, gross profit £105,000, operating profit £35,000, equity £140,000, non-current liabilities £60,000, current assets £75,000 and current liabilities £55,000:

| Ratio | Working | Result |
| --- | --- | --- |
| Gross margin | 105,000 ÷ 250,000 × 100 | 42.0% |
| Net margin | 35,000 ÷ 250,000 × 100 | 14.0% |
| ROCE | 35,000 ÷ 200,000 × 100 | 17.5% |
| Current ratio | 75,000 ÷ 55,000 | 1.36 : 1 |
| Receivables days | 40,000 ÷ 250,000 × 365 | 58.4 days |

## Reading the pattern

- **Falling gross margin, stable net margin** — direct costs are rising or prices are being discounted, but overheads are controlled.
- **Stable gross margin, falling net margin** — overheads are growing faster than sales.
- **Falling ROCE** — either profit has fallen or more capital has been employed without a matching return.
- **Current ratio below 1** — current liabilities exceed current assets, which may signal a liquidity problem, though a business with strong cash flow can operate below 1 for short periods.
- **Rising receivables days** — credit control is weakening or customers are in difficulty; it ties up cash even when profit looks healthy.

## Limits of ratio analysis

Ratios are historical, they ignore qualitative factors such as customer relationships and staff capability, and different accounting policies (depreciation method, inventory valuation) make comparisons between businesses unreliable. Say so — a strong analysis states what the numbers cannot tell you.`,
      example: `## Example: two years compared

**Scenario.** Revenue rose from £200,000 to £250,000. Gross profit rose from £88,000 to £105,000. Operating profit fell from £38,000 to £35,000. Receivables rose from £22,000 to £40,000.

| Ratio | Last year | This year | Movement |
| --- | --- | --- | --- |
| Gross margin | 44.0% | 42.0% | Down 2.0 points |
| Net margin | 19.0% | 14.0% | Down 5.0 points |
| Receivables days | 40.2 days | 58.4 days | Up 18.2 days |

**Step 1 — Establish the facts.** Revenue grew 25%, but operating profit fell 7.9%. Growth has been bought at a cost.

**Step 2 — Explain the gross margin fall.** Direct costs rose faster than prices: discounting to win the extra volume, or supplier price increases not passed on. 2 points on £250,000 is £5,000 of margin lost.

**Step 3 — Explain the net margin fall.** It fell 5 points, more than the gross margin's 2, so overheads also grew — plausibly the administrative cost of servicing 25% more customers.

**Step 4 — Explain receivables days.** Rising from 40 to 58 days means roughly £18,000 more cash tied up in debtors, which must be funded. Either credit terms were relaxed to win the growth, or existing customers are struggling.

**Step 5 — Recommend, with reasons.** Tighten credit control and review the discount policy, because the business is working harder for less profit and funding its own customers. Then check whether the new volume is profitable at the margin at all.

**Judgement point.** The weakest answer describes the movement. The strong answer links the three ratios into one story: discounted growth, rising overheads, and cash absorbed by debtors.`,
      practise: `## Activity 1 — Calculate

Revenue £400,000; gross profit £120,000; operating profit £44,000; current assets £96,000; current liabilities £80,000; receivables £60,000; equity £150,000; non-current liabilities £70,000.

Calculate the gross margin, net margin, current ratio, receivables days and ROCE.

**Model answer**

- Gross margin: 120,000 ÷ 400,000 × 100 = **30.0%**.
- Net margin: 44,000 ÷ 400,000 × 100 = **11.0%**.
- Current ratio: 96,000 ÷ 80,000 = **1.2 : 1**.
- Receivables days: 60,000 ÷ 400,000 × 365 = **54.8 days**.
- ROCE: 44,000 ÷ (150,000 + 70,000) × 100 = **20.0%**.
- Show each formula and the substitution; a correct figure without the working loses method marks if the figure is wrong, and shows no understanding if it is right.

## Activity 2 — Interpret

A business's current ratio has fallen from 1.8 : 1 to 0.9 : 1 in one year, while its net margin improved from 8% to 12%. Explain what may have happened and what you would check. (4 marks)

**Model answer**

- The fall in the current ratio means current liabilities now exceed current assets — possibly an overdraft used to fund growth, or a large payable falling due, or cash used to repay a loan or buy non-current assets.
- The improved margin suggests trading is stronger, so this may be deliberate: a business investing cash in profitable activity can run a lower current ratio while remaining sound.
- It may also be a warning: inventory or receivables could have been sold or squeezed to flatter the ratio, or suppliers could be paid more slowly, which raises current liabilities and damages relationships.
- Check: the composition of current assets (is the bank balance negative?), the trend in receivables and payables days, the overdraft facility limit, and the cash flow forecast for the next three months. A ratio alone cannot distinguish healthy growth from a liquidity squeeze.`,
      check: [
        {
          prompt: "Revenue £500,000, gross profit £150,000. What is the gross margin?",
          options: ["33.3%", "30.0%", "23.1%", "3.3%"],
          answer: "30.0%",
          feedback:
            "150,000 ÷ 500,000 × 100 = 30%. Dividing by gross profit instead of revenue gives 33.3%, which is a mark-up, not a margin.",
        },
        {
          prompt: "A business's receivables days rise from 35 to 60. What is the most likely consequence?",
          options: [
            "Gross profit falls immediately",
            "More cash is tied up in amounts owed by customers",
            "Current liabilities fall",
            "The gross margin improves",
          ],
          answer: "More cash is tied up in amounts owed by customers",
          feedback:
            "Slower collection means the business funds its customers. Profit is unaffected at the point of sale, which is why a cash problem can appear alongside healthy margins.",
        },
        {
          prompt: "Which comparison makes a ratio most meaningful?",
          options: [
            "The same ratio for the prior year and a competitor",
            "The ratio calculated to two decimal places",
            "The ratio compared with the bank balance",
            "The ratio compared with the trial balance total",
          ],
          answer: "The same ratio for the prior year and a competitor",
          feedback:
            "A ratio is only informative against a benchmark — prior period, budget or peers. Precision of calculation does not create meaning.",
        },
      ],
      recap: [
        "Profitability: gross margin, net margin, ROCE. Liquidity: current ratio. Efficiency: receivables days.",
        "Always compare — prior year, budget or industry — before judging a ratio.",
        "Read ratios together: a story, not a list of movements.",
        "State the limits: historical data, accounting policy differences, and qualitative factors ignored.",
      ],
    },
  ],

  "AA 4 — Supporting tax and audit functions": [
    {
      key: "l1",
      title: "VAT records and supporting an audit",
      objective:
        "Explain how output and input VAT produce a net liability, describe the records that must be kept, and set out the evidence an auditor will ask for.",
      minutes: 19,
      understand: `## How VAT works

A VAT-registered business charges **output tax** on its sales and reclaims **input tax** on its purchases. It pays the difference to HMRC, or reclaims it if input tax exceeds output tax.

**Net VAT = output tax − input tax**

Using the standard rate of 20% for illustration (rates are set by government and can change):

| Item | Net | VAT at 20% | Gross |
| --- | --- | --- | --- |
| Sales | £40,000 | £8,000 output | £48,000 |
| Purchases | £25,000 | £5,000 input | £30,000 |
| **Net VAT payable** | | **£3,000** | |

VAT is not income or expense to the business: it is collected on behalf of HMRC and held temporarily. That is why sales are recorded net of VAT in the statement of profit or loss.

## Records that must be kept

- **VAT invoices** for sales and purchases, showing the VAT number, rate and amount.
- A record of **zero-rated, exempt and outside-the-scope** supplies, since these affect what can be reclaimed.
- **Credit notes** and adjustments.
- Evidence of **imports and exports** where relevant.
- The **VAT account** reconciling output and input tax to the return.

A return submitted on time with unreconciled figures is worse than a late one, because penalties follow errors as well as delay. Records are normally kept digitally, and the return is supported by the underlying transactions — the audit trail is the point.

## What an auditor actually does

An audit provides **reasonable assurance** that the financial statements are free from material misstatement. The auditor does not check everything; they **sample** and test controls.

Typical requests to an accounts assistant:

| Request | Why |
| --- | --- |
| Nominal ledger and trial balance | To agree the figures in the statements |
| Bank reconciliations and statements | To confirm cash exists and is complete |
| Supplier statements and purchase invoices | To test payables and cut-off |
| Sales invoices and credit notes | To test revenue and receivables |
| Inventory count sheets | To support the inventory figure |
| Payroll records and contracts | To test wages and compliance |
| Evidence of authorisation | To test whether controls operate |

**Supporting an audit well** means answering with the specific document, on time, and flagging anything that does not agree rather than quietly adjusting it. Altering records after an audit request is a serious matter — it destroys the audit trail and may be fraud.

**Confidentiality** applies throughout: audit evidence is shared with the auditor and nobody else.

## Common misunderstandings

- Treating VAT as a cost of the business.
- Assuming an audit guarantees that the accounts are correct — it gives reasonable, not absolute, assurance.
- Believing that a clean audit report means no fraud occurred.`,
      example: `## Example: quarter-end VAT and an audit sample

**Scenario.** In a quarter a business makes standard-rated sales of £40,000 and standard-rated purchases of £25,000. It also pays £800 for staff entertaining, and receives a £2,000 customer deposit for goods not yet delivered.

**Step 1 — Output tax.** 40,000 × 20% = £8,000.

**Step 2 — Input tax on purchases.** 25,000 × 20% = £5,000.

**Step 3 — Entertaining.** Input tax on business entertaining of UK customers is normally **not recoverable**, so the £160 of VAT is a cost, not a reclaim. The invoice is still recorded, but the VAT goes to expenses.

**Step 4 — The deposit.** A deposit received before delivery is generally subject to VAT at the tax point, so output tax arises on it even though no sale is recorded yet. This is the adjustment most often missed, and it is why the VAT account must be reconciled rather than estimated.

**Step 5 — The return.** Net VAT = 8,000 − 5,000 = £3,000, plus the output tax on the deposit, less nothing for entertaining.

**Audit angle.** If the auditor samples sales invoices, the deposit will appear in the sample without a matching revenue entry. The assistant's job is to explain the tax point and produce the invoice — not to remove the transaction from the ledger to make the sample agree.

**Judgement point.** Every figure here needs a document behind it. The professional habit is to file the evidence when the transaction happens, because reconstructing it at audit time is where errors and delays come from.`,
      practise: `## Activity 1 — Compute the return

Standard-rated sales £62,000; standard-rated purchases £41,000; zero-rated sales £9,000; a purchase of £1,200 for client entertaining.

Calculate the output tax, the input tax and the net VAT payable, explaining the treatment of the zero-rated sales and the entertaining.

**Model answer**

- Output tax: 62,000 × 20% = **£12,400**. The zero-rated sales of £9,000 carry VAT at 0%, so no output tax arises, but they must still be recorded on the return.
- Input tax: 41,000 × 20% = **£8,200**.
- The entertaining purchase: input tax of £240 is normally **not recoverable**, so it is treated as a cost.
- Net VAT payable: 12,400 − 8,200 = **£4,200**, excluding the £240.
- The reasoning to state: VAT is only recoverable on purchases used for taxable business purposes, and zero-rating affects the rate charged, not the requirement to record the sale.

## Activity 2 — Answer the auditor

An auditor asks for evidence that a £14,500 payment to a supplier was properly authorised and relates to this period. Describe what you would provide and what you would do if the documents did not agree. (4 marks)

**Model answer**

- Provide the purchase order, the supplier's invoice, the goods received note, the payment record and the approval showing who authorised it and against which limit — together these evidence existence, amount, period and authorisation.
- Provide the supplier statement and the relevant ledger account so the auditor can see the balance and the payment in context.
- If the documents do not agree — for example the invoice is dated after the year end — say so immediately, explain the discrepancy and let the auditor assess it, rather than altering the ledger or supplying a document that appears to agree.
- The reasoning: an auditor tests whether the records can be relied on, so an honest discrepancy with an explanation supports the audit, while an adjustment made to satisfy the sample destroys the audit trail and misrepresents the accounts.`,
      check: [
        {
          prompt: "A business has output tax of £9,000 and input tax of £12,500. What is the position?",
          options: [
            "£3,500 payable to HMRC",
            "£3,500 recoverable from HMRC",
            "£21,500 payable to HMRC",
            "Nothing, because input tax cannot exceed output tax",
          ],
          answer: "£3,500 recoverable from HMRC",
          feedback:
            "Input tax exceeds output tax, so the business reclaims the difference. A repayment position is normal, for example after a large purchase or a period of low sales.",
        },
        {
          prompt: "Why is VAT not shown as income in the statement of profit or loss?",
          options: [
            "Because it is paid annually",
            "Because it is collected on behalf of HMRC and not earned by the business",
            "Because it is always zero-rated",
            "Because it is an asset",
          ],
          answer: "Because it is collected on behalf of HMRC and not earned by the business",
          feedback:
            "VAT is a tax the business collects and passes on. Revenue is therefore recorded net of VAT, with the tax held as a liability until the return is paid.",
        },
        {
          prompt: "What does an audit provide?",
          options: [
            "Absolute assurance that no fraud has occurred",
            "Reasonable assurance that the financial statements are free from material misstatement",
            "A guarantee that the business is solvent",
            "A valuation of the business",
          ],
          answer: "Reasonable assurance that the financial statements are free from material misstatement",
          feedback:
            "Auditors sample and test rather than examine everything, so assurance is reasonable, not absolute. An audit is not a fraud investigation or a solvency guarantee.",
        },
      ],
      recap: [
        "Net VAT = output tax − input tax; VAT is collected for HMRC, not earned.",
        "Keep invoices, credit notes, VAT account reconciliations and evidence for zero-rated and exempt supplies.",
        "An audit gives reasonable assurance through sampling and control testing.",
        "Supply the document, explain any discrepancy honestly, and never adjust records to satisfy a sample.",
      ],
    },
  ],
};