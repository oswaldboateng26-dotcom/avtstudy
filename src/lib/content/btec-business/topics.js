// Pearson BTEC Level 3 National in Business — unit content.
// Platform-written revision material aligned to the published unit content for
// Units 1, 2, 3, 5, 6 and 8. It is not official Pearson material: the
// specification and the unit assignment briefs remain the source of truth.

export const unitMeta = {
  slug: "btec-business",
  qualificationType: "btec",
  subjectName: "Business",
  awardingBody: "Pearson",
  code: "",
  title: "Pearson BTEC Level 3 National Extended Diploma in Business",
  version: "Pearson BTEC Level 3 National (2016 suite)",
  specUrl: "https://qualifications.pearson.com/en/qualifications/btec-nationals/business-2016.html",
  summary:
    "Mandatory examined and set-task units plus the most popular optional units: exploring business, marketing campaigns, personal and business finance, international business, principles of management and recruitment.",
  contentNote:
    "Units 1, 2, 3, 5, 6 and 8 are published with revision notes, lessons, flashcards and practice questions. Other units in the qualification are not yet written and are shown as coming soon rather than half-finished. Content is platform-written revision material aligned to the published unit content — it is not official Pearson material, and your assignment brief or the unit specification is always the source of truth.",
};

export const businessTopics = [
  {
    ref: "Unit 1",
    title: "Exploring Business",
    component: "Mandatory units",
    summary:
      "Business features, ownership and aims, structure, the external environment, markets and the role of innovation and enterprise.",
    minutes: 90,
    objectives: [
      "Explain the features of different business types and what makes them successful",
      "Compare organisational structures and how they support business aims",
      "Analyse how the external environment affects a business using PESTLE",
      "Explain how market structure and competition affect pricing and behaviour",
      "Assess the contribution of innovation and enterprise to business success",
    ],
    keyTerms: ["Limited liability", "PESTLE", "Stakeholder", "Span of control", "Market structure", "Enterprise"],
    misconceptions: [
      "Profit is not the only aim: public sector bodies, charities and social enterprises are judged on their mission.",
      "A stakeholder is not the same as a shareholder — staff, customers, suppliers and the community all hold a stake.",
      "Growth is not automatically good: it strains cash flow, culture and quality.",
    ],
    examTips: [
      "Name the business in the scenario and apply the point to it; generic answers cap out low.",
      "For an 'analyse' question, give the cause, the effect on the business, and the consequence of that effect.",
      "Use the case study figures. A point with a number in it earns more than a general claim.",
    ],
    notes: `## Features of businesses
Every business combines **inputs** (people, materials, finance, information) to produce **outputs** (goods and services) for a **market**, with the aim of satisfying customer needs at a surplus.

| Ownership | Who controls it | Liability | Typical aim |
| --- | --- | --- | --- |
| Sole trader | One owner | Unlimited | Trade and keep profit |
| Partnership | Partners | Unlimited (usually) | Shared risk and profit |
| Private limited company (Ltd) | Shareholders | Limited | Trade and grow |
| Public limited company (plc) | Public shareholders | Limited | Trade, raise capital on a stock exchange |
| Public sector | Government | n/a | Public service |
| Charity / social enterprise | Trustees / members | Limited | A social mission |

**Aims** (long term) become **objectives** (SMART) become **targets**. Aims include profit, survival, growth, market share, customer satisfaction, service quality and social responsibility.

**Stakeholders** are anyone affected by or interested in the business: owners, employees, customers, suppliers, lenders, local community, government. Their interests pull in different directions — a pay rise for staffs is a cost to owners — so businesses **stakeholder map** by power and interest and manage the conflict.

## Structure
- **Hierarchical (tall)**: many layers, narrow span of control, close supervision, slower communication.
- **Flat**: few layers, wide span of control, faster decisions, more delegation.
- **Functional** (by specialism), **product-based**, **geographical**, **matrix** (function plus project; flexible, but conflicting priorities).

Structure supports aims: a flat structure speeds up customer response; a functional structure gives specialist expertise and economies of scale.

## The external environment — PESTLE
- **Political**: regulation, tax, trade policy, government stability.
- **Economic**: interest rates, inflation, exchange rates, unemployment, the business cycle.
- **Social**: demographics, lifestyle, health, education, culture.
- **Technological**: automation, e-commerce, R&D, digital channels.
- **Legal**: consumer, employment, health and safety, data protection law.
- **Environmental**: sustainability, carbon, waste, ethical sourcing.

PESTLE is analysis, not a list: state the factor, its effect on this business, and the opportunity or threat it creates.

## Markets and competition
**Market structure** runs from perfect competition (many sellers, identical products, price takers) through monopolistic competition and oligopoly (few large sellers, price and non-price rivalry) to monopoly (one dominant seller, high barriers to entry).

- **Demand** falls as price rises; **supply** rises as price rises. The market clears where they meet.
- **Price elasticity of demand** measures responsiveness: elastic demand loses revenue if you raise price; inelastic demand (necessities, strong brands) tolerates it.
- **Non-price competition**: branding, quality, service, convenience, loyalty schemes.
- **Barriers to entry**: capital cost, regulation, brand loyalty, economies of scale, patents.

## Innovation and enterprise
**Enterprise** is spotting an opportunity and taking the risk to exploit it. **Innovation** turns ideas into products, processes or business models that create value.

Benefits: new revenue streams, differentiation, efficiency, resilience, first-mover advantage.
Risks: cost of failure, disruption to the core business, customer resistance, being copied quickly.

## Worked example
A regional gym chain faces rising energy costs (economic), new accessibility duties (legal) and a home-workout app trend (technological). It responds by installing energy-efficient lighting (cost saving), adding accessible equipment (compliance plus new customers) and launching an app-based class subscription (new revenue, defends against the trend). Each response is judged on cost, risk and effect on its aim of retaining members.`,
    cards: [
      { front: "What is limited liability?", back: "Owners lose only the money they have put into the business, not their personal assets, if it fails." },
      { front: "What does PESTLE stand for?", back: "Political, Economic, Social, Technological, Legal, Environmental — the external factors analysed for a business." },
      { front: "Span of control", back: "The number of subordinates one manager directly supervises. A narrow span means closer supervision; a wide span means more autonomy." },
      { front: "Elastic vs inelastic demand", back: "Elastic: demand changes more than the price (luxuries, many substitutes). Inelastic: demand barely changes (necessities, strong brands)." },
      { front: "Economies of scale", back: "A fall in average cost as output rises — bulk buying, specialisation, spreading fixed costs. A barrier to entry for rivals." },
      { front: "Stakeholder conflict", back: "When two groups want incompatible things, e.g. staff want higher pay while owners want higher profit. Managed by prioritising by power and interest." },
    ],
    cards: [
      { front: "Span of control", back: "The number of subordinates one manager directly supervises." },
      { front: "PESTLE", back: "Political, Economic, Social, Technological, Legal, Environmental — the external environment analysis tool." },
      { front: "Economies of scale", back: "Falling average cost as output rises: bulk buying, specialisation, spreading fixed costs." },
      { front: "Enterprise", back: "Spotting an opportunity and taking the financial risk to exploit it." },
      { front: "Barrier to entry", back: "Something that makes it hard for a new competitor to enter a market, e.g. capital cost, regulation or brand loyalty." },
    ],
    questions: [
      {
        type: "analyse",
        difficulty: "medium",
        marks: 6,
        ao: "AO2",
        prompt:
          "A family-run garden centre converts to a private limited company to fund a second site. Analyse two ways the change of ownership could affect the business.",
        answer:
          "Limited liability protects the owners' personal assets if the business fails, which makes them more willing to invest and to take on the risk of a second site. A limited company can also raise capital by selling shares, giving the funds for the second site and for stock without a personal loan.",
        markPoints: [
          "Identifies the change from sole trader/partnership to limited company",
          "Limited liability protects personal assets, encouraging risk-taking and investment",
          "Share capital can be raised from new shareholders, funding expansion",
          "Downside: profits are shared with new shareholders and control is diluted",
          "Downside: legal and accounting obligations increase (annual accounts, filing)",
        ],
      },
      {
        type: "evaluate",
        difficulty: "hard",
        marks: 8,
        ao: "AO3",
        prompt:
          "Evaluate whether a growing independent retailer should move from a flat to a hierarchical structure.",
        answer:
          "A hierarchical structure adds layers of supervision, which helps a growing retailer control consistency across several shops and gives clear promotion paths, but it slows decisions and adds management cost. It is worth it once the owner can no longer personally oversee each site; below roughly three sites the added layer simply adds delay and cost.",
        markPoints: [
          "Recognises what a hierarchical structure adds: layers, supervision, clear responsibility",
          "Benefit: control and consistency across multiple sites",
          "Recognises flat structure's speed and low overhead at small scale",
          "Downside: slower communication, higher management cost, distance from the front line",
          "Judgement: worth it once size makes direct supervision impossible",
        ],
      },
    ],
  },
  {
    ref: "Unit 2",
    title: "Developing a Marketing Campaign",
    titleNote: "—",
    component: "Mandatory units",
    title2: "",
    summary:
      "Marketing aims and objectives, research, market segmentation, the marketing mix and how to justify a campaign in a set task.",
    minutes: 90,
    objectives: [
      "Set marketing aims and objectives that follow from a business's overall aims",
      "Use market research and segmentation to justify a campaign",
      "Apply the marketing mix to a specific product and audience",
      "Explain how a campaign's success would be measured",
    ],
    keyTerms: ["Marketing mix", "Segmentation", "Target market", "USP", "Quantitative research", "Brand positioning"],
    misconceptions: [
      "The marketing mix is not just the four Ps for every business: services add people, process and physical evidence.",
      "Market research is not only questionnaires — secondary data and internal sales data are usually cheaper and faster.",
      "A marketing aim is not a slogan: it must be measurable, e.g. 'increase repeat purchases by 15% in six months'.",
    ],
    examTips: [
      "In the set task, every decision must be justified by the research you were given, not by opinion.",
      "Write the marketing aims as SMART objectives — you are marked on this.",
      "Give the cost and the expected return of each element of the mix, then judge whether it is affordable.",
    ],
    notes: `## From business aims to marketing aims
Marketing aims translate the business's overall aims into customer-facing outcomes: increase market share, enter a new segment, build brand awareness, increase repeat purchase, reposition as premium.

Write them **SMART**: "increase sales of the lunch range to under-25s by 12% within nine months" beats "sell more lunches".

## Market research
- **Primary** (field): questionnaires, interviews, focus groups, observation, trials. Fresh and specific, but slow and costly.
- **Secondary** (desk): government statistics, competitor reports, trade press, loyalty or data, data. Cheap and fast, but may be out of date or not specific.
- **Qualitative** — why people behave as they do.
- **Quantitative** — how many, how often, how much.

Sampling matters: a sample must be **representative** of the target market, large enough, and free of leading questions. Sampling error and cost are the trade-offs.

## Segmentation
Split the market by **demographic** (age, income, lifecycle), **geographic** (region, urban/rural), **psychographic** (lifestyle, values) and **behavioural** (usage rate, benefits sought, loyalty).

Then **target** the segment the business can serve profitably, and **position** the product against competitors in the customer's mind (price, quality, convenience, ethics).

## The marketing mix
| Element | Decision | Evidence needed |
| --- | --- | --- |
| Product | Features, range, quality, branding, packaging, after-sales | Research on needs and competitor products |
| Price | Skimming, penetration, competitive, cost-plus, psychological | Elasticity, competitor prices, margin |
| Place | Physical shops, online, wholesale, direct | Where the segment actually buys |
| Promotion | Advertising, PR, sales promotion, direct, digital, sponsorship | Reach, cost per contact, message fit |

Services add **people** (staff behaviour), **process** (booking, delivery, complaints) and **physical evidence** (premises, uniforms, reviews).

## Budget and measurement
A campaign plan states: objective, target segment, mix decisions, timeline, budget, and the **measure of success** (sales uplift, leads, conversion, awareness, repeat rate, cost per acquisition). Compare spend with the expected return, and say what would make the campaign fail.

## Worked example
A leisure centre wants more 16–24 members. Research shows this group buys on social media and price. Marketing aim: "increase 16–24 memberships by 15% within six months". Mix: student off-peak price (penetration), Instagram and TikTok content with local gym-community promotion, online joining, and a referral reward. Cost 4,000 against an expected 300 extra memberships at 240 a year — affordable, and the measure is the monthly join rate by age band.`,
    cards: [
      { front: "Marketing mix (services)", back: "Product, price, place, promotion plus people, process and physical evidence." },
      { front: "Market segmentation", back: "Dividing a market by shared characteristics — age, income, location, lifestyle, behaviour — to target a group profitably." },
      { front: "SMART marketing aim", back: "Specific, measurable, achievable, relevant, time-bound." },
      { front: "Penetration pricing", back: "A low launch price to win market share quickly, raised later." },
      { front: "Secondary research", back: "Data someone else already collected: government statistics, reports, internal sales records." },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "Explain two reasons why a small business should use secondary research before paying for primary research.",
        answer:
          "Secondary research is far cheaper and faster: published market reports and government statistics can be read in an hour, while a survey costs money and takes weeks to design, run and analyse. It also gives a broader picture than a small sample, so the business can size a market before spending on its own research.",
        markPoints: [
          "Lower cost — published data is often free or cheap",
          "Faster — no design, fieldwork or analysis time",
          "Wider coverage — national data instead of a small local sample",
          "Helps frame primary research, e.g. which questions to ask",
        ],
      },
      {
        type: "evaluate",
        difficulty: "hard",
        marks: 8,
        prompt:
          "Evaluate whether a premium coffee brand should use penetration pricing to enter a new city.",
        markPoints: [
          "Defines penetration pricing: a low launch price to build share quickly",
          "Benefit: fast trial and word of mouth in a new market",
          "Problem: contradicts the premium positioning and may attract the wrong customers",
          "Problem: raising the price later can cause a backlash and lost customers",
          "Alternative: promotional offers on a limited basis, keeping the core price premium",
          "Judgement: for a premium brand, a limited trial offer is safer than a low permanent price",
        ],
      },
    ],
  },
  {
    ref: "Unit 3",
    title: "Personal and Business Finance",
    component: "Mandatory units",
    lessons: true,
    summary:
      "Functions of money, payment methods, savings and borrowing, and the business finance toolkit: sources of finance, costs, break-even, cash flow and ratios.",
    minutes: 100,
    objectives: [
      "Explain the functions and features of money and compare methods of payment",
      "Compare saving and borrowing options, and calculate their true cost",
      "Identify internal and external sources of business finance",
      "Calculate break-even, margins, markups and cash-flow figures",
      "Interpret the main accounting ratios and explain what each reveals",
    ],
    keyTerms: ["Break-even", "Contribution", "Liquidity", "Cash flow forecast", "AER", "Current ratio"],
    misconceptions: [
      "Profit is not cash: a profitable business can run out of money if customers pay late.",
      "Break-even is not the point of maximum profit — it is the point of zero profit.",
      "A higher gross margin does not guarantee a higher net profit: overheads decide that.",
    ],
    examTips: [
      "Show every calculation step; method marks are available even when the final figure is wrong.",
      "Always give units (£, %, units) and round as the question asks.",
      "Follow a calculation with a sentence saying what the result means for the business.",
    ],
    notes: `## Personal finance
- **Functions of money**: unit of account, means of payment, store of value, standard for deferred payment.
- **Methods of payment**: cash, debit card, credit card, bank transfer, standing order, direct debit, contactless, mobile payment, cheque. Each differs in speed, cost, risk and control.
- **Accounts**: current (day-to-day), savings (interest, limited access), ISA (tax-free interest), premium/regular saver (higher rate, capped deposits).
- **Borrowing**: overdraft, personal loan, credit card, mortgage, hire purchase, payday loan. Compare **APR** (the true annual cost including fees), term and total repayable.
- **Savings vs investment**: savings are protected and low risk; investments may beat inflation but can fall in value. **AER** lets you compare savings accounts fairly.
- **Insurance** transfers risk for a premium: the excess is what you pay when you claim.
- **Planning**: budget, emergency fund, protect against risk, plan for long-term goals.

## Business finance — sources
- **Internal**: retained profit, sale of assets, owner's capital, working capital control.
- **External**: bank loan, overdraft, mortgage, share capital, debenture, leasing, trade credit, crowdfunding, grant.
- Choose on **cost**, **risk**, **control** and **time**: short-term needs suit overdrafts and trade credit; long-term assets suit loans and shares.

## Costs, revenue, break-even
- Fixed costs do not vary with output; variable costs do.
- **Total cost** = fixed + variable. **Average cost** = total ÷ output.
- **Contribution per unit** = selling price − variable cost per unit.
- **Break-even (units)** = fixed costs ÷ contribution per unit.
- **Margin of safety** = actual sales − break-even sales.

## Cash flow and liquidity
A **cash flow forecast** tracks inflows and outflows month by month. **Net cash flow** = inflows − outflows. **Closing balance** = opening balance + net cash flow. A negative closing balance means the business cannot pay its bills even if it is profitable — the classic cause of small business failure.

**Liquidity ratios**: current ratio = current assets ÷ current liabilities (about 1.5–2 is comfortable); acid test excludes stock.

## Profitability
- **Gross profit** = revenue − cost of sales. **Gross margin** = gross profit ÷ revenue × 100.
- **Net profit** = gross profit − expenses. **Net margin** = net profit ÷ revenue × 100.
- **Mark-up** = profit ÷ cost; **margin** = profit ÷ selling price. They are not the same number.

## Worked example
Fixed costs £18,000; selling price £30; variable cost £18. Contribution = £12. Break-even = 18,000 ÷ 12 = **1,500 units**. At sales of 2,000 units the margin of safety is 500 units, and profit = 500 × £12 = £6,000.`,
    cards: [
      { front: "Break-even formula", back: "Fixed costs ÷ contribution per unit, where contribution = selling price − variable cost per unit." },
      { front: "Contribution per unit", back: "Selling price minus variable cost per unit — the money each sale puts towards fixed costs and profit." },
      { front: "Gross margin", back: "Gross profit ÷ revenue × 100." },
      { front: "Current ratio", back: "Current assets ÷ current liabilities. Around 1.5–2 suggests comfortable liquidity." },
      { front: "APR vs AER", back: "APR is the true annual cost of borrowing including fees; AER is the annual rate earned on savings, including compounding." },
      { front: "Net cash flow", back: "Cash inflows minus cash outflows in a period. Closing balance = opening balance + net cash flow." },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 6,
        prompt:
          "Fixed costs are £24,000. Each unit sells for £40 and has a variable cost of £16. Calculate the contribution per unit, the break-even point in units, and the profit at 1,200 units.",
        answer:
          "Contribution = £40 − £16 = £24 per unit. Break-even = £24,000 ÷ £24 = 1,000 units. At 1,200 units, sales exceed break-even by 200 units, so profit = 200 × £24 = £4,800.",
        markPoints: [
          "Contribution per unit = £24",
          "Break-even = fixed costs ÷ contribution = 1,000 units",
          "Margin of safety = 200 units",
          "Profit = 200 × £24 = £4,800",
        ],
      },
      {
        type: "analyse",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A profitable business reports a negative closing cash balance for two months. Analyse two reasons why this can happen.",
        answer:
          "Profit is recorded when a sale is made, not when the customer pays, so a business selling on 60-day credit can be profitable while having no cash in the bank. Cash also leaves for stock and equipment purchases that are not treated as an expense of the period, so a large stock build or asset purchase drains cash even in a good trading month.",
        markPoints: [
          "Credit sales: profit recognised before cash arrives",
          "Large purchases of stock or assets paid in cash",
          "Seasonal outflows, e.g. tax, VAT, insurance paid annually",
          "Loan repayments are a cash outflow but not an expense",
          "Consequence: cannot pay wages or suppliers, so may fail while profitable",
        ],
      },
    ],
  },
  {
    ref: "Unit 2",
    title: "Developing a Marketing Campaign",
    component: "Mandatory units",
    summary:
      "How to research a market, set marketing aims, justify a marketing mix and present a campaign rationale under timed conditions.",
    minutes: 80,
    objectives: [
      "Analyse research to identify a target segment and its needs",
      "Set SMART marketing aims and justify them",
      "Justify a marketing mix with costed decisions",
      "Evaluate how campaign success will be measured",
    ],
    keyTerms: ["Campaign rationale", "Market segmentation", "Brand positioning", "Marketing message", "Budget", "Media selection"],
    misconceptions: [
      "The set task rewards justification, not creativity: every choice needs a reason grounded in the research.",
      "A campaign budget must add up to the money available — costing each element is part of the marks.",
    ],
    examTips: [
      "Plan the structure before writing: research findings, aims, mix, budget, timeline, measurement.",
      "Reference the case study's own figures and constraints in every section.",
    ],
    notes: `## What the unit asks for
You are given a business scenario and market research, then produce a **rationale for a marketing campaign**: the aims, the target market, the mix, the budget, the timescale and how success will be judged.

## Research to insight
Group the research into: who the customer is (demographics, lifestyle, spending power), what they want, what competitors offer, and any constraint (budget, regulation, capacity).

Turn each insight into a decision, e.g. "68% of the segment buys via mobile, so the campaign budget will weight 60% to social and search."

## Aims and objectives
- One **marketing aim** (long term, e.g. become the leading local supplier of X).
- Two or three **SMART objectives** with a number, a date and a measure.

## The mix, costed
For each element state the decision, the reason, the cost and the expected effect. Include people, process and physical evidence for a service. Show the total budget and check it against the money available.

## Timeline and measurement
A week-by-week or month-by-month plan, with launch, mid-campaign review and end date. Measures: sales, redemption of offers, web traffic, leads, social engagement, new versus repeat customers, cost per acquisition, return on marketing investment.

## Judgement
Say what would make the campaign fail (a competitor's price cut, poor stock, weak message) and what you would change if early results were below target.`,
    cards: [
      { front: "Campaign rationale", back: "The written justification of a campaign: research, aims, mix, budget, timeline and measurement." },
      { front: "Segmentation", back: "Dividing a market into groups with similar needs so a campaign can target one group precisely." },
      { front: "Costed marketing mix", back: "Each element of the mix with its decision, reason, cost and expected effect." },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt: "Explain why a campaign's SMART objectives must be written before the marketing mix is chosen.",
        answer:
          "The objectives decide what the campaign must achieve and by when, and the mix is only the means to that end. Without a measurable target the business cannot choose between a cheap mass-media push and an expensive targeted one, and cannot tell afterwards whether the spend worked.",
        markPoints: [
          "Objectives define the target and the measure of success",
          "The mix is selected to achieve the objective, not the reverse",
          "Allows the budget to be judged against expected return",
          "Allows evaluation afterwards against a stated target",
        ],
      },
    ],
  },
  {
    ref: "Unit 5",
    title: "International Business",
    component: "Optional units",
    summary:
      "Why businesses trade internationally, the features of global markets, trade blocks, cultural differences and the factors that shape international success.",
    minutes: 75,
    notes: `## Why businesses trade internationally
Growth beyond a saturated home market, larger customer base, economies of scale, risk spreading, access to cheaper inputs, and responding to a competitor's move.

## How international business is carried out
Exporting, licensing and franchising, joint ventures, strategic alliances, and setting up overseas subsidiaries. Each step increases control but also cost and risk.

## Trading blocs and agreements
A **trading bloc** (e.g. the EU single market) removes barriers between members: free movement of goods, services, capital and labour, plus common standards. Members gain larger markets and economies of scale; they may lose sovereignty and face trade diversion from outside the bloc. **Tariffs**, **quotas**, **subsidies** and **embargoes** are the tools governments use to protect domestic industry.

## Factors to consider
- **Cultural**: language, religion, values, buying habits, negotiation style, ethics. Getting this wrong is the most common failure.
- **Economic**: income levels, exchange-rate risk, inflation, infrastructure.
- **Political and legal**: stability, regulation, ownership rules, corruption, consumer and employment law.
- **Financial**: how to fund the move and how to repatriate profit; exchange-rate exposure.

## Globalisation
Falling transport and communication costs plus trade agreements have integrated markets: wider customer base, cheaper inputs, greater competition, and exposure to global supply shocks. Multinationals gain scale and arbitrage but face coordination and reputational risk.

## Measuring success
Market share abroad, export revenue, profitability of the overseas operation, brand awareness, and whether the risk was worth the return against the original objectives.`,
    cards: [
      { front: "Trading bloc", back: "A group of countries that reduce or remove trade barriers between members, e.g. the EU single market." },
      { front: "Joint venture", back: "Two businesses creating a separate shared entity — shared cost and local knowledge, shared control and profit." },
      { front: "Trade diversion", back: "A bloc member switching from a cheaper outside supplier to a more expensive member because of the trade agreement." },
      { front: "Exchange-rate risk", back: "The risk that currency movements change the cost of imports or the value of export revenue." },
    ],
    questions: [],
  },
  {
    ref: "Unit 3",
    title: "Personal and Business Finance",
    component: "Mandatory units",
    summary:
      "Personal financial planning, borrowing and saving, then business finance sources, costs, break-even, cash flow and ratio analysis.",
    minutes: 110,
    objectives: [
      "Compare methods of payment, accounts and borrowing for a personal need",
      "Select appropriate sources of business finance and justify the choice",
      "Calculate costs, break-even, cash-flow balances and profitability ratios",
      "Interpret ratios and recommend action",
    ],
    keyTerms: ["APR", "AER", "Contribution", "Break-even", "Liquidity", "Gross and net margin"],
    misconceptions: [
      "Profit is not cash — a profitable business can fail through a cash shortfall.",
      "Break-even is zero profit, not maximum profit.",
      "Mark-up (on cost) and margin (on price) are different percentages of different bases.",
    ],
    examTips: [
      "Show the formula, the substitution and the answer with units — method marks survive a slip.",
      "Interpret every figure in a sentence: what it means and what the business should do.",
    ],
    notes: `## Personal finance essentials
Money performs four functions: a **unit of account**, a **means of payment**, a **store of value** and a **standard for deferred payment**.

Compare borrowing on **APR** (true annual cost including fees), term and total repayable. Compare savings on **AER** (annual equivalent rate, including compounding). An **ISA** shelters interest from tax; a **regular saver** pays a high rate on a capped monthly deposit.

Risk and reward: savings are protected and low risk; investments can beat inflation but can fall. **Insurance** transfers risk for a premium, with an **excess** payable on a claim.

## Sources of business finance
| Need | Typical sources | Why |
| --- | --- | --- |
| Day-to-day cash | Overdraft, trade credit, retained profit | Fast, flexible, short term |
| New equipment | Bank loan, hire purchase, leasing | Matched to the asset's life |
| Expansion | Loan, share capital, retained profit, crowdfunding | Large, long-term sums |
| Property | Mortgage | Secured, long term, lower rate |

Judge every source on **cost**, **risk**, **control** and **timing**.

## Costs and break-even
Total cost = fixed + variable. Average cost = total ÷ output.
**Contribution per unit** = price − variable cost per unit.
**Break-even units** = fixed costs ÷ contribution per unit.
**Margin of safety** = actual sales − break-even sales.

## Cash flow
Net cash flow = inflows − outflows. Closing balance = opening balance + net cash flow.
A negative closing balance means the business cannot settle its debts, whatever the profit figure says.

## Ratios
- **Gross margin** = gross profit ÷ revenue × 100
- **Net margin** = net profit ÷ revenue × 100
- **Current ratio** = current assets ÷ current liabilities (about 1.5–2 comfortable)
- **Acid test** = (current assets − inventory) ÷ current liabilities (about 1)
- **Mark-up** = profit ÷ cost × 100

## Worked example
Revenue £250,000; cost of sales £150,000; expenses £60,000.
Gross profit = £100,000 → gross margin 40%. Net profit = £40,000 → net margin 16%.
If current assets are £90,000 and current liabilities £60,000, the current ratio is 1.5: adequate but not generous.`,
    cards: [
      { front: "Break-even units", back: "Fixed costs ÷ contribution per unit." },
      { front: "Net profit", back: "Gross profit minus expenses (overheads)." },
      { front: "Gross margin", back: "Gross profit ÷ revenue × 100." },
      { front: "Current ratio", back: "Current assets ÷ current liabilities; 1.5–2 is generally comfortable." },
      { front: "Working capital", back: "Current assets minus current liabilities — the money available for day-to-day running." },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A business has revenue of £480,000, cost of sales of £300,000 and expenses of £120,000. Calculate gross profit, net profit, gross margin and net margin.",
        answer:
          "Gross profit = £480,000 − £300,000 = £180,000, so the gross margin is 180,000 ÷ 480,000 × 100 = 37.5%. Net profit = £180,000 − £120,000 = £60,000, so the net margin is 60,000 ÷ 480,000 × 100 = 12.5%.",
        markPoints: [
          "Gross profit = £180,000",
          "Gross margin = 37.5%",
          "Net profit = £60,000",
          "Net margin = 12.5%",
          "Interpretation: 25 percentage points of gross margin are absorbed by overheads",
        ],
      },
    ],
  },
  {
    ref: "Unit 5",
    title: "International Business",
    component: "Optional units",
    summary:
      "Why businesses trade internationally, how trading blocs and governments affect them, and the cultural and financial risks involved.",
    minutes: 70,
    objectives: [
      "Explain reasons why businesses trade internationally",
      "Assess how trading blocs and government action affect trade",
      "Analyse the cultural, economic and financial factors in entering a market",
    ],
    keyTerms: ["Tariff", "Quota", "Trading bloc", "Globalisation", "Joint venture", "Exchange rate"],
    misconceptions: [
      "Cheap labour is rarely the whole reason for offshoring — logistics, skills and quality matter as much.",
      "A larger market does not guarantee profit: adaptation costs can exceed the extra revenue.",
    ],
    examTips: ["Apply the factor to the named country and product; general answers score poorly.", "Give both opportunity and risk for each factor."],
    notes: `## Why trade internationally
New markets and revenue growth; economies of scale from larger volumes; lower costs (labour, materials, energy); access to skills and technology; spreading risk across markets; extending a product's life cycle; responding to a competitor's move.

## How businesses enter a market
Exporting (low cost, low control) → licensing and franchising (fast, but diluted brand control) → joint venture or alliance (shared cost and local knowledge) → overseas subsidiary (full control, highest cost and risk).

## Trading blocs
Members remove internal barriers and set common external tariffs. Gains: a larger market, economies of scale, common standards. Losses: sovereignty, adjustment costs, **trade diversion**.

Tools of protection: **tariffs**, **quotas**, **subsidies**, **embargoes**, and technical standards.

## Factors to assess
- **Cultural**: language, values, religion, buying habits, negotiation, ethics, marketing message. The most common cause of failure.
- **Economic**: income levels, infrastructure, inflation, unemployment, exchange-rate stability.
- **Political/legal**: stability, regulation, ownership restrictions, consumer and employment law, corruption.
- **Financial**: funding the move, repatriating profit, hedging currency exposure, transfer pricing rules.

## Globalisation
Falling transport and communication costs, trade liberalisation and multinationals have integrated markets. Effects: cheaper goods and wider choice; pressure on domestic jobs, wage levels and local culture; greater exposure to global shocks.`,
    cards: [
      { front: "Tariff", back: "A tax on imported goods, raising their price to protect domestic producers." },
      { front: "Quota", back: "A physical limit on the quantity of a good that can be imported." },
      { front: "Trade diversion", back: "Switching to a bloc partner's dearer goods because the tariff makes an outside supplier dearer." },
      { front: "Franchising abroad", back: "Selling the right to operate the business model in a territory: fast expansion, less control over standards." },
    ],
    questions: [],
  },
  {
    ref: "Unit 6",
    title: "Principles of Management",
    component: "Management",
    summary:
      "Management definitions, roles and functions, organisational culture and stakeholders, quality, teams, motivation and performance.",
    minutes: 300,
    objectives: [
      "Explain definitions of management and the functions managers perform",
      "Analyse how structure and culture affect performance",
      "Apply motivational theory to a workplace situation",
      "Evaluate quality and performance management approaches",
    ],
    keyTerms: ["Management by objectives", "Span of control", "Tuckman", "Herzberg", "Total quality management", "Stakeholder"],
    misconceptions: [
      "Leadership and management overlap but differ: management brings order and control, leadership sets direction and creates change.",
      "Herzberg's hygiene factors do not motivate — they only stop dissatisfaction.",
    ],
    examTips: [
      "Name the theorist, state the idea, then apply it to the case: theory, application, judgement.",
      "For an 8-mark evaluate, reach a judgement that weighs both sides.",
    ],
    notes: `## Definitions and functions
Management is getting work done through other people by planning, organising, directing and controlling resources to meet objectives.

Fayol's functions: **planning**, **organising**, **commanding**, **coordinating**, **controlling**. Modern summaries: set objectives, organise, motivate, measure, develop people.

**Leadership vs management**: managers administer and maintain; leaders innovate and inspire. Styles: autocratic (fast, low engagement), democratic (better buy-in, slower), laissez-faire (autonomy, weak for inexperienced teams), transactional (reward and sanction), transformational (shared vision and change).

## Culture and structure
Handy's cultures — **power**, **role**, **task**, **person**. Structure: hierarchical/flat, functional, product, geographical, matrix. Structure and culture must fit the strategy: a fast-changing market punishes a rigid role culture.

## Motivation
- **Taylor**: scientific management, pay tied to output — works for simple, measurable tasks, but ignores intrinsic motivation.
- **Mayo**: human relations — attention and group norms affect output.
- **Maslow**: a hierarchy from physiological needs to self-actualisation; lower needs first.
- **Herzberg**: hygiene factors (pay, conditions, policy) prevent dissatisfaction but do not motivate; motivators (achievement, recognition, responsibility, growth) do.
- **Vroom**: expectancy — effort → performance → reward, each must be believed in.

## Teams and performance
Tuckman: forming, storming, norming, performing, adjourning. Belbin's roles balance a team. Performance is measured against SMART targets, appraisal and KPIs.

## Quality
Quality control (inspect at the end) versus quality assurance (build it in); TQM (everyone responsible); continuous improvement (Kaizen).`,
    cards: [
      { front: "Herzberg's two factors", back: "Hygiene factors prevent dissatisfaction; motivators (achievement, recognition, responsibility, growth) create satisfaction." },
      { front: "Autocratic leadership", back: "Decisions made by the leader alone — fast, but low engagement and dependent on the leader's judgement." },
      { front: "Role culture", back: "Handy's culture where procedures, job descriptions and hierarchy govern how work is done." },
      { front: "TQM", back: "Total quality management: everyone in the business is responsible for quality, not just an inspection team." },
    ],
    questions: [],
  },
  {
    ref: "Unit 6",
    title: "Principles of Management",
    component: "Optional units",
    summary:
      "Definitions and functions of management, business culture, stakeholder influence, quality, team development and performance measurement.",
    minutes: 80,
    objectives: [
      "Explain the functions of management and how they contribute to objectives",
      "Analyse how culture and structure influence behaviour",
      "Assess stakeholder influence on management decisions",
      "Evaluate approaches to quality and team development",
    ],
    keyTerms: ["Span of control", "Delegation", "Stakeholder", "Kaizen", "Appraisal", "KPI"],
    misconceptions: [
      "Delegation is not abdication: the manager remains accountable for the outcome.",
      "Quality assurance is about the process, not inspecting finished output.",
    ],
    examTips: [
      "Use the theory by name and then apply it to the scenario; naming alone earns little.",
      "For 'assess' questions, give both sides and reach a supported judgement.",
    ],
    notes: `## Definitions and functions
Management is the process of coordinating people and resources to achieve organisational objectives efficiently and effectively. **Efficiency** is doing things right (cost); **effectiveness** is doing the right things (outcome).

Functions: **planning**, **organising**, **leading/motivating**, **controlling** (measuring against plan and correcting).

Levels: strategic (long-term direction), tactical (medium-term, departmental), operational (day-to-day supervision).

**Delegation** passes authority to a subordinate while accountability stays with the manager. Benefits: develops staff, frees the manager, faster decisions. Risks: poor selection, unclear briefs.

**Span of control**: narrow means close supervision and tall structure; wide means autonomy and flat structure.

## Culture and stakeholders
Culture is shaped by leadership, structure, history, size and sector, and is revealed by what is rewarded and tolerated. Stakeholders (owners, staff, customers, suppliers, lenders, community, government) vary in power and interest; management balances conflicting demands.

## Quality
- **Quality control**: inspection and rejection at the end — catches faults, wastes what is already made.
- **Quality assurance**: standards and checks built into each stage.
- **TQM**: everyone owns quality; continuous improvement; right first time.
- **Kaizen**: small, continuous improvements from the people doing the work.

## Teams
Tuckman's stages: **forming, storming, norming, performing, adjourning**. Managers set clear goals, define roles, resolve conflict early and recognise achievement.

## Measuring performance
KPIs must be specific and comparable: output per hour, defect rate, absence, customer satisfaction, cost per unit, on-time delivery. Appraisal compares performance with targets and sets development goals.`,
    cards: [
      { front: "Efficiency vs effectiveness", back: "Efficiency is doing things right (low waste); effectiveness is doing the right things (right outcome)." },
      { front: "Delegation", back: "Passing authority to a subordinate for a task — accountability stays with the manager." },
      { front: "Quality assurance", back: "Building standards and checks into the process so faults do not happen, rather than inspecting at the end." },
      { front: "Kaizen", back: "Continuous improvement: many small changes suggested by the people doing the work." },
    ],
    questions: [
      {
        type: "evaluate",
        difficulty: "hard",
        marks: 8,
        prompt:
          "A manufacturer has high staff turnover and rising defect rates. Evaluate whether introducing total quality management is the right response.",
        answer:
          "TQM addresses the defect rate directly: giving teams ownership of quality and running Kaizen builds improvement into the process rather than inspecting faults at the end, which also raises engagement and so may reduce turnover. It is not a quick fix though — it needs training, visible management commitment and time before results appear, and if turnover is driven by pay or shift patterns it will not touch the real cause. It is the right response to the defects, but only alongside work on why staff are leaving.",
        markPoints: [
          "Defines TQM: everyone responsible for quality, continuous improvement, right first time",
          "Benefit: fewer defects, less rework and scrap, lower costs",
          "Benefit: staff involvement and ownership can improve motivation and retention",
          "Limitation: needs training, time and consistent management commitment",
          "Limitation: turnover may have a different cause (pay, workload, management style)",
          "Judgement: appropriate for defects, but must be paired with the cause of turnover",
        ],
      },
    ],
  },
  {
    ref: "Unit 8",
    title: "Recruitment and Selection",
    component: "Optional units",
    summary:
      "The recruitment process from identifying a vacancy to induction, including documentation, legal duties and selection methods.",
    minutes: 60,
    objectives: [
      "Explain each stage of the recruitment and selection process",
      "Analyse the purpose of recruitment documentation",
      "Assess the reliability of different selection methods",
      "Explain the legal duties that apply to recruitment",
    ],
    keyTerms: ["Person specification", "Job description", "Shortlisting", "Induction", "Equality Act 2010"],
    misconceptions: [
      "Interviews alone are a weak predictor of performance; work samples and structured scoring are stronger.",
      "The Equality Act covers all nine protected characteristics throughout recruitment, not just at the offer stage.",
    ],
    examTips: ["Link each stage to its purpose and to the cost of getting it wrong.", "Name the law and the protected characteristics you are applying."],
    notes: `## The process
1. **Identify the need** — a vacancy, growth or a new role. Check whether the work could be redesigned or automated first.
2. **Job analysis** → **job description** (title, duties, responsibilities, reporting line, conditions).
3. **Person specification** — essential and desirable skills, qualifications, experience and attributes (often in the **seven-point plan**: physical make-up, attainments, general intelligence, special aptitudes, interests, disposition, circumstances).
5. **Advertise** where the target candidates look: internal notice, job boards, social media, agencies, schools and colleges.
6. **Shortlist** against the person specification, scoring each applicant.
7. **Select** — interviews (structured beats unstructured), work samples and tests, assessment centres, references.
8. **Offer and contract**, including conditional checks (right to work, references, DBS where relevant).
9. **Induction** — introduces the culture, the role, the people and the safety rules; a poor induction drives early leavers.

## Legal framework
The **Equality Act 2010** protects nine characteristics: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, sexual orientation. Recruitment must avoid direct and indirect discrimination, and reasonable adjustments must be made. Also relevant: the **Employment Rights Act 1996** (contract terms, written particulars), **National Minimum Wage**, and **data protection** (GDPR/UK GDPR) for applicant records.

## Cost of a bad hire
Advertising and agency fees, management time, training, lower productivity, impact on the team and customers, and the cost of repeating the process. Structured selection reduces this.`,
    cards: [
      { front: "Person specification", back: "The profile of the ideal candidate: essential and desirable skills, experience and qualities, used to shortlist." },
      { front: "Structured interview", back: "Every candidate is asked the same questions against the same scoring criteria, which makes comparison fairer and more reliable." },
      { front: "Induction", back: "The introduction of a new starter to the role, the people, the culture and the safety rules." },
      { front: "Equality Act 2010", back: "Protects nine characteristics in recruitment and employment and requires reasonable adjustments." },
    ],
    questions: [],
  },
];