/**
 * Organisational structure data for the interactive explorer.
 *
 * The first four structures are the original explorer's content, unchanged in
 * wording, nodes and reporting lines, so every lesson that already embeds the
 * explorer renders exactly as it did. `hierarchical` and the span-of-control
 * reading are additions for the Business Context 1 lesson on structure, layers
 * and span of control.
 *
 * Node coordinates are in the chart's own coordinate space; `height` is the
 * viewBox height for that structure, because a tall chart needs more room than a
 * flat one.
 */
export const STRUCTURES = {
  functional: {
    label: "Functional",
    summary: "People are grouped by specialist function. This builds expertise and clear professional standards, but departments can become silos.",
    height: 300,
    comparison: { layers: "Few", span: "Moderate", speed: "Moderate", risk: "Departments pursue their own targets instead of shared priorities." },
    nodes: [
      { id: "director", x: 320, y: 36, title: "Managing director", subtitle: "Overall direction", detail: "Sets organisational direction and coordinates the functional heads." },
      { id: "finance", x: 120, y: 138, title: "Finance manager", subtitle: "Finance function", detail: "Leads budgets, accounts, financial controls and reporting." },
      { id: "operations", x: 320, y: 138, title: "Operations manager", subtitle: "Operations function", detail: "Leads service delivery, operational processes and resources." },
      { id: "people", x: 520, y: 138, title: "HR manager", subtitle: "People function", detail: "Leads recruitment, employee relations, training and people policies." },
      { id: "finance-team", x: 120, y: 242, title: "Finance team", subtitle: "Specialist staff", detail: "Staff report through the finance function and develop specialist financial expertise." },
      { id: "ops-team", x: 320, y: 242, title: "Operations team", subtitle: "Specialist staff", detail: "Staff report through operations and focus on delivering the organisation's service." },
      { id: "hr-team", x: 520, y: 242, title: "People team", subtitle: "Specialist staff", detail: "Staff report through HR and focus on recruitment, support and development." },
    ],
    links: [["director", "finance"], ["director", "operations"], ["director", "people"], ["finance", "finance-team"], ["operations", "ops-team"], ["people", "hr-team"]],
    takeaway: "Clear specialist ownership and consistent standards. The risk is that departments focus on their own targets instead of working across the organisation.",
  },
  divisional: {
    label: "Divisional",
    summary: "People are grouped around products, services or regions. Each division can respond to its own customers, but support functions may be duplicated.",
    height: 300,
    comparison: { layers: "Few", span: "Moderate", speed: "Faster within a division", risk: "Finance, HR and operations are duplicated in every division." },
    nodes: [
      { id: "director", x: 320, y: 36, title: "Managing director", subtitle: "Overall direction", detail: "Sets the overall strategy and allocates resources between divisions." },
      { id: "north", x: 180, y: 138, title: "North division", subtitle: "Regional service", detail: "Leads delivery for its region and can adapt decisions to local customer needs." },
      { id: "south", x: 460, y: 138, title: "South division", subtitle: "Regional service", detail: "Leads delivery for its region and is accountable for its own performance." },
      { id: "north-finance", x: 100, y: 242, title: "Finance", subtitle: "North division", detail: "A finance role sits within the North division, close to its budget and local decisions." },
      { id: "north-ops", x: 250, y: 242, title: "Operations", subtitle: "North division", detail: "An operations role sits within the North division and supports its service delivery." },
      { id: "south-finance", x: 390, y: 242, title: "Finance", subtitle: "South division", detail: "A second finance role sits within the South division; this gives local support but duplicates expertise." },
      { id: "south-ops", x: 540, y: 242, title: "Operations", subtitle: "South division", detail: "A second operations role sits within the South division and is focused on its regional service." },
    ],
    links: [["director", "north"], ["director", "south"], ["north", "north-finance"], ["north", "north-ops"], ["south", "south-finance"], ["south", "south-ops"]],
    takeaway: "Closer accountability to a product, service or region. The trade-off is possible duplication of finance, HR, operations and other support roles.",
  },
  matrix: {
    label: "Matrix",
    summary: "A person can report to a functional manager and a project manager at the same time. Expertise is shared, but priorities can conflict.",
    height: 300,
    comparison: { layers: "Few, but two lines of authority", span: "Varies by project", speed: "Slower — priorities must be agreed", risk: "Two managers give conflicting instructions to the same person." },
    nodes: [
      { id: "finance", x: 150, y: 76, title: "Finance manager", subtitle: "Functional line", detail: "The functional manager supports professional standards, development and the employee's normal role." },
      { id: "project", x: 490, y: 76, title: "Project manager", subtitle: "Project direction", detail: "The project manager sets the project task, deadlines and day-to-day priorities." },
      { id: "analyst", x: 320, y: 230, title: "Finance analyst", subtitle: "Dual reporting", detail: "The analyst reports to the finance manager for functional matters and to the project manager for project delivery. Both managers must agree priorities and workload." },
    ],
    links: [["finance", "analyst"], ["project", "analyst"]],
    takeaway: "The analyst receives direction from two managers. A clear RACI, agreed priorities and an escalation route help prevent conflicting instructions.",
  },
  flat: {
    label: "Flat",
    summary: "There are few management layers, so communication and decisions can be quicker. Managers may have a wide span of control.",
    height: 300,
    comparison: { layers: "Very few", span: "Wide", speed: "Fast", risk: "One manager with many reports cannot supervise or coach everyone." },
    nodes: [
      { id: "director", x: 320, y: 36, title: "Director", subtitle: "Small leadership team", detail: "Sets priorities and supports the whole team, often with fewer layers of management." },
      { id: "one", x: 64, y: 190, title: "Administrator", subtitle: "Direct report", detail: "Reports directly to the director, with a short route for questions and decisions." },
      { id: "two", x: 192, y: 190, title: "Coordinator", subtitle: "Direct report", detail: "Works with considerable day-to-day responsibility and direct access to leadership." },
      { id: "three", x: 320, y: 190, title: "Adviser", subtitle: "Direct report", detail: "Has a direct reporting line rather than passing through several management layers." },
      { id: "four", x: 448, y: 190, title: "Assistant", subtitle: "Direct report", detail: "Can communicate quickly with leadership, but may need clear procedures as the team grows." },
      { id: "five", x: 576, y: 190, title: "Specialist", subtitle: "Direct report", detail: "Works close to the decision-maker, although a director with many reports can become overloaded." },
    ],
    links: [["director", "one"], ["director", "two"], ["director", "three"], ["director", "four"], ["director", "five"]],
    takeaway: "Short communication chains and autonomy. The risk is that one manager has too many direct reports and may struggle to coach or supervise everyone.",
  },
  hierarchical: {
    label: "Hierarchical (tall)",
    summary: "Decisions pass down through several management layers. Each manager supervises a small number of people, so control is close but messages travel further.",
    height: 400,
    comparison: { layers: "Many — four or more", span: "Narrow", speed: "Slow", risk: "Messages are filtered or delayed on the way up and down." },
    nodes: [
      { id: "ceo", x: 320, y: 36, title: "Chief executive", subtitle: "Level 1 — strategy", detail: "Sets strategy for the whole organisation and holds final accountability for results." },
      { id: "ops", x: 170, y: 140, title: "Operations head", subtitle: "Level 2 — directs", detail: "Turns strategy into operational plans and is accountable for service delivery across the teams below." },
      { id: "fin", x: 470, y: 140, title: "Finance head", subtitle: "Level 2 — directs", detail: "Turns strategy into budgets and financial controls, and reports on performance to the chief executive." },
      { id: "ops-lead", x: 170, y: 244, title: "Operations lead", subtitle: "Level 3 — supervises", detail: "Supervises a small team day to day and passes instructions, targets and problems up and down the chain." },
      { id: "fin-lead", x: 470, y: 244, title: "Finance lead", subtitle: "Level 3 — supervises", detail: "Supervises the finance team's daily work and checks it against the standards set two levels above." },
      { id: "ops-staff", x: 170, y: 348, title: "Operations staff", subtitle: "Level 4 — delivers", detail: "Deliver the service. With four layers, a question or complaint may pass through three people before it reaches a decision-maker." },
      { id: "fin-staff", x: 470, y: 348, title: "Finance staff", subtitle: "Level 4 — delivers", detail: "Produce the accounts and records. Narrow spans give close supervision, at the cost of more managers and slower escalation." },
    ],
    links: [["ceo", "ops"], ["ceo", "fin"], ["ops", "ops-lead"], ["fin", "fin-lead"], ["ops-lead", "ops-staff"], ["fin-lead", "fin-staff"]],
    takeaway: "Close supervision and clear accountability at each level. Tall structures add management cost and slow decisions down, because every message crosses several layers.",
  },
};

export const STRUCTURE_KEYS = Object.keys(STRUCTURES);

/** The order the comparison table lists structures in. */
export const COMPARISON_KEYS = ["hierarchical", "functional", "divisional", "matrix", "flat"];

/** Structures shown as buttons, in the order a student should meet them. */
export const EXPLORER_KEYS = ["functional", "divisional", "matrix", "flat", "hierarchical"];

/**
 * Span of control: how many people one manager directly supervises.
 *
 * There is no single correct number. The reading below states what a given
 * number tends to mean and what to watch for, which is what the specification
 * asks a student to explain — not a rule to memorise.
 */
export const SPAN_RANGE = { min: 2, max: 10, defaultValue: 5 };

export function spanReading(count) {
  const n = Math.min(SPAN_RANGE.max, Math.max(SPAN_RANGE.min, Number(count) || SPAN_RANGE.defaultValue));

  if (n <= 4) {
    return {
      count: n,
      band: "Narrow",
      headline: `${n} direct reports is a narrow span of control.`,
      supervision: "Close supervision: the manager can check work, coach each person and spot problems early.",
      structure: "Narrow spans usually go with a tall structure — more management layers, because each manager takes fewer people.",
      cost: "The trade-off is cost and speed: more managers to pay for, and more layers for a decision or complaint to cross.",
    };
  }

  if (n <= 7) {
    return {
      count: n,
      band: "Balanced",
      headline: `${n} direct reports is a balanced span of control.`,
      supervision: "Regular supervision is still realistic, provided the work is similar and the team is experienced.",
      structure: "A balanced span keeps management layers modest while leaving time for coaching and checking.",
      cost: "Watch the workload: the same number becomes hard to manage if the work is complex, the team is new, or people are spread across sites.",
    };
  }

  return {
    count: n,
    band: "Wide",
    headline: `${n} direct reports is a wide span of control.`,
    supervision: "Little time for one-to-one coaching: the manager depends on clear procedures and experienced staff.",
    structure: "Wide spans go with a flat structure — fewer managers and shorter lines of communication.",
    cost: "The risk is overload and things being missed. If the work is complex or high-risk, a wide span needs stronger processes to stay safe.",
  };
}