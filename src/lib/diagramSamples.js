/**
 * Sample data for the internal gallery only.
 *
 * These are teaching examples drawn from the Management and Administration course
 * so a reviewer sees each primitive doing real work, not lorem ipsum. They are
 * deliberately kept out of lesson content: a lesson references a named visual
 * that has its own approved data.
 */

export const STATIC_SAMPLES = {
  "stage-flow": {
    title: "Lewin's three-stage model of change",
    caption: "A change has to be unfrozen before it can be made, and refrozen after it.",
    howToRead:
      "Read left to right. The middle stage is where the change actually happens; the outer two are what makes it last.",
    stages: [
      { label: "Unfreeze", detail: "Create the case for change and loosen the current habits, so people accept that the old way cannot continue." },
      { label: "Change", detail: "Introduce the new process, support people through it and deal with the confusion the transition creates." },
      { label: "Refreeze", detail: "Embed the new way in procedures, training and routines so the organisation does not drift back." },
    ],
  },
  "quadrant": {
    title: "Mendelow's power–interest matrix",
    caption: "How much power a stakeholder has, and how much they care, decides how you engage them.",
    howToRead: "Position each stakeholder by power (bottom to top) and interest (left to right), then use the approach named in that cell.",
    xLabel: "interest",
    yLabel: "power",
    xEnds: ["low", "high"],
    yEnds: ["low", "high"],
    cells: [
      { label: "Keep satisfied", detail: "High power, low interest: they can block you, so give them confidence without flooding them with detail." },
      { label: "Manage closely", detail: "High power, high interest: engage in depth and involve them in decisions." },
      { label: "Monitor", detail: "Low power, low interest: minimum effort, but keep an eye on their position changing." },
      { label: "Keep informed", detail: "Low power, high interest: they care and can help or hinder, so keep them supplied with clear information." },
    ],
  },
  "tree": {
    title: "Work breakdown structure for an office relocation",
    caption: "The project is broken into deliverables, and each deliverable into work that can be scheduled.",
    howToRead: "The top box is the whole project. Each branch is a deliverable; the items beneath it are the pieces of work inside it.",
    root: "Office relocation",
    branches: [
      { label: "1. Premises", children: ["Confirm lease", "Hand back old site", "Insurance updated"] },
      { label: "2. Fit-out", children: ["Floor plan agreed", "Furniture delivered", "Network installed"] },
      { label: "3. People", children: ["Seating plan", "Move schedule", "Induction to new site"] },
      { label: "4. Systems", children: ["Phone numbers ported", "Access passes issued"] },
    ],
  },
  "comparison-grid": {
    title: "Comparing three project approaches",
    caption: "Methodologies, frameworks and improvement approaches answer different questions.",
    howToRead: "Read across a row to compare the same criterion, not down a column.",
    columns: ["PRINCE2", "Agile / Scrum", "Six Sigma"],
    rows: [
      { criterion: "Main purpose", values: ["Controlled delivery of a defined project", "Deliver working increments in short cycles", "Reduce variation and defects in a process"] },
      { criterion: "Best when", values: ["Scope is known and governance is strict", "Requirements are likely to change", "The process exists and is measured"] },
      { criterion: "Key artefact", values: ["Business case and stage plans", "Product backlog and sprint", "Control chart and DMAIC report"] },
    ],
  },
  "chart": {
    title: "Closing cash balance, four months",
    caption: "February is the tightest month even though the quarter ends strongly.",
    howToRead: "Each point is the cash left at the end of that month. The lowest point is the month that needs funding or a delay to payments.",
    kind: "line",
    labels: ["January", "February", "March", "April"],
    values: [8000, 7000, 8000, 14000],
    yLabel: "Closing balance (£)",
    format: (value) => `£${Number(value).toLocaleString("en-GB")}`,
    highlightIndex: 1,
  },
  "ladder": {
    title: "Regulatory enforcement powers",
    caption: "Enforcement usually starts with support and escalates only when compliance does not follow.",
    howToRead: "Read upwards. Each rung is a stronger intervention than the one below it.",
    startLabel: "Earliest intervention",
    steps: [
      { label: "Advice and guidance", detail: "The regulator explains the duty and what compliance looks like." },
      { label: "Improvement notice", detail: "A formal requirement to put something right within a stated period." },
      { label: "Financial penalty", detail: "A monetary sanction, usually with the reasoning published." },
      { label: "Prosecution", detail: "Reserved for serious or persistent breaches; decided by a court." },
    ],
  },
  "cycle": {
    title: "The PDSA improvement cycle",
    caption: "Plan, Do, Study, Act — and then the next cycle begins from what Act decided.",
    howToRead: "Follow the stages in order. Stage 4 decides whether to adopt, adapt or abandon, which sets up the next Plan.",
    steps: [
      { label: "Plan", detail: "Define the problem and predict what the change will do." },
      { label: "Do", detail: "Run the change on a small scale and record what happened." },
      { label: "Study", detail: "Compare the result with the prediction and explain the difference." },
      { label: "Act", detail: "Adopt, adapt or abandon, then start again with what you learned." },
    ],
  },
  "swimlane": {
    title: "An invoice process that took twelve days",
    caption: "Most of the delay sits between lanes, where the invoice waits for someone to pick it up.",
    howToRead: "Each row is a role and each column is a step. A step in a row shows who owns it; the gaps between columns are the waiting.",
    lanes: ["Supplier", "Post room", "Finance", "Authoriser"],
    steps: [
      { label: "Sends invoice", lane: "Supplier", detail: "Posted, not emailed." },
      { label: "Opens and sorts post", lane: "Post room", detail: "Batched daily at 10am." },
      { label: "Matches to purchase order", lane: "Finance", detail: "Waits in a tray until someone is free." },
      { label: "Approves spend", lane: "Authoriser", detail: "Often away from site, so approval waits." },
      { label: "Pays supplier", lane: "Finance", detail: "Next payment run, twice a month." },
    ],
  },
  "artefact": {
    title: "Reading a risk register",
    caption: "A register entry is only usable if it names an owner, a rating and a response.",
    howToRead: "The numbers mark the parts an examiner expects you to recognise and explain.",
    documentTitle: "Risk register — extract",
    documentMeta: "Illustrative",
    fields: [
      { label: "Risk", value: "Key supplier of printed materials ceases trading", callout: 1 },
      { label: "Likelihood / impact", value: "3 / 4 → high (12)", callout: 2 },
      { label: "Response", value: "Reduce: qualify a second supplier before renewal", callout: 3 },
      { label: "Owner", value: "Operations manager", callout: 4 },
      { label: "Review date", value: "Monthly until the contract is renewed" },
    ],
    callouts: [
      { number: 1, label: "Cause and event", detail: "Stated as a risk, not a vague concern." },
      { number: 2, label: "Rating", detail: "Likelihood × impact, so entries can be compared and ranked." },
      { number: 3, label: "Response", detail: "One of avoid, reduce, transfer or accept, with the action named." },
      { number: 4, label: "Owner", detail: "A named role is accountable for watching and acting." },
    ],
  },
};

export const INTERACTIVE_SAMPLES = {
  "place-on-grid": {
    title: "Place four stakeholders",
    instructions: "Choose a stakeholder, then choose the quadrant where Mendelow puts them. Check your placement when all four are placed.",
    xLabel: "interest",
    yLabel: "power",
    cells: STATIC_SAMPLES.quadrant.cells,
    items: [
      { id: "regulator", label: "The sector regulator", quadrant: 0, why: "High power and low day-to-day interest: keep them satisfied and never surprised." },
      { id: "client", label: "The client paying for the work", quadrant: 1, why: "High power and high interest: manage closely and involve them in decisions." },
      { id: "public", label: "A member of the public", quadrant: 2, why: "Low power and low interest: monitor, with minimum effort." },
      { id: "staff", label: "Staff affected by the change", quadrant: 3, why: "High interest but limited formal power: keep them informed so they support the change." },
    ],
  },
  "stage-order": {
    title: "Order Kotter's first five steps",
    instructions: "Use the arrows to put the steps in the order Kotter sets them out, then check.",
    stages: [
      { id: "urgency", label: "Create a sense of urgency", detail: "Why the change cannot wait." },
      { id: "coalition", label: "Build a guiding coalition", detail: "The people with credibility to lead it." },
      { id: "vision", label: "Form a strategic vision", detail: "A clear picture of the destination." },
      { id: "communicate", label: "Enlist a volunteer army", detail: "Communicate until it is understood." },
      { id: "action", label: "Enable action by removing barriers", detail: "Fix the structures and processes in the way." },
    ],
  },
  "sorter": {
    title: "Motivators or hygiene factors?",
    instructions: "Sort each workplace factor into Herzberg's two groups. A hygiene factor can cause dissatisfaction but cannot motivate on its own.",
    buckets: [
      { id: "motivator", label: "Motivator", detail: "Comes from the work itself." },
      { id: "hygiene", label: "Hygiene factor", detail: "Comes from the conditions around the work." },
    ],
    items: [
      { id: "achievement", label: "A completed piece of work being recognised", bucket: "motivator", why: "Achievement and recognition come from the work, so they motivate." },
      { id: "pay", label: "A pay rise to the market rate", bucket: "hygiene", why: "Pay removes dissatisfaction when it is fair; raising it further does not sustain motivation." },
      { id: "responsibility", label: "Being trusted with a whole process", bucket: "motivator", why: "Responsibility and autonomy are motivators." },
      { id: "policy", label: "A clear, fairly applied leave policy", bucket: "hygiene", why: "Policy is a condition of work: unfairness demotivates, fairness only prevents dissatisfaction." },
    ],
  },
  "analysis-builder": {
    title: "SWOT to a change decision",
    instructions: "Sort the evidence into the SWOT headings, then choose the response the analysis best supports.",
    buckets: [
      { id: "strength", label: "Strength" },
      { id: "weakness", label: "Weakness" },
      { id: "opportunity", label: "Opportunity" },
      { id: "threat", label: "Threat" },
    ],
    items: [
      { id: "skills", label: "Experienced payroll team in place", bucket: "strength", why: "An internal capability the organisation already has." },
      { id: "manual", label: "Timesheets still entered by hand", bucket: "weakness", why: "An internal limitation that costs time and creates errors." },
      { id: "grant", label: "Funding available for digital tools this year", bucket: "opportunity", why: "An external condition the organisation could use." },
      { id: "rival", label: "A competitor now offers same-day payroll", bucket: "threat", why: "An external change that could take customers away." },
    ],
    recommendation: {
      question: "Which response does this SWOT best support?",
      options: [
        { label: "Use the funding to automate timesheets, using the team's expertise to make it work", correct: true, why: "It uses the strength and the opportunity to remove the weakness, which is what a SWOT is for." },
        { label: "Recruit more payroll staff", correct: false, why: "This adds cost without addressing the manual entry that creates the errors." },
        { label: "Wait until the competitor's offer is clearer", correct: false, why: "Waiting leaves the weakness in place and hands the competitor time." },
      ],
    },
  },
  "process-stepper": {
    title: "Walk through one PDSA cycle",
    instructions: "Move through the stages of a single improvement cycle on a real problem: invoices taking twelve days.",
    steps: [
      { label: "Plan", detail: "Baseline is twelve days from receipt to payment.", why: "Without a baseline there is nothing to compare the result with." },
      { label: "Do", detail: "Email invoices straight to a shared inbox for two weeks.", why: "A small trial limits the damage if the change is wrong." },
      { label: "Study", detail: "Average falls to nine days; two invoices were still misrouted.", why: "The prediction is compared with what actually happened, including what went wrong." },
      { label: "Act", detail: "Adopt the inbox, add a routing rule, and plan the next cycle.", why: "Act decides adopt, adapt or abandon — and starts the next cycle." },
    ],
  },
  "model-selector": {
    title: "Which change model fits?",
    instructions: "Read the scenario, choose the model that fits best, then read why.",
    scenario:
      "A 60-person firm is introducing a new CRM. Staff understand the reason for the change but keep reverting to the old system because the new one has not been built into their daily routine or training.",
    models: [
      { id: "lewin", label: "Lewin", fits: true, summary: "Unfreeze, change, refreeze.", why: "The change happened but was never refrozen: no routine, no training, so people drift back. Refreezing is the missing stage." },
      { id: "kotter", label: "Kotter", fits: false, summary: "Eight steps of leading change.", why: "Kotter would also help, but the scenario already has urgency and a vision — what is missing is embedding the new way." },
      { id: "kubler", label: "Kubler-Ross", fits: false, summary: "The emotional response to loss.", why: "There is no evidence of shock, denial or grief here; people accept the change and simply revert." },
    ],
  },
  "t-account": {
    title: "Post two entries",
    instructions: "Post each journal entry and watch both accounts and the totals. Debits must always equal credits.",
    entries: [
      { id: "rent", label: "Rent paid for the month", debitAccount: "Rent expense", creditAccount: "Bank", amount: 1200 },
      { id: "invoice", label: "Invoice sent to a client", debitAccount: "Trade receivable", creditAccount: "Sales income", amount: 3500 },
    ],
  },
  "dashboard-reader": {
    title: "Read a service dashboard",
    instructions: "Read the measures against their targets, then answer what the numbers mean.",
    period: "Week 12 · Illustrative figures",
    metrics: [
      { label: "Calls answered within 60 seconds", value: 78, target: 85, unit: "%", direction: "higher", note: "Fell from 84% last week." },
      { label: "Average handling time", value: 5.4, target: 6, unit: " min", direction: "lower", note: "Improved, but only after the answer target slipped." },
      { label: "Complaints reopened", value: 9, target: 5, unit: "", direction: "lower", note: "Four of the nine came from one team." },
    ],
    questions: [
      {
        prompt: "Which measure should the manager investigate first, and why?",
        options: [
          "Average handling time, because it is the only measure on target",
          "Calls answered within 60 seconds, because it is furthest from target and customers wait",
          "Complaints reopened, because it is a count rather than a percentage",
        ],
        correctIndex: 1,
        why: "Answer speed is seven points below target and has fallen, and it is the measure customers feel directly. Handling time looks healthy but may have been achieved by leaving calls waiting.",
      },
    ],
  },
};