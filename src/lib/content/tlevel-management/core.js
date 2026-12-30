// T Level Management and Administration (City & Guilds 8715) — core component.
// Platform-written revision content aligned to all seven published core sections:
// business context, people, quality and compliance, finance, policies and procedures,
// project and change management, and business behaviours, plus employer-set project preparation.

export const coreMeta = {
  slug: "t-level-management-and-administration",
  awardingBody: "City & Guilds",
  code: "8715",
  title: "T Level Technical Qualification in Management and Administration",
  version: "Specification v1.5 (City & Guilds 8715-30 core)",
  specUrl:
    "https://www.cityandguilds.com/qualifications-and-apprenticeships/business-skills/business-admin-and-public-services/8715-t-level-technical-qualification-in-management-and-administration",
  summary:
    "Core business context, project and change management, professional behaviours and quality and compliance, with preparation for the knowledge tests and the employer-set project.",
  contentNote:
    "AVT Study teaching content for the City & Guilds 8715-30 core and employer-set project preparation is mapped against all 38 core criteria in specification v1.5. The source course includes 44 lessons across the seven core sections (Business Context; People; Quality and Compliance; Finance; Policies and Procedures; Project and Change Management; and Business Behaviours) and project preparation, and not every one of those lessons is open to students yet; each mapped criterion is linked to specific teaching and learner practice. This mapping is an internal quality-control aid, not an awarding-body endorsement or a substitute for checking the current official specification. The three occupational specialisms are separate and should only be studied by learners taking the relevant specialism. Content is platform-written by AVT Study and is not official City & Guilds material.",
};

export const coreTopics = [
  {
    ref: "Business Context 1",
    title: "Organisational types, purposes and cultures",
    component: "Core component — examined content",
    summary: "How organisations are owned, why they exist and how their culture shapes the way work gets done.",
    minutes: 45,
    notes: `## Why this matters
Every core exam question sits inside an organisation. Naming its type, purpose and culture correctly is often the difference between a general answer and one that applies to the scenario you were given.

## Types of organisation
| Type | Owned and controlled by | Main purpose | Typical finance |
| --- | --- | --- | --- |
| Sole trader | One person | Trade and keep profit | Owner's savings, retained profit |
| Partnership | Two or more partners | Trade, shared risk | Partners' capital |
| Private limited company (Ltd) | Shareholders (often a small group) | Trade and grow | Share capital, retained profit |
| Public limited company (plc) | Public shareholders | Trade, listed on a stock exchange | Share issues, retained profit |
| Public sector body | Government and taxpayers | Public service, not profit | Taxation and government funding |
| Charity / social enterprise | Trustees or members | A social or environmental mission | Grants, donations, trading surplus |

**Limited liability** means a company's owners (its shareholders) can lose only what they paid, or agreed to pay, for their shares: their personal assets are protected if the company becomes insolvent. A sole trader or an ordinary partner has *unlimited* liability, so their personal assets can be used to pay the business's debts.

## Purpose: from mission to cause
- **Mission** — why the organisation exists, in one sentence.
- **Vision** — the future state it is working towards.
- **Values** — the behaviours it expects, e.g. integrity, customer first, sustainability.
- **Objectives** — specific, measurable steps towards the mission. Well written objectives are **SMART**: specific, measurable, achievable, relevant and time-bound.
- **Strategy** — the long-term plan that decides where resources go.

Objectives cascade: corporate objectives are broken into team objectives, which become individual targets used in appraisal.

## Culture
Handy's four cultures describe where power sits:

- **Power culture** — control radiates from one central figure; fast decisions, risk of bottlenecks.
- **Role culture** — procedures, job descriptions and hierarchy rule; consistent but slow to change.
- **Task culture** — teams form around projects; flexible and innovative, weaker on consistency.
- **Person culture** — the individual is central (common in professional practices such as law or medicine).

Culture is shaped by leadership style, structure, size, history and sector. It shows in what an organisation rewards, tolerates and talks about.

## Structure
- **Hierarchical / tall** — many layers, narrow span of control, close supervision, slower communication.
- **Flat** — few layers, wide span of control, faster decisions, more delegation.
- **Functional** — grouped by specialism (finance, operations, HR).
- **Matrix** — people report to a function and a project; good for projects, risk of conflicting priorities.

## Worked example
A 40-person accountancy practice becomes a private limited company. Ownership moves from the partners to shareholders, liability becomes limited, finance can be raised by issuing shares, and the informal power culture must adopt formal roles and procedures — a shift towards a role culture that long-standing staff may resist.

## Exam technique
Name the type, then say what that means for the scenario: who decides, who pays, who is accountable. Two linked consequences beat a list.`,
    objectives: [
      "Distinguish private, public and third sector organisations by ownership, purpose and finance",
      "Explain limited liability and its consequences for owners",
      "Apply Handy's cultural types to a given organisation",
      "Compare hierarchical, flat, functional and matrix structures",
      "Link mission, vision, values and SMART objectives into one coherent chain",
    ],
    keyTerms: [
      "Mission — the organisation's enduring purpose, why it exists",
      "Vision — the future state the organisation is trying to reach",
      "Limited liability — owners are liable only for the capital they invested",
      "Span of control — the number of people reporting to one manager",
      "Chain of command — the line of authority from the top to the bottom",
      "Social enterprise — a business trading to fund a social mission",
    ],
    misconceptions: [
      "Assuming public sector organisations have no targets. They have performance targets and budgets, just not profit.",
      "Treating culture as decoration. Culture changes how quickly decisions are made and whether projects land.",
      "Saying 'a plc is bigger than a Ltd'. Ownership and share listing are the defining difference, not headcount.",
    ],
    examTips: [
      "Use the scenario's own words for the organisation rather than generic 'the business'.",
      "When asked to recommend, give the recommendation, one reason, and one risk of it.",
      "Link culture to behaviour you can observe: meetings, decision speed, who signs off what.",
    ],
    cards: [
      { front: "What does limited liability mean for a company's owners?", back: "They are only liable for the money they invested — personal assets are protected if the company fails.", difficulty: "easy" },
      { front: "Which Handy culture is driven by procedures, job descriptions and hierarchy?", back: "Role culture — consistency comes from rules, but change is slow.", difficulty: "medium" },
      { front: "Give one advantage and one disadvantage of a wide span of control.", back: "Advantage: fewer management layers, faster decisions and lower cost. Disadvantage: less supervision and support for each team member.", difficulty: "medium" },
      { front: "How do mission, vision and objectives relate?", back: "Mission is the enduring purpose, vision is the future state, and objectives are measurable targets that move the organisation towards the vision.", difficulty: "medium" },
      { front: "Why can a matrix structure create conflict?", back: "Staff report to both a function manager and a project manager, so priorities and instructions can clash.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        prompt: "A growing charity is considering becoming a social enterprise. Explain two ways this change could affect how the organisation is run.",
        answer: "A social enterprise earns income by trading rather than relying mainly on grants, so it must price services, manage costs and report a surplus — bringing commercial discipline into planning and budgeting. Its ownership and governance also change: trustees are usually replaced or supplemented by a board accountable for trading performance, so decisions about what to deliver may be weighed against financial viability, even though the social mission remains the purpose.",
        explanation: "Strong answers name the change (trading income, governance) and then trace a consequence for day-to-day running.",
        markPoints: [
          "Trading income replaces or reduces dependence on grants",
          "Requires pricing, costing and surplus management",
          "Governance becomes accountable for trading performance",
          "Mission retained but decisions weighed against financial viability",
        ],
        marks: 4,
        ao: "AO2",
      },
      {
        type: "apply",
        difficulty: "hard",
        prompt: "A long-established insurance firm has many management layers, detailed procedures and a strict approval process. Staff say new ideas 'disappear'. Identify the culture and structure, and explain one effect on the firm's ability to respond to a new competitor.",
        answer: "The firm shows a role culture within a tall hierarchical structure: authority flows through layers and behaviour is governed by procedure. Responding to a new competitor requires fast decisions and experimentation, but ideas must pass through several approval levels and fit existing procedures, so the response is slow and staff stop proposing ideas. The firm may keep consistency and control, but it risks losing market share to a faster competitor.",
        explanation: "Identify, then link the feature to the outcome. Naming the culture without the consequence earns little.",
        markPoints: [
          "Role culture identified",
          "Tall hierarchical structure with narrow spans of control",
          "Multiple approval layers slow decision making",
          "Ideas filtered out, reducing innovation and responsiveness",
          "Consistency and control retained as the trade-off",
        ],
        marks: 5,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "Business Context 2",
    title: "Stakeholders, governance and organisational impact",
    component: "Core component — examined content",
    summary: "Who has an interest in an organisation, how it is governed and the effect it has on society and the environment.",
    minutes: 35,
    notes: `## Stakeholders
A stakeholder is anyone affected by, or able to affect, the organisation.

**Internal:** owners and shareholders, managers, employees, trade unions.
**External:** customers, suppliers, competitors, lenders, government and regulators, local community, pressure groups.

| Stakeholder | Main interest | Likely influence |
| --- | --- | --- |
| Shareholders | Return on investment | High — can replace the board |
| Employees | Pay, security, fair treatment | Medium — through unions and turnover |
| Customers | Quality, price, reliability | High — they can leave |
| Regulators | Compliance | High — can restrict trading |
| Local community | Environment, jobs, nuisance | Variable — rises with visible impact |

**Stakeholder mapping** plots interest against influence. High interest and high influence must be managed closely; low interest and low influence can be monitored.

### Conflict between stakeholders
Shareholders may want cost cuts that employees resist; customers want low prices that suppliers cannot absorb. Most management decisions are a trade-off, and the strongest answers name the trade-off rather than claiming everyone wins.

## Governance
Governance is the system of rules, roles and accountability by which an organisation is directed and controlled.

- **Board of directors** — sets strategy and appoints senior executives; non-executives challenge and scrutinise.
- **Accountability** — someone must answer for performance and for compliance.
- **Transparency** — decisions and finances are recorded and reported.
- **Controls** — segregation of duties, authorisation limits, risk registers, internal audit.
- **Policies** — the standing rules that turn governance into daily practice.

Good governance separates the person who approves a payment from the person who makes it. Poor governance concentrates authority and removes the check that error reveals itself.

## Organisational impact
- **Economic:** employment, wages, tax, local supply chains, investment.
- **Social:** skills, wellbeing, community facilities, ethical sourcing, accessibility.
- **Environmental:** emissions, energy and water use, waste, packaging, transport.
- **Reputation** links all three: an impact that becomes public affects trust, sales and the ability to recruit.

**Corporate social responsibility (CSR)** is the organisation's voluntary commitment beyond legal minimums. It is credible only when it changes decisions — a policy that costs nothing and changes nothing is not CSR.

## Worked example
A distribution company plans a new depot. Residents (high interest, low influence alone) raise traffic concerns, the local authority (high influence) controls planning permission, and customers (high influence on revenue) want faster delivery. The strongest plan addresses access routes, consultation and delivery times, because ignoring the residents risks refusal of planning permission through the authority.

## Exam technique
Identify the stakeholder, state their interest, then state the consequence of ignoring them. Three linked steps per stakeholder.`,
    objectives: [
      "Classify internal and external stakeholders and their interests",
      "Use a stakeholder map to prioritise engagement",
      "Explain the purpose of a board and the principle of accountability",
      "Analyse the social, environmental and economic impact of an organisation's decisions",
      "Evaluate a decision as a trade-off between competing stakeholders",
    ],
    keyTerms: [
      "Stakeholder — any party affected by or able to affect the organisation",
      "Governance — the rules, roles and accountability used to direct and control an organisation",
      "Accountability — the obligation to answer for performance and compliance",
      "Non-executive director — a board member who scrutinises rather than manages",
      "Corporate social responsibility — voluntary commitment beyond legal minimums",
      "Stakeholder mapping — plotting stakeholders by interest and influence",
    ],
    misconceptions: [
      "Assuming shareholders are the only stakeholder that matters — regulators and customers can stop an organisation trading.",
      "Treating CSR as publicity — if it does not change a decision or a cost, it is not a commitment.",
      "Believing stakeholder interests can all be satisfied at once; most decisions are trade-offs.",
    ],
    examTips: [
      "Use the stakeholder map to justify why one group is prioritised over another.",
      "Name the mechanism of influence (planning permission, purchasing, industrial action, regulation), not just 'they are important'.",
      "For evaluate questions, give a judgement and the condition under which it would change.",
    ],
    cards: [
      { front: "Define a stakeholder.", back: "Any individual or group affected by, or able to affect, the decisions and activities of an organisation.", difficulty: "easy" },
      { front: "What does a non-executive director do?", back: "Sits on the board to scrutinise and challenge executive decisions, bringing independent judgement without managing day to day.", difficulty: "medium" },
      { front: "Which axis pair is used in stakeholder mapping?", back: "Interest (how much they care) against influence (how much power they have).", difficulty: "easy" },
      { front: "Give an example of a trade-off between two stakeholder groups.", back: "Cutting costs to protect shareholder returns may reduce staffing levels, which employees and their union oppose.", difficulty: "medium" },
      { front: "Why is governance important to lenders?", back: "It gives assurance that decisions are accountable and controlled, which reduces the risk of lending.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "analyse",
        difficulty: "medium",
        prompt: "A supermarket plans to replace staffed checkouts with self-service tills. Analyse the impact on two stakeholder groups.",
        answer: "Customers gain speed and choice, and the supermarket reduces staffing costs, which supports profit and potentially lower prices. Employees and their representatives lose roles and face redeployment or redundancy, which affects income, morale and trust in the employer, and can lead to industrial action or reputational damage. The local community may see reduced entry-level employment. The supermarket must weigh the cost saving against the risk of staff resistance and negative publicity.",
        explanation: "Each stakeholder needs a concrete effect, not a label. Naming the trade-off shows analysis.",
        markPoints: [
          "Customers: faster checkout, more choice",
          "Organisation: lower staffing costs, improved margin",
          "Employees: job losses, redeployment, lower morale",
          "Community: fewer entry-level jobs",
          "Trade-off between efficiency and workforce impact",
        ],
        marks: 5,
        ao: "AO3",
      },
      {
        type: "evaluate",
        difficulty: "hard",
        prompt: "A clothing retailer wants to publish a sustainability report claiming its supply chain is ethical. Evaluate the risks of doing so without independent verification.",
        answer: "A verified claim builds trust with customers, investors and regulators, and can justify higher prices. Publishing an unverified claim risks being contradicted by evidence: if a supplier is found using unsafe or underpaid labour, the gap between claim and reality damages reputation more than silence would, and may attract regulator or campaigner attention. It also weakens internal pressure to improve, because the report already says the work is done. The claim is therefore only defensible with independent audit, published criteria and a commitment to act on findings.",
        explanation: "Judgement plus condition — 'only defensible if…' — is what separates evaluation from description.",
        markPoints: [
          "Trust and reputational benefit of a credible claim",
          "Risk of contradiction by evidence, amplified by the claim",
          "Regulatory and campaigner scrutiny",
          "Weakens internal incentive to improve",
          "Condition: independent verification and published criteria",
        ],
        marks: 6,
        ao: "AO4",
      },
    ],
  },
  {
    ref: "Business Context 3",
    title: "Business environment, impact, governance and digital change",
    component: "Core component — examined content",
    summary: "The external environment, CSR, legal entity types, objectives and strategy, regulatory frameworks and the impact of digital technologies.",
    minutes: 195,
    notes: `This topic extends Business Context 1 and 2. It teaches how organisations operate in changing environments, their economic/social/environmental impacts, legal structures, objectives and strategy, compliance frameworks and digital transformation. Learners should apply concepts to different organisation types and explain operational consequences.`,
    objectives: [
      "Analyse regional, political, social, economic, technological and cultural environments",
      "Evaluate economic, social and environmental impacts and CSR approaches",
      "Compare legal entity types, liability, governance and reasons for choosing a structure",
      "Translate organisational aims into SMART objectives, strategies, plans and KPIs",
      "Explain major regulatory frameworks, regulator roles and compliance systems",
      "Evaluate the cost, training, process and operational impacts of emerging technologies"
    ],
    keyTerms: [
      "CSR — organisational responsibility for the economic, social and environmental effects of its activities",
      "Circular economy — keeping products and materials in use through repair, reuse, refurbishment and recycling",
      "Legal entity — a form under which an organisation is legally recognised",
      "SMART objective — specific, measurable, achievable, relevant and time-bound",
      "Due diligence — reasonable steps to understand and manage risks"
    ],
    misconceptions: [
      "A social enterprise is not one specific legal form",
      "A franchise is a contractual business model, not a legal entity type",
      "Limited liability does not remove all director or organisational responsibilities",
      "A CSR claim must be supported by evidence and not merely marketing",
      "Technology does not improve performance automatically; processes, training and security must be addressed"
    ],
    examTips: [
      "Distinguish sector, legal entity, purpose and business model",
      "Link external factors to specific operational consequences and management responses",
      "Evaluate CSR using evidence and consider economic, social and environmental effects",
      "When comparing legal forms, discuss ownership, liability, governance, finance and reporting",
      "For technology questions, evaluate cost, training, process change, security and operational effectiveness"
    ]
  },
  {
    ref: "Project 1",
    title: "Project planning, tools, methodologies and risk",
    component: "Core component — examined content",
    summary: "How projects are initiated, planned, governed, scheduled, resourced, delivered, monitored and evaluated using appropriate methodologies and tools.",
    minutes: 101,
    notes: `## What a project is
A project is a temporary piece of work with a defined start and end, a specific outcome, and constraints of **time, cost and quality** (the "triple constraint"). Change one and the others move.

## The project lifecycle
1. **Initiation** — business case, objectives, scope, sponsor.
3. **Planning** — schedule, resources, budget, risks, quality criteria.
5. **Delivery** — doing the work, tracking progress, managing issues.
7. **Closure** — handover, evaluation, lessons learned.

## The brief and scope
A brief states the outcome, success criteria, budget, deadline and constraints. **Scope** defines what is included. **Scope creep** is uncontrolled expansion of the work — the most common cause of late, over-budget projects. It is controlled by change control: a documented request, assessed for cost and time impact, then approved or rejected.

## Planning tools
- **Work breakdown structure (WBS)** — splits the outcome into deliverable packages until each can be estimated.
- **Gantt chart** — bars show tasks against time, with dependencies and milestones visible.
- **Critical path** — the longest chain of dependent tasks; it sets the shortest possible duration. Delay on the critical path delays the whole project.
- **Milestones** — zero-duration checkpoints for sign-off.
- **RACI** — who is Responsible, Accountable, Consulted, Informed for each task.

## Resourcing and cost
Estimate by task from the WBS. Include people (hours × rate), materials, equipment, licences and contingency. A **contingency** allowance covers identified risk; it is not a slush fund for poor estimating.

## Risk
A risk is an uncertain event that would affect the project if it happened.

| Risk | Likelihood | Impact | Response |
| --- | --- | --- | --- |
| Key developer leaves | Medium | High | Cross-train a second developer; document work |
| Supplier delivers late | Medium | Medium | Order earlier; identify an alternative supplier |
| Requirements change | High | High | Change control; fixed sign-off gates |

Responses: **avoid** (change the plan), **reduce** (mitigate), **transfer** (insure or contract), **accept** (monitor). A **risk register** records owner, likelihood, impact and response, and is reviewed at each project meeting.

## Monitoring
Track progress against the baseline: percentage of deliverables complete, spend against budget, and milestone dates. **Earned value** compares work completed with work planned and money spent. Report **exceptions** — variance beyond tolerance — to the sponsor early.

## Worked example
A six-week office move has tasks: plan (1 week) → order furniture (3 weeks lead time) → install (1 week) → migrate IT (1 week) → handover (2 days). Furniture lead time is the critical path; starting it late moves the handover date one-for-one. Mitigation: place the order in week 1, before the detailed plan is finished.

## Exam technique
For a scenario, identify the constraint (time, cost or quality), name the tool that controls it, and state what happens without it.`,
    objectives: [
      "Define a project's outcome, constraints and success criteria from a brief",
      "Build a work breakdown structure and identify a critical path",
      "Explain how change control prevents scope creep",
      "Assess risk using likelihood and impact and select a response",
      "Recommend monitoring and reporting controls for a project",
    ],
    keyTerms: [
      "Scope creep — uncontrolled expansion of project work beyond the agreed brief",
      "Critical path — the longest sequence of dependent tasks, which sets the minimum duration",
      "Milestone — a checkpoint with no duration used for sign-off",
      "Risk register — a log of risks with owner, likelihood, impact and response",
      "Contingency — time or money reserved to cover identified risk",
      "Change control — the documented process for assessing and approving scope changes",
    ],
    misconceptions: [
      "That the critical path is the most important task — it is the longest chain of dependencies, which may include routine work.",
      "That contingency means the budget is not really fixed; it covers identified risks and is released only against them.",
      "That a Gantt chart shows dependencies clearly on its own — it shows timing, and dependencies still need stating.",
    ],
    examTips: [
      "Name the tool and the decision it supports, not just the tool.",
      "For risk questions, always give a response, not only a description of the risk.",
      "Quantify where the scenario gives numbers — a one-week delay to a six-week project is 17% of the schedule.",
    ],
    cards: [
      { front: "What is scope creep?", back: "The uncontrolled expansion of project work beyond the agreed brief, usually causing delay and overspend.", difficulty: "easy" },
      { front: "What does the critical path tell a project manager?", back: "The longest chain of dependent tasks, and therefore the shortest possible project duration; any delay on it delays the whole project.", difficulty: "medium" },
      { front: "Name the four standard risk responses.", back: "Avoid, reduce (mitigate), transfer and accept.", difficulty: "medium" },
      { front: "What is the purpose of a work breakdown structure?", back: "To split the project outcome into deliverable packages small enough to estimate, schedule and assign.", difficulty: "easy" },
      { front: "How does change control protect a project?", back: "It requires each change to be documented, assessed for cost and time impact, then approved or rejected before work starts.", difficulty: "medium" },
      { front: "Why is a milestone useful when it has no duration?", back: "It creates a clear sign-off point that progress and payment can be measured against.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        prompt: "A project has tasks: A (3 days), B (4 days, after A), C (2 days, after A), D (5 days, after B and C). Identify the critical path and the minimum project duration.",
        answer: "Path A→B→D = 3 + 4 + 5 = 12 days. Path A→C→D = 3 + 2 + 5 = 10 days. The critical path is A→B→D at 12 days, so the minimum duration is 12 days. Task C has 2 days of float, because it can finish up to 2 days later without delaying D.",
        explanation: "Add each dependent chain, compare, then state float for the non-critical branch.",
        markPoints: [
          "Path A→B→D = 12 days",
          "Path A→C→D = 10 days",
          "Critical path A→B→D",
          "Minimum duration 12 days",
          "Task C has 2 days float",
        ],
        marks: 4,
        ao: "AO2",
      },
      {
        type: "scenario",
        difficulty: "hard",
        prompt: "Two weeks into a ten-week project to introduce a new booking system, the client asks for online payments to be added. Explain how the project manager should respond and why.",
        answer: "The manager should raise a change request through change control: document the requirement, estimate the additional build, testing and security work, and identify the effect on the critical path and budget. The request then goes to the sponsor to approve, defer to a later phase, or reject. Accepting the change informally would create scope creep, shifting the delivery date without agreement and risking the quality of the original scope. If approved, the baseline, plan and risk register are re-baselined so progress is measured against the new agreement.",
        explanation: "The process (request → assess → decide) and the reason (protecting the baseline) both earn marks.",
        markPoints: [
          "Raise a documented change request",
          "Assess impact on time, cost and quality",
          "Refer to sponsor for approval, deferral or rejection",
          "Avoid informal acceptance (scope creep)",
          "Update baseline, plan and risk register if approved",
        ],
        marks: 5,
        ao: "A3",
      },
    ],
  },
  {
    ref: "Change Management 1",
    title: "Change management, continuous improvement and innovation",
    component: "Core component — examined content",
    summary: "Drivers of organisational change, SWOT and PESTLE, continuous improvement, innovation and the models used to plan and embed change.",
    minutes: 113,
    notes: `## Why change fails
Most change fails in implementation, not in the idea. People resist when they do not understand the reason, when they were not involved, or when they lose something they valued — status, certainty, competence or relationships.

## Lewin's model
1. **Unfreeze** — create readiness: explain the case, involve people, reduce the fear of loss.
2. **Change** — implement, train, support; expect a dip in performance.
3. **Refreeze** — embed the new way: update procedures, reward the behaviour, review.

The model's value is that it treats change as a process with a beginning and an end, not a single announcement.

## Kotter's eight steps
1. Create urgency 2. Build a guiding coalition 3. Form a vision 4. Communicate it 5. Remove obstacles 6. Generate short-term wins 7. Build on the change 8. Anchor it in culture.

**Short-term wins** are the practical heart of the model: visible early success reduces resistance and buys credibility for harder stages.

## Lewin's force field
Driving forces push towards change; restraining forces hold it back. The manager's job is to weaken restraining forces (fear, workload, loss of status) rather than add more pressure, because pressure increases tension without removing the cause.

## Resistance
Resistance is information, not disobedience. Common causes: fear of job loss, loss of competence, workload, distrust of the reason, and change fatigue. Responses: early communication, involvement in design, training, visible leadership support, and honest handling of consequences.

## Communication plan
For a change, plan: audience, message, channel, timing, and who delivers it. Line managers deliver change better than anonymous emails because trust is local.

## Worked example
A council introduces a new case management system. Urgency: statutory reporting failures. Coalition: service head plus two experienced caseworkers. Vision: one record per client, no duplicate entry. Quick win: pilot team reports 30 minutes saved per day. Restraining force reduced: two weeks of protected training time. Refreeze: procedure manual updated and the saving reported monthly.

## Exam technique
Use the model to structure the answer, then apply it to the scenario in sequence. A named model with no application earns little.`,
    objectives: [
      "Explain Lewin's three stages and why the refreeze stage matters",
      "Apply Kotter's steps to a specified change",
      "Use force field analysis to identify restraining forces",
      "Diagnose the causes of resistance and select proportionate responses",
      "Plan communication for a change with audience, channel and timing",
    ],
    keyTerms: [
      "Driving force — a factor pushing towards the change",
      "Restraining force — a factor holding the organisation back from change",
      "Short-term win — a visible early success that builds credibility",
      "Guiding coalition — the group with enough authority and credibility to lead the change",
      "Refreeze — embedding the new way of working so it becomes the norm",
      "Change fatigue — reduced willingness to engage caused by repeated, unresolved change",
    ],
    misconceptions: [
      "That resistance is best overcome by more pressure — pressure raises tension without removing the cause.",
      "That change ends at go-live; without refreezing, behaviour drifts back to the old way.",
      "That a single all-staff email counts as communication; change is communicated repeatedly through trusted line managers.",
    ],
    examTips: [
      "Use the stages as paragraph headings so the examiner can see the structure.",
      "Give a specific restraining force from the scenario, not 'staff may resist'.",
      "When evaluating, weigh speed of change against the cost of resistance.",
    ],
    cards: [
      { front: "Name Lewin's three stages of change.", back: "Unfreeze, change (transition), refreeze.", difficulty: "easy" },
      { front: "What is a restraining force in force field analysis?", back: "A factor holding the organisation back from the change, such as fear of losing status, workload or lack of skills.", difficulty: "medium" },
      { front: "Why are short-term wins important in Kotter's model?", back: "Visible early success builds credibility, reduces resistance and sustains momentum for the harder stages.", difficulty: "medium" },
      { front: "Give two common causes of resistance to change.", back: "Fear of job loss or loss of competence, and distrust of the reason for the change or change fatigue.", difficulty: "medium" },
      { front: "What does the refreeze stage involve?", back: "Embedding the new way: updated procedures, training, rewards and review so the change becomes the norm.", difficulty: "hard" },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        prompt: "A college introduces a new online enrolment system. Lecturers say it duplicates work and they will keep using spreadsheets. Using force field analysis, explain two actions the college could take.",
        answer: "The restraining forces are the perceived duplication and the confidence lecturers have in their own spreadsheets. First, remove the duplication by switching off the old spreadsheet route and importing existing data, so the new system becomes the only single record. Second, reduce the competence barrier with short, role-specific training and a named support contact in the first month. Both actions weaken restraining forces rather than adding pressure, which is more likely to change behaviour than a compliance instruction.",
        explanation: "Name the restraining force, then the action that weakens it, then the expected effect.",
        markPoints: [
          "Identify duplication as a restraining force",
          "Remove the parallel process so there is one record",
          "Identify lack of confidence or skill as a restraining force",
          "Provide role-specific training and support",
          "Weakens restraining forces rather than increasing pressure",
        ],
        marks: 5,
        ao: "AO3",
      },
      {
        type: "evaluate",
        difficulty: "hard",
        prompt: "A manager plans to announce a restructure and implement it within two weeks, arguing that speed prevents uncertainty. Evaluate this approach using change management theory.",
        answer: "Speed limits the period of uncertainty, and Lewin's model does allow rapid transition if the unfreeze has already occurred. However, two weeks allows little communication or involvement, so restraining forces — fear of job loss, loss of status, workload — are unaddressed, and Kotter's early steps, urgency and a guiding coalition, are absent. Staff are likely to comply on the surface while protecting old routines, so the change is unlikely to be refrozen. A short, well-communicated timetable can work for a small operational change, but a restructure affecting roles needs involvement and early wins to hold.",
        explanation: "Balance both sides, then judge with a condition: which changes suit speed.",
        markPoints: [
          "Advantage: shorter period of uncertainty",
          "Risk: no unfreezing, so resistance rises",
          "Missing communication and involvement",
          "No short-term wins to build credibility",
          "Judgement: speed suits small operational change, not role changes",
        ],
        marks: 6,
        ao: "AO4",
      },
    ],
  },
];