/**
 * The catalogue of the visual learning system.
 *
 * Two separate lists, deliberately:
 *
 *  - `REGISTERED_DIAGRAMS` are the named visuals a lesson may reference with a
 *    `[[interactive-diagram:name]]` marker. A marker for a name that is not here
 *    is a content mistake, and the renderer now says so instead of drawing
 *    nothing.
 *  - `PRIMITIVES` are the reusable building blocks the named visuals are
 *    assembled from. They carry no content of their own, so they are never
 *    addressable from a lesson marker: a marker must name a visual that has been
 *    given real teaching data.
 *
 * This module is plain data with no JSX, so it can be imported by the tests, by
 * the renderer and by the internal gallery alike.
 */

/** The marker Notes.jsx splits lesson content on. */
export const DIAGRAM_MARKER = /\[\[interactive-diagram:([a-z0-9-]+)\]\]/g;

/** Named visuals that lesson content may reference today. */
export const REGISTERED_DIAGRAMS = [
  {
    name: "organisation-structures",
    title: "Organisational structure explorer",
    kind: "interactive",
    summary:
      "Compare functional, divisional, matrix, flat and hierarchical (tall) structures, inspect each role's reporting line, adjust the span of control, and read the trade-offs side by side.",
  },
  {
    name: "budget-variance",
    title: "Budget and variance laboratory",
    kind: "interactive",
    summary: "Flex a budget to actual workload, then judge the variance and its cause.",
  },
];

/** Reusable primitives. `usedFor` keeps the link to the audit's component backlog. */
export const PRIMITIVES = [
  {
    name: "stage-flow",
    kind: "static",
    title: "Stage flow",
    summary: "Ordered stages with optional numbering, horizontally or vertically.",
    usedFor: "Lewin, Kotter, ADKAR, PDSA, DMAIC, employee and record lifecycles",
  },
  {
    name: "quadrant",
    kind: "static",
    title: "Quadrant",
    summary: "A 2×2 grid with named axes and a labelled, explained cell.",
    usedFor: "Mendelow, risk matrix, Eisenhower, Herzberg, SWOT",
  },
  {
    name: "tree",
    kind: "static",
    title: "Tree",
    summary: "A root with labelled branches and children, for hierarchies and breakdowns.",
    usedFor: "Work breakdown structure, organisation charts, decision trees, cost classification",
  },
  {
    name: "comparison-grid",
    kind: "static",
    title: "Comparison grid",
    summary: "Options side by side against shared criteria, as a real table.",
    usedFor: "Methodologies, change models, contract arrangements, quality standards",
  },
  {
    name: "chart",
    kind: "static",
    title: "Chart",
    summary: "Bar, line, waterfall or histogram drawn from values, with axes and labels.",
    usedFor: "Cost behaviour, variance, cash flow, break-even, absence, utilisation",
  },
  {
    name: "ladder",
    kind: "static",
    title: "Ladder",
    summary: "Ordered severity or maturity steps, read from the bottom up.",
    usedFor: "Enforcement powers, CSR approaches, behaviour escalation, benchmarking",
  },
  {
    name: "cycle",
    kind: "static",
    title: "Cycle",
    summary: "A closed loop of three to six stages, drawn as a ring.",
    usedFor: "PDSA, Scrum, development cycle, continuous improvement",
  },
  {
    name: "swimlane",
    kind: "static",
    title: "Swimlane",
    summary: "A process laid out across the roles that perform each step.",
    usedFor: "Invoice process, meeting cycle, root-cause mapping",
  },
  {
    name: "artefact",
    kind: "static",
    title: "Artefact",
    summary: "A workplace document with numbered callouts pointing at its parts.",
    usedFor: "Policies, risk registers, minutes, budget reports, dashboards, contracts",
  },
  {
    name: "interactive-shell",
    kind: "interactive",
    title: "Interactive shell",
    summary: "Shared chrome: title, instructions, live region, reset and feedback.",
    usedFor: "Every interactive primitive below",
  },
  {
    name: "place-on-grid",
    kind: "interactive",
    title: "Place on grid",
    summary: "Place items into quadrants, check, and read why each belongs where it does.",
    usedFor: "Mendelow, risk matrix, Eisenhower, Herzberg",
  },
  {
    name: "stage-order",
    kind: "interactive",
    title: "Order the stages",
    summary: "Reorder a shuffled model with move controls, then check the sequence.",
    usedFor: "Kotter, Lewin, ADKAR, PDSA, record lifecycle",
  },
  {
    name: "sorter",
    kind: "interactive",
    title: "Sorter",
    summary: "Classify items into named buckets, with per-item reasoning on check.",
    usedFor: "Motivators and hygiene factors, capital and revenue, maintain and improve",
  },
  {
    name: "analysis-builder",
    kind: "interactive",
    title: "Analysis builder",
    summary: "A sorter that then asks for a justified recommendation from the analysis.",
    usedFor: "SWOT and PESTLE to a change decision",
  },
  {
    name: "process-stepper",
    kind: "interactive",
    title: "Process stepper",
    summary: "Advance one stage at a time through a cycle or chain, with the reason at each step.",
    usedFor: "PDSA, DMAIC, five whys, capability process",
  },
  {
    name: "model-selector",
    kind: "interactive",
    title: "Model selector",
    summary: "Given a scenario, choose the model that fits and see why.",
    usedFor: "Change models, methodologies, quality standards",
  },
  {
    name: "t-account",
    kind: "interactive",
    title: "T-account",
    summary: "Post journal entries one at a time and watch both sides and the balance move.",
    usedFor: "Double entry and bookkeeping",
  },
  {
    name: "dashboard-reader",
    kind: "interactive",
    title: "Dashboard reader",
    summary: "Read RAG-rated measures against target, then answer interpretation questions.",
    usedFor: "KPI dashboards, project dashboards, absence reporting",
  },
  {
    name: "calculator",
    kind: "interactive",
    title: "Calculator",
    summary: "Change inputs, see the result, the chart and the working behind the number.",
    usedFor: "Break-even, variance, cash flow, ROI",
  },
];

export function registeredNames() {
  return REGISTERED_DIAGRAMS.map((entry) => entry.name);
}

export function isRegistered(type) {
  return registeredNames().includes(type);
}

export function primitiveMeta(name) {
  return PRIMITIVES.find((entry) => entry.name === name) || null;
}

/** Every diagram name a piece of content asks for, in the order it appears. */
export function extractDiagramTypes(content) {
  if (typeof content !== "string") return [];
  return [...content.matchAll(DIAGRAM_MARKER)].map((match) => match[1]);
}

/**
 * Diagram names in this content that nothing can render. Used by the tests and
 * by the internal gallery, so a mistyped marker is caught before a student ever
 * meets a blank space.
 */
export function unknownDiagramTypes(content) {
  return [...new Set(extractDiagramTypes(content).filter((type) => !isRegistered(type)))];
}