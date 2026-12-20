/**
 * Phase 1 factual corrections for City & Guilds 8715 Management and
 * Administration. Each `find` is the exact text that was published; each
 * `replace` is the corrected text now in the source files. `expect` is the
 * number of live record fields the text appears in (topic, platform cards,
 * questions and lesson answers), checked before anything is written.
 *
 * Applied with runCorrections in src/lib/contentCorrections.js — never through
 * the full course importer.
 */

const FINANCE = "Core — Finance for business managers";
const BC1 = "Business Context 1";
const BI = "BI 1.1";
const QC1 = "Quality Compliance 1";

export const NEW_CONTENT_NOTE =
  "Core component published: revision topics for the examined core plus employer-set project preparation. The City & Guilds 8715 specification (v1.5) organises the core into seven sections: Business Context; People; Quality and Compliance; Finance; Policies and Procedures; Project and Change Management; and Business Behaviours. Not every section is fully covered yet — we are still extending the course, so use the official specification for the complete content. The three occupational specialisms are published separately and appear only for the specialism you select. Content is platform-written revision material aligned to the City & Guilds 8715 specification — it is not official City & Guilds material, and the specification remains the source of truth.";

export const OLD_CONTENT_NOTE =
  "Core component written and published: nine topics covering the four core content areas plus employer-set project preparation. The three occupational specialisms are published separately and appear only for the specialism you select. Content is platform-written revision material aligned to the City & Guilds 8715 core content areas — it is not official City & Guilds material, and the specification remains the source of truth.";

export const PHASE1_CORRECTIONS = [
  // Finance for business managers
  {
    id: "finance-variance",
    topicRef: FINANCE,
    expect: 1,
    find: "- Variance = £2,760 − £2,400 = £276.\n- It is an adverse variance of £2,760 − £2,400 = £360 over... check: the overspend is £360. The variance is £360 adverse.",
    replace: "- Variance = £2,760 − £2,400 = £360.\n- Actual spending is above budget on a cost line, so the variance is **£360 adverse**.",
  },
  {
    id: "finance-capital-revenue",
    topicRef: FINANCE,
    expect: 1,
    find: "treating a capital purchase as a running cost understates the year's true running cost and overstates the profit.",
    replace:
      "treating a capital purchase as a running cost charges its whole cost to a single year, so that year's running costs are overstated and its reported profit is understated, while the later years that use the asset carry none of its cost and their profit is overstated.",
  },

  // Business Context 1
  {
    id: "bc1-smart",
    topicRef: BC1,
    expect: 1,
    find: "Well written objectives are **SMART**: measurable, measurable, achievable, relevant and time-bound.",
    replace: "Well written objectives are **SMART**: specific, measurable, achievable, relevant and time-bound.",
  },
  {
    id: "bc1-limited-liability",
    topicRef: BC1,
    expect: 1,
    find: "**Limited liability** means the owners' personal assets are protected if the organisation deems insolvent. A sole trader or ordinary partner is *unlimited* liable.",
    replace:
      "**Limited liability** means a company's owners (its shareholders) can lose only what they paid, or agreed to pay, for their shares: their personal assets are protected if the company becomes insolvent. A sole trader or an ordinary partner has *unlimited* liability, so their personal assets can be used to pay the business's debts.",
  },
  {
    id: "bc1-incorporation-liability",
    topicRef: BC1,
    expect: 1,
    find: "Incorporation limits liability to the company, protecting personal assets — the partners' main motive.",
    replace:
      "Once incorporated, the company is a separate legal person that owes its own debts, and each shareholder's liability is limited to what they paid, or agreed to pay, for their shares. Protecting personal assets is the partners' main motive.",
  },
  {
    id: "bc1-ownership-control",
    topicRef: BC1,
    expect: 1,
    find: "Ownership and control become separate: the partners become directors, and decisions are taken as the board rather than informally between partners.",
    replace:
      "The three partners would become the shareholders (the owners) and would usually also be appointed as the directors (who control the company). In law these are different roles, but in a small company the same people often hold both, so ownership and control are not separated in practice. What changes is that the company is a separate legal person and decisions are taken formally by the board, rather than informally between partners.",
  },
  {
    id: "bc1-check-feedback",
    topicRef: BC1,
    expect: 2,
    find: "Incorporation separates ownership from control: directors act for the company, and accounts must be filed publicly. Tax is still payable, as corporation tax.",
    replace:
      "A company is a separate legal person whose decisions are taken by its board of directors. Shareholders own it; in a small company they are often also the directors, so the same people may both own and control it. Accounts must be filed publicly, and tax is still payable, as corporation tax.",
  },

  // Business Improvement 1.1
  {
    id: "bi-timwoods-notes",
    topicRef: BI,
    expect: 1,
    find: "## The eight wastes (TIMWOOD)\nTransport, Inventory, Motion, Waiting, Over-production, Over-processing, Defects, Skills (unused talent).",
    replace:
      "## The eight wastes (TIMWOODS)\nTransport, Inventory, Motion, Waiting, Over-production, Over-processing, Defects, Skills (unused talent). Lean originally listed seven wastes (TIMWOOD); unused skills is now widely added as the eighth, which gives TIMWOODS.",
  },
  {
    id: "bi-timwoods-objective",
    topicRef: BI,
    exact: true,
    expect: 1,
    find: "Classify waste using TIMWOOD",
    replace: "Classify waste using the eight wastes (TIMWOODS)",
  },
  {
    id: "bi-timwoods-card",
    topicRef: BI,
    entities: ["Flashcard"],
    exact: true,
    expect: 1,
    find: "What does TIMWOOD stand for?",
    replace: "What does TIMWOODS stand for?",
  },

  // Quality Compliance 1 — the specification names PDSA
  {
    id: "qc1-pdsa-notes",
    topicRef: QC1,
    expect: 1,
    find: "- **PDCA (Deming) cycle** — Plan, Do, Check, Act. Small, repeated improvements beat one large change.",
    replace:
      "- **PDSA cycle** — Plan, Do, Study, Act: the improvement cycle named in the specification. It is the same four-stage cycle that many organisations call **PDCA** (Plan, Do, Check, Act); W. Edwards Deming, who popularised it, preferred 'Study' because that stage is about learning from the results, not just checking them. Small, repeated improvements beat one large change.",
  },
  {
    id: "qc1-pdsa-objective",
    topicRef: QC1,
    exact: true,
    expect: 1,
    find: "Apply the PDCA cycle to a process improvement",
    replace: "Apply the PDSA (Plan, Do, Study, Act) cycle to a process improvement",
  },
  {
    id: "qc1-pdsa-tip",
    topicRef: QC1,
    exact: true,
    expect: 1,
    find: "Use PDCA to structure an improvement answer — it is a ready-made sequence.",
    replace: "Use PDSA to structure an improvement answer — it is a ready-made sequence.",
  },
  {
    id: "qc1-pdsa-card-front",
    topicRef: QC1,
    entities: ["Flashcard"],
    exact: true,
    expect: 1,
    find: "What are the four stages of the PDCA cycle?",
    replace: "What are the four stages of the PDSA cycle?",
  },
  {
    id: "qc1-pdsa-card-back",
    topicRef: QC1,
    entities: ["Flashcard"],
    exact: true,
    expect: 1,
    find: "Plan, Do, Check, Act.",
    replace: "Plan, Do, Study, Act. The same cycle is also widely called PDCA (Plan, Do, Check, Act).",
  },
  {
    id: "qc1-pdsa-lesson-intro",
    topicRef: QC1,
    expect: 1,
    find: "**PDCA (plan–do–check–act)** is the workhorse:",
    replace: "**PDSA (plan–do–study–act)** is the workhorse. Many organisations call the same cycle PDCA (plan–do–check–act); the specification uses PDSA:",
  },
  {
    id: "qc1-pdsa-lesson-step",
    topicRef: QC1,
    expect: 1,
    find: "3. **Check** — compare the result with the baseline. Did it actually improve?",
    replace: "3. **Study** — compare the result with the baseline and learn from it. Did it actually improve, and why?",
  },
  {
    id: "qc1-pdsa-example",
    topicRef: QC1,
    expect: 1,
    find: "**Check.** Returns fall to 14 of 340 invoices",
    replace: "**Study.** Returns fall to 14 of 340 invoices",
  },
  {
    id: "qc1-pdsa-practise-prompt",
    topicRef: QC1,
    expect: 1,
    find: "Write one action for each PDCA stage, including a measure.",
    replace: "Write one action for each PDSA stage, including a measure.",
  },
  {
    id: "qc1-pdsa-model-answer",
    topicRef: QC1,
    expect: 1,
    find: "- **Check**: compare the average callback time",
    replace: "- **Study**: compare the average callback time",
  },
  {
    id: "qc1-pdsa-check-prompt",
    topicRef: QC1,
    expect: 2,
    find: "In PDCA, what should happen immediately after trialling a change on a small scale?",
    replace: "In PDSA, what should happen immediately after trialling a change on a small scale?",
  },
  {
    id: "qc1-pdsa-check-feedback",
    topicRef: QC1,
    expect: 2,
    find: "Check comes before act. Without comparing",
    replace: "Study comes before act. Without comparing",
  },
  {
    id: "qc1-pdsa-recap",
    topicRef: QC1,
    exact: true,
    expect: 1,
    find: "PDCA: define and measure, trial small, compare with baseline, standardise or adjust.",
    replace: "PDSA: define and measure, trial small, study the result against the baseline, standardise or adjust.",
  },

  // Student-facing course description
  {
    id: "spec-content-note",
    scope: "specification",
    exact: true,
    expect: 1,
    find: OLD_CONTENT_NOTE,
    replace: NEW_CONTENT_NOTE,
  },
];