/**
 * Business Context 1–3. Nine lessons on ownership, structure, stakeholders,
 * the business environment, legal form, objectives, regulation and technology.
 */
export const businessVisuals = {
  "Business Context 1|l1": [
    {
      type: "comparison-grid",
      title: "Ownership and legal form compared",
      caption: "Four questions decide most of the difference: who controls it, who is liable, where the money comes from, and what must be filed.",
      howToRead: "Read across a row to compare the same question against every form, not down a column.",
      columns: ["Sole trader", "Partnership", "Private limited company", "Charity / company limited by guarantee"],
      rows: [
        { criterion: "Who controls it", values: ["The owner alone", "The partners under the partnership agreement", "Directors, accountable to shareholders", "Trustees or directors; in a company limited by guarantee the guarantors are its members"] },
        { criterion: "Liability", values: ["Unlimited — personal assets at risk", "Usually unlimited for the partners", "Limited to what each shareholder invested", "Limited, but trustees can be personally liable for breach of duty"] },
        { criterion: "Where finance comes from", values: ["Owner's savings, retained profit", "Partners' capital, retained profit", "Share capital, retained profit, loans", "Grants, donations, trading surplus"] },
        { criterion: "What must be filed", values: ["Self-assessment tax return", "Partnership tax return", "Annual accounts and confirmation statement at Companies House", "Annual report and accounts to the Charity Commission where registered"] },
      ],
    },
    {
      type: "tree",
      title: "Choosing a legal form",
      caption: "The form follows from the risk the owners will carry and the money they need.",
      howToRead: "Start at the top and follow the question that matches the situation. Each branch ends in a form, not a recommendation: the owners still weigh the trade-offs.",
      root: "Which legal form fits?",
      branches: [
        { label: "One owner, low risk, no outside money", children: ["Sole trader", "Simplest records", "Unlimited liability"] },
        { label: "Several owners, shared risk", children: ["Partnership", "Partnership agreement", "Unlimited liability unless an LLP"] },
        { label: "Needs investment and limited liability", children: ["Private limited company", "Shares to a small group", "Accounts filed publicly"] },
        { label: "A charitable purpose, no profit distribution", children: ["Charity or company limited by guarantee", "Trustees", "Regulator reporting"] },
      ],
    },
  ],
  "Business Context 1|l2": [
    {
      type: "comparison-grid",
      title: "Handy's four cultures",
      caption: "Culture is how decisions are actually made and who is trusted to make them, not what the values page says.",
      howToRead: "Read across a row to compare the same feature of working life against each culture.",
      columns: ["Power", "Role", "Task", "Person"],
      rows: [
        { criterion: "Where authority sits", values: ["With one person or a small group at the centre", "With the position and its written rules", "With the project or problem being solved", "With the individual professional"] },
        { criterion: "How decisions are made", values: ["Quickly, by the centre, on personal judgement", "Through procedure, slowly but consistently", "By the team closest to the work", "By the expert, with little interference"] },
        { criterion: "Strength", values: ["Decisive in a crisis", "Fair, predictable and auditable", "Flexible and good at solving problems", "Attracts and keeps specialists"] },
        { criterion: "Weakness", values: ["Depends on the judgement of a few; can feel arbitrary", "Slow, and can protect the process over the purpose", "Coordination is hard and accountability can blur", "Consensus is difficult; the organisation can fragment"] },
      ],
    },
  ],
  "Business Context 2|l1": [
    {
      type: "quadrant",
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
        { label: "Monitor", detail: "Low power, low interest: minimum effort, but watch for their position changing." },
        { label: "Keep informed", detail: "Low power, high interest: they care and can help or hinder, so keep them supplied with clear information." },
      ],
    },
    {
      type: "place-on-grid",
      interactive: true,
      title: "Place four stakeholders",
      instructions: "Choose a stakeholder, then choose the quadrant where Mendelow puts them. Check your placement when all four are placed.",
      xLabel: "interest",
      yLabel: "power",
      cells: [
        { label: "Keep satisfied", detail: "High power, low interest." },
        { label: "Manage closely", detail: "High power, high interest." },
        { label: "Monitor", detail: "Low power, low interest." },
        { label: "Keep informed", detail: "Low power, high interest." },
      ],
      items: [
        { id: "regulator", label: "The sector regulator", quadrant: 0, why: "High power and low day-to-day interest: keep them satisfied and never surprised." },
        { id: "client", label: "The client paying for the work", quadrant: 1, why: "High power and high interest: manage closely and involve them in decisions." },
        { id: "public", label: "A member of the public", quadrant: 2, why: "Low power and low interest: monitor, with minimum effort." },
        { id: "staff", label: "Staff affected by the change", quadrant: 3, why: "High interest but limited formal power: keep them informed so they support the change." },
      ],
    },
  ],
  "Business Context 3|l1": [
    {
      type: "comparison-grid",
      title: "The three sectors",
      caption: "Purpose decides what success means, and that decides how performance is judged.",
      howToRead: "Read across a row to compare the same question against each sector.",
      columns: ["Private", "Public", "Third"],
      rows: [
        { criterion: "Who owns it", values: ["Individuals or shareholders", "The state, on behalf of the public", "Members, trustees or the community"] },
        { criterion: "Where the money comes from", values: ["Customers and investors", "Taxation and government funding", "Grants, donations and trading"] },
        { criterion: "How success is judged", values: ["Profit, growth and return on capital", "Service standards, statutory duties and value for money", "Progress against the mission and social impact"] },
        { criterion: "Main accountability", values: ["To owners and the market", "To government, regulators and the public", "To beneficiaries, funders and the regulator"] },
      ],
    },
  ],
  "Business Context 3|l2": [
    {
      type: "ladder",
      title: "Corporate social responsibility: four levels of expectation",
      caption: "Read upwards. Each rung is a stronger claim on the organisation than the one below it.",
      howToRead: "The bottom two rungs are required of any business that wants to survive and stay lawful. Responsibility beyond the minimum starts at the third rung.",
      startLabel: "Foundation",
      steps: [
        { label: "Economic", detail: "Trade lawfully and make enough surplus to survive and pay people." },
        { label: "Legal", detail: "Meet every statutory duty: employment law, health and safety, data protection, tax." },
        { label: "Ethical", detail: "Do what is right beyond the legal minimum: fair treatment of suppliers, honest marketing." },
        { label: "Philanthropic", detail: "Contribute to the community — giving time, money or expertise where it is not required." },
      ],
    },
  ],
  "Business Context 3|l3": [
    {
      type: "tree",
      title: "Choosing an organisational structure",
      caption: "Structure follows strategy, size and the kind of work being coordinated.",
      howToRead: "Follow the branch that matches the organisation's situation. Each end point is a structure, and each brings the risk named with it.",
      root: "Which structure?",
      branches: [
        { label: "Work needs deep specialist skill", children: ["Functional", "Grouped by expertise", "Risk: silos"] },
        { label: "Customers or regions differ sharply", children: ["Divisional", "Grouped by product or region", "Risk: duplicated support roles"] },
        { label: "Projects cut across functions", children: ["Matrix", "Dual reporting", "Risk: conflicting priorities"] },
        { label: "Few layers, fast decisions", children: ["Flat", "Wide span of control", "Risk: overloaded managers"] },
      ],
    },
  ],
  "Business Context 3|l4": [
    {
      type: "stage-flow",
      title: "From purpose to a measure you can manage",
      caption: "A KPI is only meaningful if it can be traced back to the objective it serves.",
      howToRead: "Read in order. Each level is more specific than the one before it, and only the last is a measure you can check every week.",
      stages: [
        { label: "Purpose", detail: "Why the organisation exists." },
        { label: "Mission", detail: "What it does and for whom. Stable over years." },
        { label: "Aims", detail: "The long-term outcomes it wants to reach." },
        { label: "Objectives", detail: "Specific, time-bound and owned by a manager." },
        { label: "KPIs", detail: "Measures of each objective, read as a target plus a trend." },
      ],
    },
    {
      type: "dashboard-reader",
      interactive: true,
      title: "Read a KPI dashboard",
      instructions: "Read each measure against its target, then answer what the numbers mean before deciding what to do.",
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
            "Calls answered within 60 seconds, because it is below target, falling and affects every caller",
            "Complaints reopened, because it is a count rather than a percentage",
          ],
          correctIndex: 1,
          why: "Answer speed is seven points below target and has fallen, and it is the measure customers feel directly. Handling time looks healthy but may have been achieved by leaving calls waiting. Reopened complaints also need attention, starting with the team behind four of the nine.",
        },
      ],
    },
  ],
  "Business Context 3|l5": [
    {
      type: "comparison-grid",
      title: "Legislation, regulation and guidance",
      caption: "These are not the same thing, and an answer that confuses them loses marks.",
      howToRead: "Read across a row to see where each source of obligation comes from and what happens if it is ignored.",
      columns: ["Legislation (Act of Parliament)", "Regulation (made under an Act)", "Code of practice or guidance"],
      rows: [
        { criterion: "Made by", values: ["Parliament", "A minister or a regulator using powers in an Act", "A regulator or a professional body"] },
        { criterion: "Legal status", values: ["Binding law", "Binding law, with the detail the Act left out", "Usually not law on its own, but evidence of the expected standard"] },
        { criterion: "What it says", values: ["The duty and the principle", "The specific requirement, limit or procedure", "How to comply in practice"] },
        { criterion: "If it is ignored", values: ["Prosecution, or a claim by the injured party", "Enforcement action by the regulator", "Relied on in court or in an inspection as the standard expected"] },
      ],
    },
  ],
  "Business Context 3|l6": [
    {
      type: "comparison-grid",
      title: "What digital tools change, and what they cost",
      caption: "Every technology here changes how work is done; each also creates a new dependency or risk.",
      howToRead: "Read across a row to compare the benefit with the risk for the same technology.",
      columns: ["Cloud systems", "Automation (RPA)", "Data analytics", "Collaboration tools"],
      rows: [
        { criterion: "Main benefit", values: ["Access from anywhere, no server to maintain", "Repetitive work done consistently", "Decisions based on evidence rather than impression", "Faster decisions across sites"] },
        { criterion: "Effect on administration", values: ["Records available to all who need them", "Staff move from processing to checking exceptions", "New work measuring and interpreting", "Fewer meetings, but always-on expectations"] },
        { criterion: "Main risk", values: ["Vendor dependency and data location", "A wrong rule is repeated at scale", "Poor data produces confident wrong answers", "Information leakage and overload"] },
        { criterion: "Control needed", values: ["Access control, backup and exit plan", "Testing and an exception process", "Data quality checks and named ownership", "Retention rules and clear channel norms"] },
      ],
    },
  ],
};