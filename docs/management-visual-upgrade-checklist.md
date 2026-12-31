# Management and Administration — visual upgrade implementation checklist

**Course:** T Level Management and Administration, City & Guilds 8715 (specification v1.5)
**Companion document:** `docs/management-visual-audit.md` — the per-lesson audit this checklist is built from.
**Rule of engagement:** complete and quality-check this subject before any other subject is started.

---

## 0. Ground rules (apply to every item below)

- [ ] **Teaching text is not rewritten.** Visuals are added beside the existing explanation. Only captions, alt text and new activity instructions may be new text.
- [ ] **Lesson structure is unchanged:** Understand → Example → Practise → Check, with the existing check questions and model answers intact.
- [ ] **No answer is ever revealed by a visual** before the student commits to an answer.
- [ ] **No identifier changes:** lesson keys, topic references, specification ids and criterion links stay exactly as they are.
- [ ] **No student data is touched:** progress, completion, sessions, streaks, XP, card reviews, answer history.
- [ ] **No publishing and no status changes** without explicit approval.
- [ ] **Nothing is added that the specification does not require**, and no specialism content enters a core lesson.
- [ ] Every new visual meets the bar already set by the organisational structure explorer: keyboard reachable, screen-reader labelled, themed for light, dark and high contrast, reduced-motion aware, and readable when printed.
- [ ] A full test run and production build pass before each phase is signed off.

---

## 1. Phase 1 — Build the visual library

The audit found 40+ distinct diagrams and 18 interactive ideas. They are not 58 separate builds: they are **10 static primitives and 10 interactive primitives**, driven by per-lesson data. Build the primitives once, then each lesson is content, not code.

### 1.1 Static primitives

| ID | Primitive | Used for |
| --- | --- | --- |
| S1 | `DiagramFrame` — figure, caption, long description, print styling, theme tokens | Every static visual |
| S2 | `StageFlow` — ordered stages, vertical and horizontal, with optional arrows and labels | Lewin, Kotter, ADKAR, PDSA, DMAIC, employee lifecycle, record lifecycle, performance cycle, recruitment flow, policy approval, subject access request |
| S3 | `Quadrant` — 2×2 with axis labels and item placement | Mendelow, risk matrix, Eisenhower, Herzberg, SWOT |
| S4 | `Tree` — hierarchical branching | Work breakdown structure, organisation chart (tall), decision trees, cost classification |
| S5 | `ComparisonGrid` — models or options side by side with criteria rows | Methodologies, change models, contract arrangements, quality standards, coaching versus mentoring |
| S6 | `Chart` — bar, line, waterfall, break-even, histogram, baseline-versus-target | Cost behaviour, variance, cash flow, break-even, absence, utilisation, baseline |
| S7 | `Ladder` — ordered severity or maturity steps | Enforcement powers, CSR approaches, behaviour escalation, benchmarking |
| S8 | `Cycle` — circular process | PDSA, Scrum, development cycle, continuous improvement |
| S9 | `Swimlane` — process map across roles | Invoice process, meeting cycle, five-whys context, root-cause mapping |
| S10 | `Artefact` — a document or screen with numbered callouts | Policies, risk register, agenda and minutes, budget report, dashboard, code of conduct, job advert, cash forecast, bank reconciliation, filing convention, Companies House record |

### 1.2 Interactive primitives

| ID | Primitive | Interaction | Used by |
| --- | --- | --- | --- |
| I1 | `StructureExplorer` (existing — extend) | Choose a structure, select a role | BC1 l2 |
| I2 | `PlaceOnGrid` | Place items in quadrants, receive feedback | BC2 l1 Mendelow, Project 1 l2 risk matrix, People 2 l1 Herzberg, BS 1.2 Eisenhower |
| I3 | `StageOrder` | Arrange the stages of a model in the right order | Change l1 (Lewin, Kotter), Change l4 (ADKAR), QC1 l1 (PDSA), BS 1.1 (record lifecycle) |
| I4 | `AnalysisBuilder` | Assemble SWOT/PESTLE evidence, produce a justified recommendation | Change l2 |
| I5 | `Calculator` | Change inputs, see the result and its chart | Finance l1 variance, l2 cash flow, l3 break-even, Employer-set project l2 ROI |
| I6 | `ModelSelector` | Given a scenario, choose the model, see why it fits | Change l4, Project l3, QC2 l2 |
| I7 | `ProcessStepper` | Advance one step at a time through a cycle or chain | QC1 l1 PDSA, Project l3 DMAIC, BI 1.1 five-whys, TL 1.2 capability process |
| I8 | `Sorter` | Classify items into buckets | People 2 l1 factors, Finance l6 capital versus revenue, QC1 l1 maintain versus improve |
| I9 | `TAccount` | Post a transaction, see both sides | Finance l7 |
| I10 | `DashboardReader` | Read a dashboard, answer interpretation prompts | BC3 l4, Project l4, Finance l4, People 3 l5 |

### 1.3 Library tasks

- [ ] Create the static primitive components, each theme-token based and reduced-motion aware.
- [ ] Create the interactive primitives with keyboard-only operation (no drag required), `aria-live` feedback and a visible reset.
- [ ] Extend `InteractiveDiagram` to route every new type, and **make an unknown or mistyped diagram name visible in review** instead of silently rendering nothing (audit finding 4).
- [ ] Lazy-load diagram components so a lesson without visuals is unaffected, and confirm lesson load time is unchanged.
- [ ] Confirm every primitive renders correctly in light, dark and high-contrast modes, at 360 px, 768 px and 1280 px.
- [ ] Confirm every primitive has a text alternative that carries the same teaching, so a student without the diagram loses nothing.
- [ ] Add a component gallery route for internal review only (not linked from student navigation).

---

## 2. Phase 2 — The examined models (P1 diagrams)

These are the visuals a student must be able to recall and reproduce. Nothing else starts until this phase is complete.

- [ ] **Change Management 1 l1** — Lewin's three stages (S2); Kotter's eight steps (S2); resistance-to-response map (S3). *Size: M*
- [ ] **Change Management 1 l4** — six-model gallery: Lewin, Kotter, Nudge, McKinsey 7S, ADKAR, Kubler-Ross (S2, S4, S5, S8); model selector (I6). *Size: L — the single largest gap in the course*
- [ ] **Change Management 1 l2** — SWOT grid and PESTLE (S3, S5); analysis builder (I4). *Size: M*
- [ ] **Business Context 2 l1** — Mendelow power–interest matrix (S3); place-on-grid (I2); governance and assurance map (S4). *Size: M*
- [ ] **Business Context 1 l2** — extend the structure explorer with hierarchical/tall and a span-of-control control (I1); Handy culture quadrant (S3). *Size: M*
- [ ] **Project 1 l1** — work breakdown structure (S4); Gantt and milestones (S6). *Size: M*
- [ ] **Project 1 l2** — risk matrix (S3); place-on-grid (I2); risk register artefact (S10). *Size: M*
- [ ] **Project 1 l3** — methodology comparison (S5); Scrum cycle (S8); DMAIC flow (S2); selection decision tree (S4). *Size: M*
- [ ] **Project 1 l4** — fishbone, Pareto, Gantt and resource histogram pack (S9, S6); dashboard reader (I10). *Size: L*
- [ ] **Quality Compliance 1 l1** — PDSA cycle (S8); swimlane process map (S9); cost of poor quality tree (S4); process stepper (I7). *Size: L*
- [ ] **Quality Compliance 2 l1** — subject access request timeline (S2); audit evidence trail (S4). *Size: M*
- [ ] **Quality Compliance 2 l3** — enforcement ladder (S7); inspection readiness checklist (S10). *Size: S*
- [ ] **People 2 l1** — Tuckman stages (S2); Herzberg two factors (S3); sorter (I8). *Size: M*
- [ ] **People 3 l1** — management and leadership style spectrum (S5); capability versus conduct decision tree (S4); support sequence flow (S2). *Size: M*
- [ ] **People 3 l2** — employee lifecycle timeline (S2); discipline and dismissal decision tree (S4). *Size: M*
- [ ] **Core — Finance l1** — fixed, variable and stepped cost charts (S6); favourable/adverse variance visual (S6); variance calculator (I5) — **this lesson can finally use the existing budget laboratory**. *Size: M*
- [ ] **Core — Finance l2** — cash flow forecast with the trough (S6); calculator (I5); profit-versus-cash comparison (S5). *Size: M*
- [ ] **Core — Finance l3** — profit waterfall (S6); break-even chart (S6); calculator with margin of safety (I5). *Size: M*
- [ ] **Core — Finance l7** — double-entry T-accounts (I9); controls flowchart (S2). *Size: M*
- [ ] **Core — Policies and procedures l1** — policy development and approval flow (S2); version control visual (S10); policy artefact (S10). *Size: M*
- [ ] **BS 1.1** — record lifecycle (S2); retention schedule artefact (S10); stage order (I3). *Size: M*
- [ ] **BS 1.2** — meeting cycle (S8); Eisenhower matrix (S3); prioritisation (I2). *Size: M*
- [ ] **BI 1.1** — swimlane process map (S9); five-whys chain (S2); process stepper (I7); fishbone (S9). *Size: M*
- [ ] **TL 1.2** — performance cycle (S8); support-before-capability flowchart (S2). *Size: S*
- [ ] **Business Behaviours l2** — prioritisation matrix (S3, I2); escalation route (S2). *Size: S*
- [ ] **Employer-set project l2** — decision matrix (S5); ROI calculator (I5). *Size: S*

**Phase 2 gate:** all P1 lessons carry at least one diagram, every diagram has been checked line by line against the specification wording, and the whole subject passes the accessibility and theming checks.

---

## 3. Phase 3 — Process, decision and comparison visuals (P2)

- [ ] **Business Context 1 l1** — ownership and liability comparison (S5); legal-form decision tree (S4); Companies House artefact (S10).
- [ ] **Business Context 3 l1** — environment factor wheel (S8); sector comparison upgrade (S5).
- [ ] **Business Context 3 l2** — triple bottom line (S4); CSR approach ladder (S7).
- [ ] **Business Context 3 l3** — structure-choice decision tree (S4); liability diagram (S2).
- [ ] **Business Context 3 l5** — compliance process flow (S2); breach reporting decision tree and timeline (S4).
- [ ] **Business Context 3 l6** — manual versus automated process (S9); security control layers (S4).
- [ ] **Change Management 1 l3** — PDCA cycle (S8); Kaizen versus TQM comparison (S5).
- [ ] **People 1 l1** — channel richness visual (S5); annotated message artefacts (S10).
- [ ] **People 3 l3** — recruitment process flow (S2); contract comparison (S5); succession planning (S4).
- [ ] **People 3 l4** — equality, diversity and inclusion distinction (S4); recruitment funnel (S6).
- [ ] **People 3 l5** — wellbeing factors and interventions matrix (S5); absence trend chart (S6).
- [ ] **People 3 l6** — induction timeline (S2); development cycle (S8); coaching versus mentoring (S5).
- [ ] **People 3 l7** — conflict escalation flow (S2); communication record decision tree (S4).
- [ ] **Quality Compliance 2 l2** — certification cycle (S8); standard, certification or regulator comparison (S5).
- [ ] **Employer-set project l1** — research method decision tree (S4); plan-on-a-page template (S10).
- [ ] **Core — Finance l4** — report selector (S5); variance bridge (S6).
- [ ] **Core — Finance l5** — funding decision tree (S4); cost and risk comparison (S5).
- [ ] **Core — Finance l6** — capital versus revenue visual (S5); cost classification sorter (I8).
- [ ] **BI 1.2** — baseline and target chart (S6); embedding checklist (S10).
- [ ] **TL 1.1** — delegation decision tree (S4); leadership style spectrum (S5).
- [ ] **Business Behaviours l1** — communication type comparison (S5); audience adaptation matrix (S3).
- [ ] **Business Behaviours l3** — code of conduct artefact (S10); proportionate challenge decision tree (S4).

---

## 4. Phase 4 — Workplace artefacts and visual questions

### 4.1 Scenario artefacts (the documents students will meet at work)

- [ ] Organisation charts for two contrasting businesses — BC1 l2
- [ ] Governance and assurance map for a hospital trust — BC2 l1
- [ ] Strategy-on-a-page with objectives, KPIs and review dates — BC3 l4
- [ ] Breach notification timeline and due diligence checklist — BC3 l5
- [ ] One message written for three audiences, annotated — People 1 l1
- [ ] Job advert, shortlisting matrix and contract summary — People 3 l3
- [ ] Absence report and employee assistance leaflet — People 3 l5
- [ ] Project charter, Gantt baseline and completed risk register — Project 1 l1 and l2
- [ ] Project dashboard with RAG status, budget burn and utilisation — Project 1 l4
- [ ] Swimlane invoice process with the error point marked — QC1 l1
- [ ] Subject access request file and audit evidence log — QC2 l1
- [ ] Budget-versus-actual report, cash forecast and bank reconciliation — Finance l1, l2, l7
- [ ] Version-controlled policy with approval block — Policies and procedures l1
- [ ] Filing convention and retention schedule — BS 1.1
- [ ] Agenda, minutes and action log from one meeting — BS 1.2
- [ ] Baseline chart with target and benefits tracking — BI 1.2
- [ ] Completed performance review form and feedback note — TL 1.2
- [ ] House style guide and code of conduct extract — Business Behaviours l1 and l3

### 4.2 Visual knowledge-check questions

The first new question type — added to lessons that already have diagrams, never replacing an existing question:

- [ ] Order the stages (Kotter, Lewin, ADKAR) — Change l1, l4
- [ ] Place the risks and choose the response — Project 1 l2
- [ ] Sequence the tasks and identify the critical dependency — Project 1 l1
- [ ] Assign stakeholders to quadrants — BC2 l1
- [ ] Choose the next PDSA step — QC1 l1
- [ ] Read a variance, a cash forecast and a break-even chart — Finance l1, l2, l3
- [ ] Order the record lifecycle and set a retention period — BS 1.1
- [ ] Choose the next step in a capability process — TL 1.2
- [ ] Build a five-step cause chain — BI 1.1
- [ ] Judge performance from a KPI dashboard — BC3 l4

---

## 5. Phase 5 — Topic hubs

- [ ] **Business Context 3** — write the missing revision notes (currently 41 words) with one summary visual, and seed topic cards and questions.
- [ ] **People 3** — write the missing revision notes (currently 53 words) with one summary visual, and seed topic cards and questions.
- [ ] **Business Behaviours** — write the missing revision notes (currently 1 word).
- [ ] Check the remaining 17 topic hubs for one summary visual each, so a topic page never opens on text alone.

---

## 6. Definition of done — per lesson

A lesson is complete only when all of these are true:

- [ ] Its diagrams are factually correct against specification v1.5, checked by a second reviewer.
- [ ] Every diagram has a caption and a text alternative that teaches the same content.
- [ ] The diagram sits where the explanation needs it, not appended at the end.
- [ ] The original teaching text is unchanged, and no existing check question or model answer was altered.
- [ ] The interactive, if any, is usable with a keyboard alone, has visible focus, an `aria-live` result and a reset.
- [ ] Light, dark and high contrast all pass, at phone, tablet and desktop widths.
- [ ] Nothing reveals an answer before the student commits.
- [ ] The lesson opens, completes and records progress exactly as before — verified with a dedicated test account, never a real student.
- [ ] Print and screen-reader checks pass.
- [ ] The lesson appears on the tracker below as signed off.

---

## 7. Tracker — all 50 lessons

| ✔ | Topic | Lesson | Phase | Additions | Size |
| --- | --- | --- | --- | --- | --- |
| ☐ | BC1 | l1 Purpose and ownership | 3 | Ownership comparison, legal-form tree, Companies House artefact | M |
| ☐ | BC1 | l2 Structure and culture | 2 | Explorer extension, Handy quadrant | M |
| ☐ | BC2 | l1 Mapping stakeholders | 2 | Mendelow matrix, governance map | M |
| ☐ | BC3 | l1 Organisations and environments | 3 | Environment wheel, sector comparison | S |
| ☐ | BC3 | l2 CSR and impact | 3 | Triple bottom line, CSR ladder | S |
| ☐ | BC3 | l3 Legal entities and structure | 3 | Structure decision tree, liability diagram | M |
| ☐ | BC3 | l4 Objectives and KPIs | 3 | KPI dashboard, cascade diagram | M |
| ☐ | BC3 | l5 Legislation and compliance | 3 | Compliance flow, breach tree | M |
| ☐ | BC3 | l6 Digital technologies | 3 | Manual versus automated, security layers | S |
| ☐ | Project 1 | l1 Planning a project | 2 | WBS, Gantt, milestones | M |
| ☐ | Project 1 | l2 Risk and issues | 2 | Risk matrix, register artefact | M |
| ☐ | Project 1 | l3 Methodologies | 2 | Comparison, Scrum, DMAIC, decision tree | M |
| ☐ | Project 1 | l4 Project tools | 2 | Fishbone, Pareto, Gantt, histogram, dashboard | L |
| ☐ | Change | l1 Lewin and Kotter | 2 | Lewin, Kotter, resistance map | M |
| ☐ | Change | l2 SWOT and PESTLE | 2 | SWOT, PESTLE, analysis builder | M |
| ☐ | Change | l3 Kaizen and TQM | 3 | PDCA, comparison | S |
| ☐ | Change | l4 Change models | 2 | Six-model gallery, model selector | L |
| ☐ | People 1 | l1 Channel, tone, format | 3 | Channel visual, message artefacts | S |
| ☐ | People 2 | l1 Teams and motivation | 2 | Tuckman, Herzberg, sorter | M |
| ☐ | People 3 | l1 Managing and leading | 2 | Styles spectrum, capability/conduct tree, scenario board | M |
| ☐ | People 3 | l2 Employment legislation | 2 | Lifecycle timeline, dismissal tree | M |
| ☐ | People 3 | l3 Recruitment and contracts | 3 | Recruitment flow, contract comparison, succession | M |
| ☐ | People 3 | l4 Equality and inclusion | 3 | Distinction diagram, recruitment funnel | S |
| ☐ | People 3 | l5 Wellbeing | 3 | Factors matrix, absence chart | S |
| ☐ | People 3 | l6 Development and CPD | 3 | Induction timeline, development cycle, coaching/mentoring | M |
| ☐ | People 3 | l7 Team working | 3 | Conflict flow, records tree | S |
| ☐ | QC1 | l1 Quality management | 2 | PDSA, swimlane, cost of poor quality, stepper | L |
| ☐ | QC2 | l1 Compliance and audit | 2 | Request timeline, evidence trail | M |
| ☐ | QC2 | l2 Standards and accreditation | 3 | Certification cycle, comparison | S |
| ☐ | QC2 | l3 Inspections and enforcement | 2 | Enforcement ladder, readiness checklist | S |
| ☐ | ESP | l1 Research and presenting | 3 | Research tree, plan template | S |
| ☐ | ESP | l2 Research and evaluation | 2 | Decision matrix, ROI calculator | S |
| ☐ | Finance | l1 Budgets and variances | 2 | Cost charts, variance visual, calculator | M |
| ☐ | Finance | l2 Cash flow and controls | 2 | Forecast chart, calculator | M |
| ☐ | Finance | l3 Statements and calculations | 2 | Profit waterfall, break-even chart, calculator | M |
| ☐ | Finance | l4 Reporting and analysis | 3 | Report selector, variance bridge | S |
| ☐ | Finance | l5 Sources of finance | 3 | Funding tree, cost/risk comparison | S |
| ☐ | Finance | l6 Expenditure and budgeting | 3 | Capital/revenue visual, cost sorter | S |
| ☐ | Finance | l7 Tracking and bookkeeping | 2 | T-accounts, controls flow | M |
| ☐ | Policies | l1 Policies and procedures | 2 | Approval flow, version control, policy artefact | M |
| ☐ | BS 1.1 | Administrative systems and records | 2 | Record lifecycle, retention artefact | M |
| ☐ | BS 1.2 | Meetings, customers, priorities | 2 | Meeting cycle, Eisenhower | M |
| ☐ | BI 1.1 | Process mapping and root cause | 2 | Swimlane, five-whys, stepper | M |
| ☐ | BI 1.2 | Baseline and embedding | 3 | Baseline chart, embedding checklist | S |
| ☐ | TL 1.1 | Leading and delegating | 3 | Delegation tree, style spectrum | S |
| ☐ | TL 1.2 | Performance management | 2 | Performance cycle, capability flow | S |
| ☐ | BB | l1 Professional communication | 3 | Type comparison, audience matrix | S |
| ☐ | BB | l2 Self-management | 2 | Prioritisation matrix, escalation route | S |
| ☐ | BB | l3 Codes of conduct and ethics | 3 | Conduct artefact, challenge tree | S |
| ☐ | BB | l4 Integrity and trust | 3 | Trust visual, repair flow | S |

---

## 8. Final quality gate before moving to another subject

- [ ] Every one of the 50 lessons has at least one visual, and every P1 lesson has the specific model diagrams named in the audit.
- [ ] A second reviewer has checked every diagram and figure against specification v1.5.
- [ ] A dedicated test account has completed a full journey: enrol, choose a specialism, open a lesson with a diagram, complete a visual question, finish the lesson, check progress, view flashcards, sign out and back in.
- [ ] No real student record was used for testing, and no progress record changed as a side effect of the build.
- [ ] The full automated test suite passes, including the content, access and isolation suites, and the production build succeeds.
- [ ] A content diff shows no teaching paragraph was altered — additions only.
- [ ] Business Context 3, People 3 and Business Behaviours now have proper revision notes.
- [ ] Light, dark and high contrast have been checked on every new visual at three viewport widths.
- [ ] Nothing has been published, and no topic status has changed, without explicit approval.
- [ ] The upgrade is signed off in writing before any other subject is started.
