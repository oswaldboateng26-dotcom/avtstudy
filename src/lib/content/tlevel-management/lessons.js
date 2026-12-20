/**
 * Ascend lessons for T Level Management and Administration (City & Guilds 8715).
 *
 * Keyed by the topic's specification reference. Each lesson follows the same
 * shape — Understand, Example, Practise, Check — so the lesson player can render
 * any subject's lessons, while the teaching inside is written for this subject.
 *
 * These are Ascend-written teaching materials, not awarding organisation text.
 */
export const lessonsByRef = {
  "Business Context 1": [
    {
      key: "l1",
      title: "Purpose and ownership: why organisations exist and who owns them",
      objective:
        "Explain how sector, size, purpose and ownership shape organisations, distinguish vision, mission and values, and describe the consequences for management and administration.",
      minutes: 30,
      understand: `## Why organisations exist

An organisation is a group of people working together towards a purpose they could not achieve alone. That purpose shapes almost everything a manager or administrator does, because it decides what counts as success.

Three broad sectors are used to describe purpose:

- **Private sector** — owned by individuals or shareholders. Success is normally measured by profit, growth and return to owners, though purpose statements often describe customer benefit too.
- **Public sector** — funded through taxation and accountable to government and the public. Success is measured against service standards, statutory duties and value for money rather than profit.
- **Third sector** — charities, social enterprises, mutuals and voluntary organisations. Any surplus is reinvested into the mission rather than distributed to owners.

## Ownership and legal form

| Form | Who owns it | Key management implication |
| --- | --- | --- |
| Sole trader | One person | Owner decides everything and carries unlimited liability; records are simpler but finance is limited |
| Partnership | Two or more partners | Decisions shared under a partnership agreement; partners usually have unlimited liability |
| Private limited company (Ltd) | Shareholders | Separate legal identity, limited liability, accounts filed publicly; directors act for the company |
| Public limited company (plc) | Public shareholders | Can raise capital on a stock exchange; subject to heavier reporting and governance expectations |
| Charity / company limited by guarantee | Trustees or guarantors | Must pursue charitable purposes; strict reporting to the regulator; no profit distribution |
| Co-operative / mutual | Members | Owned and governed by members, often on a one-member-one-vote basis |

## What this means in practice

Ownership decides three things that show up in everyday administrative work:

1. **Who can decide** — a sole trader can approve spending immediately; a limited company may need a board or finance director.
2. **What must be recorded and published** — company accounts, confirmation statements and registers are legal requirements, not optional good practice.
3. **Where money comes from** — share capital, taxation, grants, donations or trading income, each with its own reporting conditions.

Common misconception: that "public sector" means "open to the public". It refers to ownership and funding, so a privately owned care home can serve the public while remaining a private sector organisation.

## Size: micro, small, medium and large organisations

Organisations are also described by size. The specification expects you to recognise **micro businesses, small enterprises, medium enterprises and large enterprises**. Size is not just a label: it affects the amount of management structure, specialist expertise, finance and formal administration an organisation is likely to need. Exact legal size tests can use measures such as employee numbers, turnover and balance-sheet totals, and thresholds can change; do not assume one headcount alone defines every organisation.

| Size category | Typical characteristics | Likely management and administration impact |
| --- | --- | --- |
| **Micro business** | Very small operation, often with the owner closely involved in daily work | Short decision chains and flexible roles; limited capacity for specialist HR, finance or compliance staff, so the owner may carry several responsibilities |
| **Small enterprise** | A small workforce with a more established customer base and defined roles | Some delegation and basic procedures become necessary; absence of one key person can disrupt operations |
| **Medium enterprise** | More departments, managers and specialist roles | Greater need for coordination, reporting, budgets, recruitment processes and consistent policies across teams |
| **Large enterprise** | Many employees, sites, functions or markets | Formal governance, specialist departments, layered approvals, standardised systems and stronger internal controls are more likely to be required |

Size influences the **scale and formality** of administration, not whether an organisation must obey the law. A micro employer still has legal responsibilities; it may simply use external advisers rather than employ a full HR or compliance department.

## Purpose: vision, mission statement and values

An organisation's purpose is often expressed through three connected statements:

- **Vision** — the future the organisation wants to help create: its long-term ambition or desired position.
- **Mission statement** — what the organisation does, for whom and how it works towards the vision. It translates ambition into the organisation's present role.
- **Values** — the principles that guide decisions and behaviour, such as integrity, respect, inclusion, safety or innovation.

These are related but not interchangeable. A vision describes a desired future; a mission explains the organisation's work; values guide how people carry it out. They should influence objectives, strategy, recruitment, service standards, resource allocation and everyday decisions. A statement on a website has little value if managers reward behaviour that contradicts it.

## How size, purpose and sector combine

Do not analyse these factors in isolation. A large public-sector hospital, a micro private-sector consultancy and a medium-sized charity may all provide services, but they face different expectations. The hospital must meet public duties and serve a broad population at scale; the consultancy may prioritise commercial survival and specialist client service; the charity must use its resources to further its mission and demonstrate stewardship to funders and beneficiaries. Their size affects the formality and capacity of their systems, while their purpose and sector affect what outcomes they prioritise.`,
      example: `## Example: a partnership incorporates

**Scenario.** Harrow and Finch is an accountancy practice with three partners and twelve staff. The partners are considering becoming a private limited company.

**Reasoning, step by step:**

1. **Liability.** As partners, each is personally exposed to the practice's debts. Once incorporated, the company is a separate legal person that owes its own debts, and each shareholder's liability is limited to what they paid, or agreed to pay, for their shares. Protecting personal assets is the partners' main motive.
2. **Ownership.** Shares would be issued to the three partners. The three partners would become the shareholders (the owners) and would usually also be appointed as the directors (who control the company). In law these are different roles, but in a small company the same people often hold both, so ownership and control are not separated in practice. What changes is that the company is a separate legal person and decisions are taken formally by the board, rather than informally between partners.
3. **Administration.** The practice would need to register at Companies House, file annual accounts and a confirmation statement, and operate PAYE and corporation tax rather than partners' self-assessment for drawings.
4. **Reporting.** Accounts become publicly available. Competitors and clients can see turnover and net assets, which is a genuine commercial consideration.
5. **Culture and staffing.** Nothing changes for the twelve staff in day-to-day work, but a formal board and documented decision-making can slow routine approvals.

**Why this matters in an exam answer.** "Limited liability" alone earns little. Explaining that liability protection is traded for public reporting, formal governance and additional filing obligations shows understanding of the consequences for the business.`,
      practise: `## Activity 1 — Classify and justify

Decide the sector and legal form most likely for each, and give one management consequence of that form.

1. A village pre-school run by a volunteer committee, reinvesting any surplus.
2. A plumbing business owned and run by one person with two apprentices.
3. An NHS foundation trust.
4. A chain of 300 supermarkets with shares traded on the London Stock Exchange.

**Model answers**

1. Third sector, likely a charity or company limited by guarantee. Consequence: must pursue charitable objects and report to the Charity Commission; surplus is reinvested, so expansion depends on fundraising and grants.
2. Private sector, sole trader. Consequence: fast decisions and simple accounts, but unlimited liability and limited access to finance.
3. Public sector. Consequence: accountable for statutory service standards and public funding, so decisions are constrained by national policy and inspected performance.
4. Private sector, public limited company. Consequence: can raise large amounts of capital, but must publish accounts and meet stock market governance and disclosure expectations.

## Activity 2 — Explain the impact

A charity is opening a second site. Explain **two** ways its ownership type affects how the expansion must be managed. (4 marks)

**Model answer**

- Funding cannot be raised by issuing shares, so the charity must rely on reserves, grants, donations or borrowing, which may require trustee approval and lender conditions.
- Trustees remain accountable for charitable purposes and for the charity's assets, so the decision needs minuting at board level and evidence that the new site furthers the charity's objects.
- Any surplus from the new site must be reinvested in the charity's purposes, so the business case is judged on charitable impact and sustainability rather than profit alone.

## Activity 3 — Size and purpose

A growing training provider has 8 employees, one owner-manager and a mission to make technical education accessible to adults who are changing careers. It is considering opening three regional centres and employing 120 people over the next two years.

1. Explain how its management and administrative needs are likely to change as it grows from a micro/small operation towards a medium-sized organisation.
2. Write one suitable vision statement and one mission statement for the provider. Explain the difference between them.
3. Suggest two values and one observable behaviour for each value.

**Model answer**

- At its current size, the owner may approve spending, recruit staff and oversee delivery directly. As it expands, it will need clearer departmental responsibilities, delegated budgets, formal recruitment and induction, consistent procedures across sites, reliable management information and specialist HR/finance support. Growth increases coordination and control needs; it does not remove the need to meet legal duties at the smaller size.
- Vision: “A future in which adults can access the skills to move into rewarding technical careers.” Mission: “We provide flexible, employer-informed technical training and support for adults changing careers.” The vision describes the desired future; the mission explains what the organisation does and for whom.
- Integrity: publish accurate course outcomes and disclose limitations honestly. Inclusion: provide accessible learning materials and make reasonable adjustments. Values become meaningful when translated into actions that staff and learners can observe.`,
      check: [
        {
          prompt: "A company limited by guarantee with charitable status makes a surplus. What normally happens to it?",
          options: [
            "It is distributed to the guarantors as a dividend",
            "It is reinvested in the organisation's charitable purposes",
            "It is returned to the founding donor",
            "It is paid to the Charity Commission",
          ],
          answer: "It is reinvested in the organisation's charitable purposes",
          feedback:
            "Charities cannot distribute surplus to owners or trustees. Surplus is retained and used for the charitable objects.",
        },
        {
          prompt: "Which is the clearest management consequence of becoming a private limited company?",
          options: [
            "The business no longer pays tax",
            "Decision-making becomes the responsibility of a board of directors",
            "The business must stop trading with the public sector",
            "Employees become owners automatically",
          ],
          answer: "Decision-making becomes the responsibility of a board of directors",
          feedback:
            "A company is a separate legal person whose decisions are taken by its board of directors. Shareholders own it; in a small company they are often also the directors, so the same people may both own and control it. Accounts must be filed publicly, and tax is still payable, as corporation tax.",
        },
        {
          prompt: "An organisation is described as being in the public sector. What does this tell you?",
          options: [
            "It serves members of the public",
            "It is owned and funded by the state",
            "It is a charity",
            "It cannot make a surplus",
          ],
          answer: "It is owned and funded by the state",
          feedback:
            "Sector describes ownership and funding. Many private sector organisations serve the public, and public sector bodies can generate income.",
        },
      ],
      recap: [
        "Sector describes purpose and ownership: private, public or third; size influences the scale and formality of administration.",
        "Vision describes the desired future, mission explains the organisation’s work and values guide behaviour.",
        "Legal form decides liability, who decides, what must be filed and where money comes from.",
        "Strong answers link sector, size, purpose and ownership to consequences for management and administration."
      ],
    },
    {
      key: "l2",
      title: "Structure and culture: how organisations organise and behave",
      objective:
        "Explain organisational structures, functions and roles, and analyse how culture and values affect stakeholders, behaviour, communication and organisational change.",
      minutes: 30,
      understand: `## Structure: how work is divided

Structure is the pattern of roles, reporting lines and groupings that decides who does what and who answers to whom.

- **Functional** — grouped by specialism (finance, operations, HR). Efficient and clear, but departments can pursue their own priorities.
- **Divisional** — grouped by product, service or region. Each division can respond to its own market, but support functions may be duplicated.
- **Matrix** — staff report to both a function and a project. Good for sharing expertise; can create conflicting priorities.
- **Flat** — few management layers. Fast decisions and short communication chains, but managers can be overloaded and progression unclear.

[[interactive-diagram:organisation-structures]]

Four terms describe the shape of that structure:

- **Chain of command** — the line of authority from senior to junior.
- **Span of control** — how many people report to one manager. A wide span needs more delegation and clearer procedures.
- **Centralisation** — decisions taken at the top, giving consistency and control.
- **Decentralisation** — decisions taken closer to the work, giving speed and local judgement.

## Culture: how it actually feels

Culture is the shared set of assumptions about how things are done. Handy's four types are a useful lens:

1. **Power culture** — influence rests with a central figure. Quick decisions, but dependent on that person.
2. **Role culture** — procedures, job descriptions and hierarchy govern behaviour. Predictable and fair; can resist change.
3. **Task culture** — teams form around problems and projects. Flexible and creative; accountability can blur.
4. **Person culture** — the organisation exists to support individual specialists, such as a partnership of consultants.

Culture is visible in ordinary things: whether meetings have agendas, how quickly emails are answered, whether junior staff challenge decisions, how mistakes are handled.

## Structure and culture together

The two interact. A role culture usually pairs with a functional, centralised structure; a task culture with project teams and wider spans of control. A restructure that changes the chart without changing behaviour often fails, because people keep working the way the culture expects.

## Organisational functions and roles

Most organisations combine functions, even when one person carries several of them:

- **Operations** delivers the product or service and manages day-to-day capacity and quality.
- **Finance** plans budgets, monitors income and expenditure, controls payments and reports financial performance.
- **Human resources (HR)** supports recruitment, contracts, employee relations, training, performance and wellbeing.
- **Information and communications technology (ICT)** provides systems, devices, access, data security and technical support.
- **Marketing and sales** understand the market, promote the organisation and generate or support demand.
- **Procurement** sources goods and services, manages suppliers and checks value, quality and contractual requirements.
- **Customer service** handles enquiries, complaints, feedback and ongoing relationships.

Functions depend on one another. A marketing campaign can create demand that operations cannot meet; finance may need to approve resources before HR recruits; ICT may need to protect customer data while customer service changes its process.

Roles differ because people hold different expertise, authority and accountability. A **chief executive officer (CEO)** leads the organisation and is accountable for overall performance; a **finance director** oversees financial strategy and control; an **HR manager** leads people processes; an **operations manager** coordinates delivery; a **team leader** allocates and monitors frontline work; an **administrator** maintains records, schedules, communications and process support. The exact titles vary, but decision rights and responsibilities should be clear.

## How structure affects working relationships

Structure influences communication routes, decision timescales, complexity and responsibility. A tall hierarchy can provide clear escalation but slow decisions as information passes through layers. A flat structure can speed communication but create wide spans of control and unclear accountability. A matrix can share specialist skills but creates dual reporting and competing priorities. Informal networks — trusted colleagues, peer groups and cross-team contacts — can help information move quickly, but they must not replace formal approval, accurate records or secure communication. Managers should understand informal networks without allowing rumours or unofficial decisions to become the organisation's control system.

## Organisational principles, core beliefs, vision and mission

Culture is shaped by the organisation's **principles and core beliefs**: the assumptions about what matters, what is acceptable and how people should treat one another. These may be expressed through stated values, but they are also revealed by what leaders model, what gets rewarded and how difficult decisions are made.

The **vision** describes the future the organisation wants to create. The **mission statement** explains its present purpose — what it does, for whom and how. Both help give direction to strategy and culture. For example, a care provider whose mission is to deliver dignified, person-centred support should design rotas, training, complaints handling and performance measures around residents' needs, not only the number of tasks completed.

A useful test is to compare three things:

1. **Stated culture** — what the organisation says it believes, through its vision, mission and values.
2. **Expected behaviour** — what policies, leadership and procedures tell staff to do.
3. **Lived culture** — what actually happens when people are busy, under pressure or making a difficult choice.

A gap between these creates cynicism. If an organisation claims to value openness but staff are punished for raising errors, the lived culture is not open.

## Values: integrity and respect

**Integrity** means being honest, dependable and consistent with sound moral principles, including when nobody is checking. It includes declaring conflicts of interest, correcting mistakes, keeping commitments and not manipulating records.

**Respect** means recognising the dignity, rights and contribution of other people. In practice it includes listening, using appropriate language, protecting confidentiality, challenging discrimination, considering different perspectives and treating people fairly. Respect does not mean avoiding difficult conversations: a manager can challenge poor work firmly while remaining fair and courteous.

Values should be translated into observable behaviours. A value such as integrity might mean recording accurate figures and declaring a supplier relationship; respect might mean giving colleagues a fair opportunity to contribute and making reasonable adjustments. This makes values teachable, measurable and useful in decisions rather than decorative words on a poster.

## How culture and values affect stakeholders

Culture affects everyone who deals with the organisation:

- **Employees** experience the culture through workload, leadership, fairness, recognition, voice and whether it feels safe to raise concerns. A respectful culture can support motivation and retention; a blame culture can lead to silence, errors and turnover.
- **Customers and service users** experience it through reliability, courtesy, accessibility, complaint handling and whether promises are kept. A customer-focused culture should be visible in the service, not only in advertising.
- **Suppliers and partners** experience it through honest negotiations, prompt communication, fair payment and whether commitments are honoured.
- **Owners, funders, regulators and communities** judge whether the organisation is well governed, responsible and consistent with its stated purpose. Culture can strengthen or undermine trust even when formal policies look sound.

Organisations develop different cultures because their purpose, sector, size, history, leadership, workforce, operating environment and stakeholder expectations differ. A safety-critical service may prioritise consistency and challenge; a creative agency may value experimentation; a charity may emphasise mission and stewardship. These are tendencies, not excuses for poor conduct.

## Embedding and changing culture

Values become embedded when they shape ordinary systems and decisions:

- recruit and promote people against clearly stated behaviours, not only technical skills;
- include the mission, values and expected conduct in induction and ongoing training;
- reflect values in objectives, supervision, performance reviews and recognition;
- make procedures and service standards consistent with the values;
- ensure leaders model the behaviours, especially when there is pressure or a difficult trade-off;
- listen to staff and stakeholder feedback, investigate concerns and act on what is learned.

Culture change is difficult because people may fear losing status, routines, autonomy or job security. Other barriers include mistrust of leaders, change fatigue, workload, weak communication, conflicting incentives, established subcultures and managers who say one thing but reward another. Announcing new values does not change these conditions.

A practical change approach is to explain why change is needed, involve staff in shaping it, identify the behaviours that must change, provide training and support, equip managers to model the change, remove systems that reward the old behaviour, and monitor evidence over time. Resistance should be explored rather than dismissed: it may reveal a genuine operational problem or an unintended impact.

## Demonstrating culture internally and externally

Organisations reinforce culture internally through induction, codes of conduct, team meetings, internal branding, intranet messages, recognition, appraisal criteria, workplace design and the behaviour leaders tolerate or challenge. Externally, culture may be communicated through the brand, mission statement, website, letterheads, email signatures, customer communications, social media and the way complaints are handled.

Employees demonstrate culture by applying the organisation's standards in decisions, communication, service, record keeping, teamwork and how they treat colleagues and customers. A brand promise is credible only when the actual experience supports it.`,
      example: `## Example: two organisations, same task

**Scenario.** Both organisations must introduce a new records system. In Organisation A the decision takes four months; in Organisation B it takes three weeks.

**Organisation A — a county council.** Functional structure, centralised decisions, role culture. The proposal went to a records working group, then legal, then information governance, then a committee. Each step required a documented paper because the culture values precedent and accountability. The delay is not inefficiency for its own sake: spending public money on a system affecting residents' data requires demonstrable scrutiny.

**Organisation B — a 40-person software company.** Flat structure, task culture. A product lead formed a team, tested two systems, and the founder approved the cost in a single meeting. Speed came from short chains of command and trust in the team, but the decision record is thin — a risk if the system later causes a data problem.

**Reasoning to take into an exam answer:**

- Structure and culture explain **why** the same project runs differently; they are not background detail.
- Each approach trades speed against control. A role culture gives consistency and an audit trail; a task culture gives responsiveness but weaker documentation.
- For an administrator, the practical consequences are the approval route, the evidence required, and who must be informed.`,
      practise: `## Activity 1 — Diagnose the structure

A hospital trust has a finance director, a nursing director and a medical director, each leading their own staff. A new waiting-list programme has a project lead who needs analysts from finance and nurses from operations, and staff report to both their director and the project lead.

1. Name the structure.
2. Identify one advantage and one risk.
3. Suggest one thing the trust should put in place to reduce the risk.

**Model answer**

1. A matrix structure: functional directors plus a cross-cutting project with dual reporting.
2. Advantage: the programme can draw on finance and clinical expertise without moving staff permanently. Risk: staff receive conflicting priorities from two managers, and accountability for delays becomes unclear.
3. A written project charter setting out decision rights, agreed time allocations and a single escalation route, reviewed at the programme board.

## Activity 2 — Link culture to behaviour

A organisation has a strong role culture. A manager wants staff to suggest service improvements. Explain **two** reasons staff may not contribute, and one change that would help. (4 marks)

**Model answer**

- Job descriptions define narrow responsibilities, so suggesting changes outside them may feel like overstepping and risking criticism.
- Decisions are expected to follow procedure and hierarchy, so staff may assume ideas must be approved upwards before being raised at all, and there is no routine channel for proposals.
- A helpful change: a short, scheduled improvement forum with a visible commitment that proposals are recorded, assessed within a set time and answered — plus recognition for contributors, which shifts the culture without abandoning the controls a role culture provides.

## Activity 4 — Functions, roles and structure

A medium-sized organisation is opening a second site. The project involves recruiting staff, buying equipment, setting up the IT network, marketing the service and monitoring the budget.

Identify the main organisational functions that need to work together. Name a suitable role for coordinating the project and two specialist roles, and explain how a matrix structure could help or complicate the work.

**Model answer**

Operations coordinates service delivery and site readiness; HR plans recruitment and induction; finance sets and monitors the budget; ICT provides the network, devices and access controls; procurement sources equipment; marketing prepares launch communications; customer service plans enquiries and feedback. A project manager can coordinate the work, with the finance director monitoring financial control and the HR manager overseeing staffing. A matrix structure lets specialists contribute while remaining in their departments, but dual reporting can create competing priorities. A project charter, agreed time allocations, named decision owners and an escalation route reduce the risk.

## Activity 3 — Test the stated values

An organisation's mission statement says it provides “safe, respectful and reliable support”. Its values include integrity and respect. Staff report that managers hide mistakes, dismiss complaints and interrupt junior colleagues in meetings.

Explain how the lived culture conflicts with the stated mission and values. Recommend two practical actions that would help close the gap.

**Model answer**

The organisation's behaviour does not match its stated values. Hiding mistakes conflicts with integrity because records and reporting are not honest; dismissing complaints and interrupting junior colleagues conflict with respect because people are not listened to or treated as contributors. Managers should introduce a safe, non-retaliatory route for raising concerns and review how complaints are acknowledged and resolved. They should also model respectful meeting behaviour, invite contributions and monitor staff feedback. Publishing new values without changing leadership behaviour would not repair the culture.

## Activity 5 — Plan a culture change

A national charity has merged two regional teams. Staff report that the new structure has created an “us and them” culture. Volunteers feel ignored, service users experience inconsistent responses and managers promote the charity's values on its website but do not discuss them in team meetings.

Explain the likely effects on three stakeholder groups. Recommend a practical plan to embed the values and reduce resistance. Include one internal and one external method of demonstrating the culture.

**Model answer**

Employees may lose trust, motivation and retention; volunteers may withdraw because they feel their contribution is not valued; service users may receive inconsistent support and lose confidence. The charity should explain the purpose of the merger, involve staff and volunteers in designing shared ways of working, agree observable behaviours linked to its values, train managers, include the behaviours in induction and supervision, recognise examples and provide a safe feedback route. It should monitor staff and volunteer feedback, response consistency and complaints, then adjust the approach. Internally it could use team briefings and induction materials; externally it could align its website, email signatures and service communications with the values. Leaders must model the behaviours or the message will not be credible.`,
      check: [
        {
          prompt: "In which structure does an employee most often have two managers?",
          options: ["Functional", "Divisional", "Matrix", "Flat"],
          answer: "Matrix",
          feedback:
            "A matrix combines a functional reporting line with a project or product line, which is the source of both its flexibility and its conflicting-priority risk.",
        },
        {
          prompt: "A wide span of control most directly means that a manager…",
          options: [
            "has more people reporting to them",
            "has more authority than their own manager",
            "works across more than one country",
            "can approve larger budgets",
          ],
          answer: "has more people reporting to them",
          feedback:
            "Span of control is the number of direct reports. A wide span usually requires clearer procedures and more delegation.",
        },
        {
          prompt: "Which feature is most typical of a role culture?",
          options: [
            "Decisions concentrated in one influential owner",
            "Teams forming and reforming around projects",
            "Behaviour governed by procedures and job descriptions",
            "The organisation existing to support individual specialists",
          ],
          answer: "Behaviour governed by procedures and job descriptions",
          feedback:
            "Handy's role culture relies on position, rules and procedure for predictability. The other options describe power, task and person cultures.",
        },
      ],
      recap: [
        "Structure divides work and authority: functional, divisional, matrix or flat.",
        "Span of control, chain of command and centralisation describe how that authority operates.",
        "Handy’s power, role, task and person cultures explain how decisions really get made.",
        "Functions such as finance, HR, ICT, operations and marketing depend on one another; roles carry different authority and accountability.",
        "Culture affects employees, customers, suppliers, funders and communities, and must be embedded in daily systems and behaviour.",
        "Each pairing of structure and culture trades speed against control and documentation.",
      ],
    },
  ],

  "Business Context 2": [
    {
      key: "l1",
      title: "Mapping stakeholders and choosing how to engage them",
      objective:
        "Identify internal and external stakeholders, translate their needs into requirements, select an engagement approach and explain how governance provides accountability and scrutiny.",
      minutes: 35,
      understand: `## Who counts as a stakeholder

A stakeholder is any person or group affected by, or able to affect, an organisation's decisions.

- **Internal** — employees, managers, owners, investors, board members and volunteers; customers can also be internal stakeholders where they are members or users of an organisation's internal service.
- **External** — suppliers, contractors, customers, service users, shareholders, creditors, society, local community, government, regulators and trade unions.
- **Primary** — essential to day-to-day operation, such as staff, customers and key suppliers.
- **Secondary** — affected but not directly involved in operations, such as the wider community or media.

Stakeholders can also be grouped by whether they are primary or secondary, but the classification depends on the decision. A major supplier may be primary for a production change, while the local community may be a key stakeholder for a planning decision.

## Turning stakeholder needs into requirements

Stakeholder views should be translated into clear requirements that the organisation can act on. A **stakeholder requirements statement** or similar document can record:

- who the stakeholder is and why they are affected;
- their needs, priorities and expectations;
- the requirement in clear, testable language;
- how the organisation will meet it and who owns the action;
- how success will be measured and when it will be reviewed.

For example, “students need reliable access to learning materials” can be turned into a requirement that course materials are available on mobile devices, downloadable for offline use and supported by an accessible help route. This is more useful than recording a general comment such as “students want better technology”.

Organisations should set expectations early, communicate regularly, monitor whether commitments are met and involve relevant stakeholders in major decisions and projects. Stakeholder opinions can change priorities, reveal risks and influence how a service is designed. Not every stakeholder gets their preferred outcome, but the organisation should explain decisions and record how significant views were considered.

## The power–interest matrix (Mendelow)

Two questions decide how much attention a group needs: how much **power** it has to affect the organisation, and how much **interest** it has in the decision.

| | Low interest | High interest |
| --- | --- | --- |
| **High power** | **Keep satisfied** — enough information to prevent opposition, without inviting involvement | **Manage closely** — engage fully, consult and involve in decisions |
| **Low power** | **Monitor** — minimal effort, occasional general information | **Keep informed** — clear, regular communication; these groups are often your advocates |

Judgements are decision-specific: a regulator may have low interest in a stationery contract but high power and interest in a data-protection change.

## Governance

Governance is the system of accountability — who sets direction, who scrutinises performance, and how decisions are legitimised. In a company, the board of directors sets strategy and is answerable to shareholders, with non-executive directors providing independent challenge. In a charity, trustees hold the equivalent role. Good governance separates setting direction from checking it, keeps minutes of decisions, and manages conflicts of interest.

### Types of governance

The governance arrangement should fit the organisation's constitution, purpose and membership:

- **Appointed board** — members are selected or appointed to oversee the organisation and provide direction and scrutiny.
- **Cooperative governance** — members have a formal role in ownership and democratic control, often using one-member-one-vote principles.
- **Membership governance** — members elect or influence representatives and may approve key decisions under the organisation's rules.
- **Representative governance** — people or groups select representatives to speak and vote on their behalf.

### Forms of governance

- **Advisory board** — provides specialist advice and challenge but may not hold the same decision-making powers as the formal governing body.
- **Administrative board** — focuses on compliance, resources, records and the orderly running of the organisation.
- **Management team** — senior executives coordinate operational delivery and implement the board's direction.
- **Policy board** — concentrates on purpose, policy, strategic direction and monitoring rather than day-to-day operations.

These forms can overlap. The organisation's constitution, legal form and scheme of delegation determine who has authority.

### Responsibilities, roles and assurance

A board or trustee body should protect the organisation's purpose and resources, set direction, oversee risk, monitor performance, ensure legal compliance and scrutinise financial information. In public-sector organisations, this includes accountability for public money and value for money. In private companies, directors have duties to the company and shareholders; in charities, trustees must act in the charity's interests and protect charitable assets.

Roles within governance include:
- **Finance director or treasurer** — oversees financial planning, accounts, controls and financial reporting.
- **Head of department** — translates organisational policy into departmental delivery and reports performance and risk.
- **Administrator or governance officer** — prepares papers, records decisions, maintains registers, tracks actions and supports transparent processes.
- **Non-executive director or trustee** — provides oversight, challenge and independent scrutiny, according to the organisation's legal structure.

**Internal audit** reviews controls and processes from within or on behalf of the organisation. **External audit** provides independent scrutiny of financial statements or other matters within its remit. Audit findings should lead to action, not simply be filed.

Governance differs between public and private organisations because their purposes, sources of finance, accountability and legal constitutions differ. Both need proper controls, but a public body may have additional duties around public money, transparency, procurement and public accountability. Companies, charities, cooperatives and regulated organisations also have different rules and oversight bodies.

Failure of governance can lead to misuse of funds, fraud, poor decisions, unmanaged conflicts, regulatory action, loss of funding, legal claims, insolvency and loss of trust. The organisation should know which laws, regulations, codes and financial rules apply to its own structure and activities.

## Organisational impact

Stakeholder reaction determines reputation, licence to operate, funding, staff retention and legal risk. An engagement plan is therefore a management tool, not public relations decoration.`,
      example: `## Example: a hospital trust introducing a new appointment system

**Scenario.** A trust plans to replace paper appointment letters with an online booking system.

| Stakeholder | Power | Interest | Approach |
| --- | --- | --- | --- |
| Patients (especially older or digitally excluded) | Low individually, high collectively through media and MPs | High | Keep informed — clear letters, phone line, help at reception |
| Consultant clinicians | High — can refuse to use the system | High | Manage closely — involve in design, pilot in one department |
| Trust board | High | Moderate | Keep satisfied — monthly benefits and risk reporting |
| System supplier | Moderate | High | Manage closely — contract milestones and data-protection terms |

**Reasoning.**

1. The clinicians can stop the change working, so their concerns must shape the design, not be announced afterwards.
2. Patients cannot approve the system, but a poor rollout creates reputational and equality risk — hence information plus a non-digital route.
3. The board needs assurance, not operational detail.
4. The supplier's interest is high but its power is bounded by the contract, so the relationship is managed through milestones.

**Common mistake.** Treating "consultation" as informing people after the decision. Where a group has high power and high interest, genuine involvement early is what reduces the risk of resistance.`,
      practise: `## Activity 1 — Map the stakeholders

A further education college plans to move all course materials online.

Place each group on the power–interest matrix and state one engagement action:

1. Teaching staff
2. Students with caring responsibilities who study at home
3. The awarding organisation
4. Local employers who sponsor apprentices

**Model answer**

1. Teaching staff — high power, high interest: **manage closely**. Involve in the platform choice and provide training time before launch.
2. Students with caring responsibilities — low power, high interest: **keep informed**. Confirm materials are downloadable and work on a phone, and offer a helpline.
3. Awarding organisation — high power, low interest unless assessment is affected: **keep satisfied**. Confirm that online delivery meets its requirements and keep evidence of that correspondence.
4. Sponsoring employers — moderate power, high interest: **manage closely / keep informed**. Show how apprentice progress is tracked and reported to them.

## Activity 2 — Governance in practice

Explain why a board should minute a decision to award a large contract to a company connected to one of its directors. (4 marks)

**Model answer**

- There is a conflict of interest, so the decision must be shown to have been taken on proper grounds rather than personal connection.
- The director concerned should declare the interest and withdraw from the discussion and vote; a minute records that this happened.
- Minuting the decision, the alternatives considered and the reasons provides an audit trail for auditors, regulators or funders.
- It protects the organisation's reputation and the director's own position if the award is later questioned.

## Activity 3 — Turn a stakeholder view into a requirement

A local authority is redesigning its customer contact service. Residents want “a quicker and easier way to get help”. Explain how the organisation could turn this broad view into a stakeholder requirement and how it should monitor whether the requirement is met.

**Model answer**

The authority should identify which resident groups are affected, consult people with different access needs and define the requirement in testable terms. For example: “Residents can submit a request online or by phone, receive a reference number immediately and receive an update within two working days.” The service owner should be named, and measures could include acknowledgement time, resolution time, repeat contacts and satisfaction. The authority should publish how it will communicate updates and review results with residents and staff.

## Activity 4 — Compare governance arrangements

A charity is governed by trustees; a private company has a board of directors; a member-owned cooperative elects representatives. Explain one difference between these arrangements and identify how internal and external audit can support accountability.

**Model answer**

Trustees must protect the charity's purposes and assets and act in the charity's interests. Company directors have statutory duties to the company and oversee strategy and performance on behalf of the company and its shareholders. A cooperative gives members a formal role in ownership and democratic control, often through elected representatives. Internal audit reviews controls and processes so weaknesses can be corrected; external audit provides independent scrutiny of financial statements or other matters within its remit. Both support accountability, but neither replaces the board's responsibility to govern effectively.`,
      check: [
        {
          prompt: "A group has high power but low interest in a particular decision. Which approach does the power–interest matrix recommend?",
          options: ["Manage closely", "Keep satisfied", "Keep informed", "Monitor"],
          answer: "Keep satisfied",
          feedback:
            "High power with low interest calls for enough communication to prevent opposition, without drawing them into the detail.",
        },
        {
          prompt: "Which is the best example of an internal stakeholder?",
          options: ["A supplier", "A trade union representing the organisation's own staff", "A regulator", "A local resident"],
          answer: "A trade union representing the organisation's own staff",
          feedback:
            "The union represents employees inside the organisation, so it is internal. Suppliers, regulators and residents are external.",
        },
        {
          prompt: "What is the main purpose of minuting a board decision?",
          options: [
            "To advertise the organisation's plans",
            "To record who decided what, on what grounds, and with what conflicts declared",
            "To replace the need for a written policy",
            "To show that everyone agreed",
          ],
          answer: "To record who decided what, on what grounds, and with what conflicts declared",
          feedback:
            "Minutes are the audit trail of governance: they evidence proper process, including declared interests, whether or not agreement was unanimous.",
        },
      ],
      recap: [
        "Stakeholders can be internal or external, primary or secondary.",
        "Power and interest decide the engagement approach: manage closely, keep satisfied, keep informed or monitor.",
        "Stakeholder needs should be translated into clear, measurable requirements with owners and review measures.",
        "Governance arrangements include appointed, cooperative, membership and representative structures and advisory, administrative, management-team and policy-board forms.",
        "Boards and trustees provide direction and scrutiny; internal and external audit help test controls and accountability.",
        "Engagement is decision-specific: map stakeholders for the decision in front of you.",
      ],
    },
  ],

  "People 1": [
    {
      key: "l1",
      title: "Choosing the channel, tone and format",
      objective:
        "Select appropriate face-to-face, verbal and written methods and internal or external communication channels; adapt content, tone and etiquette to the audience and purpose.",
      minutes: 30,
      understand: `## Start with four questions

Before writing anything, decide:

1. **Purpose** — inform, instruct, persuade, consult, or record a decision? Each demands a different structure.
2. **Audience** — what do they already know, and what do they need to do after reading?
3. **Message** — the single most important point, stated in one sentence.
4. **Medium** — which channel suits the purpose, urgency, sensitivity and need for a record?

## Matching channel to purpose

| Channel | Best for | Weaknesses |
| --- | --- | --- |
| Email | Routine information, a written record, contacting several people | Can be ignored; tone is easily misread; poor for sensitive news |
| Letter | Formal external communication, contractual or statutory notice | Slow; costly; no immediate response |
| Memo / internal note | Consistent message to all staff, policy changes | Impersonal; can be seen as bureaucratic |
| Report | Analysis and recommendations with evidence | Slow to produce; assumes the reader will read at length |
| Meeting and minutes | Discussion, consultation, decisions needing a record | Time-consuming; dominated by the most confident voices |
| Instant message | Quick clarification between colleagues | No durable record; unsuitable for decisions or anything confidential |
| Phone / video call | Sensitive or complex matters needing immediate exchange | No automatic record; needs a follow-up summary |

## Register and tone

Register is the level of formality. Formal register suits external, contractual or disciplinary communication: no contractions, no slang, precise terms. Informal register suits routine internal messages and builds working relationships. Neither is inherently better — mismatch is the error. A redundancy notice written in chatty tone, or a friendly team update written as a legal notice, both fail.

Write so the reader can act: a clear subject line, the point in the first two sentences, actions with an owner and a deadline, and one route for questions.

## Barriers

- **Semantic** — jargon, ambiguity, a word meaning different things to different people.
- **Physical** — noise, poor connection, an unreadable document.
- **Psychological** — distrust of the sender, stress, defensiveness, previous experience.
- **Organisational** — too many layers, unclear responsibility, information overload.

Reduce them with plain language, structure, checking understanding, and choosing a channel the audience actually uses.

## Communication methods and channels

A **method** describes how information is exchanged; a **channel** is the route or tool used. Methods include:

- **Face-to-face** — useful for sensitive discussions, negotiation, coaching and situations where body language and immediate clarification matter.
- **Verbal** — spoken communication in person, by telephone, video or audio message; useful when a quick response or discussion is needed.
- **Written** — letters, emails, reports, policies, minutes, messages and press releases; useful where detail, consistency or a record is required.

Channels include email, telephone, video conferencing, social media, intranet, internet, mobile applications, instant messaging tools and live chat, as well as formal letters, reports and press releases. The same channel can be used for different purposes, but the content and tone must fit.

Internal communication may include team briefings, intranet updates, staff emails, meetings, policies and project reports. External communication may include customer emails, telephone support, websites, social media posts, press releases, supplier letters and public reports. Formal methods are appropriate for contracts, decisions and sensitive matters; informal methods can support routine teamwork but should not replace an official record when a decision or instruction must be traceable.

## Adapting content and professional etiquette

Choose the channel by considering the audience, purpose, urgency, sensitivity, accessibility, confidentiality and need for evidence. Adapt the tone and format: a customer update should use clear language and explain what happens next; a board report should present evidence, risks and recommendations; a press release should be accurate, approved and suitable for public scrutiny.

Professional etiquette includes using an appropriate greeting and tone, checking names and facts, protecting confidential information, avoiding discriminatory or inflammatory language, responding within agreed timescales, using accessible formats and keeping records where required. In meetings, listen, do not interrupt and confirm actions. In email or instant messaging, avoid unclear abbreviations and consider whether the message could be misunderstood when read without context.

Public channels create a **digital footprint**. Social media posts can be copied, shared and viewed beyond the intended audience. Employees should follow organisational policy, protect confidential information, distinguish personal views from official statements and avoid posting material that could harm customers, colleagues or the organisation. A press release or public statement should be authorised by the appropriate person.`,
      example: `## Example: two messages, two channels

**Message A.** An organisation must tell 60 staff that their office is moving in eight weeks, that parking will not be provided, and that individual circumstances should be raised with line managers.

**Message B.** A colleague needs to know which room a 3pm meeting is in.

**Reasoning for A.** It affects everyone's working arrangements, is likely to cause anxiety, and must be consistent. The right approach is a structured written communication — a memo or email from a senior manager — followed by a team briefing. The written element gives everyone the same information and a record; the briefing allows questions. Instant messaging would create rumour and no shared record.

**Reasoning for B.** Low stakes, immediate, single recipient. An instant message is proportionate; a formal letter would be absurd and slower.

**Judgement point.** For A, the tone must be plain and factual without being cold. Saying "exciting new chapter" about a move that removes parking reads as insensitive; saying nothing about parking invites rumour. State the change, the reason, the date, what support is available, and who to speak to.

**Common mistake.** Using a single channel for a message that needs two: a written announcement alone leaves questions unanswered, while a briefing alone leaves no record and allows the message to vary between teams.`,
      practise: `## Activity 1 — Choose and justify

For each situation, name the most appropriate primary channel and give one reason.

1. Confirming a start date and salary to a new employee.
2. Telling 200 staff that the canteen will close for refurbishment next week.
3. Raising a safeguarding concern about a client.
4. Asking a supplier to correct an invoice error.

**Model answer**

1. Formal letter or contract of employment: it creates a durable, unambiguous record of terms the employee may need to rely on.
2. Email or staff memo, plus a notice in the canteen: one consistent message reaches everyone quickly, and a physical notice catches those who do not read email.
3. A documented report to the designated safeguarding lead, followed by a phone call if urgent: safeguarding requires a written record and an immediate response, so neither alone is enough.
4. Email, with the invoice reference quoted: it is a written record of the request, allows the correction to be traced, and is proportionate for a routine commercial matter.

## Activity 2 — Rewrite for the reader

Original: "Pursuant to the aforementioned restructure, personnel are advised that desk allocation will be subject to reassignment effective immediately."

Rewrite for staff, keeping the meaning, and state one barrier you have removed. (3 marks)

**Model answer**

- "Your desk will change from today because of the restructure. Your line manager will confirm your new desk by the end of the week."
- Barrier removed: semantic — "pursuant to the aforementioned" and "subject to reassignment" are vague and legalistic, so readers could not tell what was happening to them or when.
- The rewrite states the change, the reason and the timescale, which gives the reader something to act on.

## Activity 3 — Choose the method and channel

For each situation, choose an appropriate method and channel, and explain one professional or security consideration.

1. A company must announce a product recall to customers and the public.
2. A manager needs to discuss a sensitive performance concern with an employee.
3. A project team needs to share progress and assign actions to colleagues at different sites.
4. A business wants to publish a statement about a major service change.

**Model answer**

1. Written communication through an approved website notice and press release, supported by direct customer contact. The information must be accurate, clear and authorised.
2. A private face-to-face or secure video meeting, followed by a factual written record. Protect confidentiality and give the employee an opportunity to respond.
3. A collaboration platform or video meeting, supported by an action plan and recorded minutes. Use approved systems and make sure actions have owners and deadlines.
4. A formal written press release and website update, approved by the authorised communications lead. Check facts, tone, accessibility and the organisation's public digital footprint.`,
      check: [
        {
          prompt: "Which channel is least suitable for telling an employee they have not passed probation?",
          options: ["A formal letter", "A private meeting followed by written confirmation", "A group email", "A phone call followed by a letter"],
          answer: "A group email",
          feedback:
            "Probation failure is confidential and sensitive. It must never be communicated in a message other employees can see; a private meeting with written confirmation is appropriate.",
        },
        {
          prompt: "Jargon that means different things to different readers is which kind of barrier?",
          options: ["Physical", "Semantic", "Psychological", "Organisational"],
          answer: "Semantic",
          feedback:
            "Semantic barriers concern meaning — ambiguous or specialist language. Physical barriers concern the medium or environment.",
        },
        {
          prompt: "What is the strongest reason to follow a sensitive team briefing with a written summary?",
          options: [
            "It makes the message look more official",
            "It gives everyone the same information and a record of what was said",
            "It removes the need for line managers to answer questions",
            "It allows the organisation to avoid consulting staff",
          ],
          answer: "It gives everyone the same information and a record of what was said",
          feedback:
            "The written summary standardises the message and creates evidence. It supports, rather than replaces, the conversation and any consultation duty.",
        },
        {
          prompt: "Which is a written communication channel used to make an approved public announcement?",
          options: ["Press release", "Private team chat", "Informal corridor conversation", "Unrecorded phone call"],
          answer: "Press release",
          feedback:
            "A press release is a written public communication. It should be accurate, authorised and suitable for wider public scrutiny.",
        },
        {
          prompt: "Why should employees consider their digital footprint when using social media?",
          options: [
            "Posts are always private after a short time",
            "Posts can be copied and shared beyond the intended audience and may affect people or the organisation",
            "Social media is only used for internal communication",
            "Public posts never affect professional reputation",
          ],
          answer: "Posts can be copied and shared beyond the intended audience and may affect people or the organisation",
          feedback:
            "Public content can persist and spread. Employees should follow organisational policy and protect confidential information.",
        },
      ],
      recap: [
        "Decide purpose, audience, message and medium before you write.",
        "Methods include face-to-face, verbal and written communication; channels include email, phone, video, social media, intranet, internet, mobile apps, instant messaging and press releases.",
        "Match channel to audience, urgency, sensitivity, accessibility and the need for a record.",
        "Use professional etiquette, protect confidentiality and consider the digital footprint of public communication.",
        "Remove semantic, physical, psychological and organisational barriers deliberately.",
      ],
    },
  ],
};