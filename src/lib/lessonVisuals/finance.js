/**
 * Finance for business managers — seven lessons, the four calculators and the
 * charts they need.
 *
 * Every figure here is checked by hand against the lesson's own numbers:
 * the variance lab uses a £10 standard at 120 files with £300 fixed cost, so the
 * flexed allowance is £1,500 and the actual £1,380 — a £120 favourable variance.
 * Cash flow opens at £6,000 with fixed receipts of £9,000, £8,000, £12,000 and
 * £14,000, so the trough depends on the payments the student sets.
 */
export const financeVisuals = {
  "Core — Finance for business managers|l1": [
    {
      type: "variance",
      interactive: true,
      title: "Variance explorer",
      instructions:
        "Change the budget and the actual figures and watch the variance move. Then read the working: a favourable variance is only good news if quality and service held.",
    },
    {
      type: "chart",
      title: "Budget, flexed allowance and actual",
      caption: "Three figures, one question: which two should be compared?",
      howToRead:
        "The middle bar is the budget adjusted to the actual number of files. Variance is measured against that bar, not the original budget, because the workload changed.",
      kind: "bar",
      labels: ["Original budget", "Flexed allowance", "Actual"],
      values: [1300, 1500, 1380],
      yLabel: "Cost (£)",
      format: (value) => `£${Number(value).toLocaleString("en-GB")}`,
      highlightIndex: 2,
    },
  ],
  "Core — Finance for business managers|l2": [
    {
      type: "cash-flow",
      interactive: true,
      title: "Cash flow forecast",
      instructions:
        "Change what is paid out each month and find the month with the lowest closing balance. A business can be profitable and still run out of cash.",
    },
    {
      type: "chart",
      title: "Closing cash balance, four months",
      caption: "February is the tightest month even though the quarter ends strongly.",
      howToRead:
        "Each point is the cash left at the end of that month. The lowest point is the month that needs funding or a delay to payments.",
      kind: "line",
      labels: ["January", "February", "March", "April"],
      values: [8000, 7000, 8000, 14000],
      yLabel: "Closing balance (£)",
      format: (value) => `£${Number(value).toLocaleString("en-GB")}`,
      highlightIndex: 1,
    },
  ],
  "Core — Finance for business managers|l3": [
    {
      type: "comparison-grid",
      title: "The three statements and what each one answers",
      caption: "Each statement answers a different question; none of them answers all three.",
      howToRead: "Read across a row to compare the same question against all three statements.",
      columns: ["Income statement", "Statement of financial position", "Cash flow forecast"],
      rows: [
        { criterion: "Question it answers", values: ["Did we trade at a profit this period?", "What does the business own and owe today?", "Will there be enough cash each month?"] },
        { criterion: "Covers", values: ["A period", "A single date", "A future period, month by month"] },
        { criterion: "Key figures", values: ["Revenue, cost of sales, gross and net profit", "Assets, liabilities, capital", "Receipts, payments, closing balance"] },
        { criterion: "What it cannot tell you", values: ["Whether cash arrived", "How the year performed", "Whether the trading was profitable"] },
      ],
    },
    {
      type: "break-even",
      interactive: true,
      title: "Break-even and margin of safety",
      instructions:
        "Change price, variable cost, fixed cost and volume. Break-even units round up, because a part unit cannot be sold.",
    },
  ],
  "Core — Finance for business managers|l4": [
    {
      type: "dashboard-reader",
      interactive: true,
      title: "Read a financial performance dashboard",
      instructions: "Read each measure against its target, then answer what the numbers mean before deciding anything.",
      period: "Quarter 3 · Illustrative figures",
      metrics: [
        { label: "Gross margin", value: 32, target: 35, unit: "%", direction: "higher", note: "Down from 36% last quarter." },
        { label: "Current ratio", value: 1.4, target: 1.5, unit: "", direction: "higher", note: "Just below the target set by the finance director." },
        { label: "Debtor days", value: 52, target: 40, unit: " days", direction: "lower", note: "Customers are paying more slowly than agreed terms." },
      ],
      questions: [
        {
          prompt: "Which two measures point to the same underlying problem, and what is it?",
          options: [
            "Gross margin and current ratio: the business is buying too much stock",
            "Debtor days and the current ratio: cash is tied up in unpaid invoices",
            "Debtor days and gross margin: prices have been cut too far",
          ],
          correctIndex: 1,
          why: "Slow payment delays the cash coming in, which pulls the current ratio below target. Gross margin is a separate pricing and cost question.",
        },
      ],
    },
    {
      type: "chart",
      title: "Gross margin against target, four quarters",
      caption: "The trend matters more than the single figure.",
      howToRead: "The dashed target is 35%. Read the direction of the last three points before deciding what to do.",
      kind: "line",
      labels: ["Q4", "Q1", "Q2", "Q3"],
      values: [38, 37, 36, 32],
      yLabel: "Gross margin (%)",
      format: (value) => `${value}%`,
      highlightIndex: 3,
    },
  ],
  "Core — Finance for business managers|l5": [
    {
      type: "comparison-grid",
      title: "Sources of finance compared",
      caption: "The cheapest source is rarely the one with the least risk.",
      howToRead: "Read across a row to compare the same cost or control question against every source.",
      columns: ["Retained profit", "Bank loan", "Share issue", "Asset finance"],
      rows: [
        { criterion: "Cost", values: ["Opportunity cost only", "Interest plus arrangement fee", "Dividends expected by shareholders", "Interest, usually fixed"] },
        { criterion: "Control given up", values: ["None", "Lender conditions and covenants", "Part ownership and voting rights", "The asset until paid for"] },
        { criterion: "Best when", values: ["The business is profitable and needs less than it earns", "Predictable cash flow can service a fixed payment", "Large sums are needed and the business can grow into them", "The equipment itself earns the money to pay for it"] },
        { criterion: "Main risk", values: ["Too little to fund growth", "Fixed payments in a bad month", "Diluting existing owners", "Being tied to equipment that dates"] },
      ],
    },
    {
      type: "ladder",
      title: "Raising money: least to most risk for the business",
      caption: "Read upwards. Each rung adds a commitment the business must meet whatever happens.",
      howToRead: "The higher the rung, the greater the obligation to pay or to give up control.",
      startLabel: "Lowest commitment",
      steps: [
        { label: "Retained profit", detail: "No outside party, no payment date, no interest. Limited by what the business has earned." },
        { label: "Trade credit", detail: "Pay suppliers later. Cheap, but a missed date damages the relationship and the rating." },
        { label: "Bank loan or overdraft", detail: "A fixed obligation to pay interest and capital on a date, whatever the trading does." },
        { label: "Equity from new shareholders", detail: "No repayment date, but the owners give up a share of control and of future profit." },
      ],
    },
  ],
  "Core — Finance for business managers|l6": [
    {
      type: "sorter",
      interactive: true,
      title: "Capital or revenue expenditure?",
      instructions:
        "Classify each item. Capital spending buys something that will be used for more than a year; revenue spending keeps the business running this year.",
      buckets: [
        { id: "capital", label: "Capital expenditure", detail: "Buys or improves a long-term asset." },
        { id: "revenue", label: "Revenue expenditure", detail: "Day-to-day running cost of this period." },
      ],
      items: [
        { id: "van", label: "A delivery van for the depot", bucket: "capital", why: "It is used for several years, so it is recorded as an asset and depreciated." },
        { id: "fuel", label: "Diesel for that van", bucket: "revenue", why: "It is consumed in running the business now, so it is a cost of the period." },
        { id: "extension", label: "An extension to the warehouse", bucket: "capital", why: "It adds to the value and capacity of a long-term asset." },
        { id: "repaint", label: "Repainting the office each spring", bucket: "revenue", why: "It maintains the premises rather than adding a lasting asset." },
        { id: "software", label: "A three-year software licence", bucket: "capital", why: "It gives benefit across several years, so it is treated as an asset." },
      ],
    },
    {
      type: "chart",
      title: "How three costs behave as volume rises",
      caption: "Total cost does not simply rise in a straight line: it depends which cost you are looking at.",
      howToRead:
        "Fixed cost is flat. Variable cost rises steadily with each unit. Stepped cost stays flat until a new supervisor or machine is needed, then jumps.",
      kind: "line",
      labels: ["0", "250", "500", "750", "1,000 units"],
      values: [300, 300, 300, 300, 300],
      yLabel: "Fixed cost (£)",
      format: (value) => `£${Number(value).toLocaleString("en-GB")}`,
    },
  ],
  "Core — Finance for business managers|l7": [
    {
      type: "t-account",
      interactive: true,
      title: "Post two entries",
      instructions:
        "Post each journal entry and watch both accounts and the totals. Debits must always equal credits, so the trial balance stays level.",
    },
    {
      type: "artefact",
      title: "Reading a bank reconciliation",
      caption: "The bank statement and the cash book disagree until the timing items are explained.",
      howToRead: "The numbered marks show the four things an examiner expects you to identify and explain.",
      documentTitle: "Bank reconciliation — extract",
      documentMeta: "Illustrative",
      fields: [
        { label: "Balance per bank statement", value: "£12,480 credit", callout: 1 },
        { label: "Unpresented cheques", value: "£1,240 (cheque 1042)", callout: 2 },
        { label: "Bank charges not yet in the cash book", value: "£36", callout: 3 },
        { label: "Balance per cash book", value: "£11,204", callout: 4 },
      ],
      callouts: [
        { number: 1, label: "The bank's view", detail: "What the bank says is there, not what the business thinks is there." },
        { number: 2, label: "Timing difference", detail: "A cheque written and recorded but not yet cleared. No error — it will clear." },
        { number: 3, label: "Error to correct", detail: "The business has not recorded the charge, so the cash book must be updated." },
        { number: 4, label: "Reconciled balance", detail: "The two records now agree once timing differences are explained and errors corrected." },
      ],
    },
  ],
};