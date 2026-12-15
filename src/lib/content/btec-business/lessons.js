// Ascend lessons for Pearson BTEC Level 3 National in Business, keyed by unit
// reference. Each lesson follows Understand, Example, Practise, Check.

export const businessLessons = {
  "Unit 1": [
    {
      key: "l1",
      title: "Aims, objectives and the type of business",
      objective: "Explain how ownership and aims shape what a business does, and write objectives that can be measured.",
      minutes: 15,
      understand: `A business exists to satisfy a need at a surplus. **Ownership** decides who controls it, who takes the risk and who keeps the reward.

| Ownership | Liability | Control | Best suited to |
| --- | --- | --- | --- |
| Sole trader | Unlimited | One person | Small, low-capital, fast decisions |
| Partnership | Usually unlimited | Shared | Professional services |
| Private limited company (Ltd) | Limited | Shareholders | Growing firms wanting investment |
| Public limited company (plc) | Limited | Public shareholders | Large firms needing capital |
| Social enterprise | Limited | Trustees / members | A mission funded by trade |

**Aims** are long term (survive, grow, serve a mission). **Objectives** are the measurable steps towards them, and a well-written objective is **SMART**: specific, measurable, achievable, relevant, time-bound.

"Improve customer service" is an aim. "Raise the average review score from 4.1 to 4.5 by June" is an objective you can actually manage against.`,
      example: `A two-person plumbing partnership wins a contract maintaining a chain of care homes. The work needs two extra vans and three staff.

**Stay a partnership**: the partners borrow £60,000 personally. If the contract fails, their homes are at risk, but they keep full control and all profit.

**Become a limited company**: they sell shares to raise the money. Their personal assets are protected and the company can grow, but profit is now shared and the company must file annual accounts publicly.

A sensible objective either way: "increase monthly revenue from £18,000 to £26,000 within 12 months by adding three staff and two vans" — it is measurable, achievable and time-bound.`,
      practise: `Write two SMART objectives for a local bakery that wants to open a second shop.

**Check your answer against this model:**
1. "Increase weekly revenue from £4,200 to £6,000 within nine months of opening the second shop."
2. "Achieve a 30% repeat-customer rate at the new shop within six months, measured by loyalty-card data."

Both have a number, a deadline and something the owner controls. "Become the best bakery in town" fails all three — you cannot measure it or know when it is done.`,
      check: [
        {
          prompt: "Which of these is a SMART objective?",
          options: [
            "Grow the business significantly",
            "Increase market share from 8% to 11% by December next year",
            "Be the best in the market",
            "Improve customer satisfaction",
          ],
          answer: "Increase market share from 8% to 11% by December next year",
          feedback: "It has a measure (8% to 11%), a target and a deadline — the three things the other options lack.",
        },
        {
          prompt: "What does limited liability protect?",
          options: [
            "The business's customers from poor service",
            "The owners' personal assets if the business fails",
            "The business from paying tax",
            "Employees' jobs",
          ],
          answer: "The owners' personal assets if the business fails",
          feedback: "Shareholders of a limited company can lose what they invested, but not their house — unlike a sole trader.",
        },
      ],
      recap: [
        "Ownership decides control, risk and reward.",
        "Limited liability protects personal assets; unlimited does not.",
        "Objectives must be SMART to be manageable.",
      ],
    },
    {
      key: "l2",
      title: "PESTLE and the competitive environment",
      objective: "Use PESTLE to turn external factors into opportunities and threats for a named business.",
      minutes: 15,
      understand: `**PESTLE** scans the outside world: **P**olitical, **E**conomic, **S**ocial, **T**echnological, **L**egal, **E**nvironmental.

The scan is only the start. An award-winning answer names the factor, says what it does to *this* business, and says what the business should do about it.

| Factor | Example | Opportunity or threat |
| --- | --- | --- |
| Economic | Interest rates rise | Mortgage costs up, so discretionary spending falls |
| Social | More flexible working | Demand for home delivery rises |
| Legal | New allergen labelling rules | Cost of relabelling, but a trust advantage if done well |
| Environmental | Plastic packaging levy | Cost to switch packaging; advantage to be seen as greener |

**Competition** sits alongside: how many rivals, how similar their products are, how easy it is to enter the market, and whether customers can switch cheaply. The easier switching is, the more a business must compete on something other than price.`,
      example: `A garden centre faces: a rise in energy costs (economic), a new minimum wage rate (political/legal), and a trend towards growing vegetables at home (social).

**Opportunity**: the grow-your-own trend creates demand for seeds, compost and advice — a free workshop series brings new customers in.

**Threat**: energy costs raise the cost of heating glasshouses, and the wage rise increases staffing costs, so margins are squeezed exactly when the market is growing. Raising prices risks losing the very customers the trend attracted.

That is PESTLE done properly: a factor, its effect on this business, and the opportunity or threat it creates.`,
      practise: `Take a gym and identify one technological and one social factor. For each, write one opportunity and one threat.

**Model answer:**
- Technological — a popular home-workout app. Threat: members cancel and train at home. Opportunity: launch a hybrid membership with an app and live classes, keeping the monthly fee.
- Social: growing interest in mental wellbeing. Opportunity: add yoga and mindfulness classes that attract a new, higher-paying group. Threat: if a rival offers them first, the gym is seen as dated.`,
      check: [
        {
          prompt: "A rise in interest rates is which PESTLE factor?",
          options: ["Political", "Economic", "Social", "Technological"],
          answer: "Economic",
          feedback: "Interest rates affect borrowing costs and consumer spending — an economic factor.",
        },
        {
          prompt: "What makes a market easy to enter?",
          options: [
            "High capital costs and strict licences",
            "Strong brand loyalty among customers",
            "Low capital costs and few regulations",
            "Patents held by existing firms",
          ],
          answer: "Low capital costs and few regulations",
          feedback: "Low barriers to entry mean rivals can appear quickly, so competition is more intense.",
        },
      ],
      recap: ["PESTLE is analysis: factor → effect → opportunity or threat.", "Switching costs and barriers to entry set how hard competition is.", "Apply every point to the named business."],
    },
  ],
  "Unit 2": [
    {
      key: "l1",
      title: "From research to a justified campaign",
      objective: "Turn market research into a target segment, SMART aims and a costed marketing mix.",
      minutes: 18,
      understand: `A campaign rationale has six parts, and each must be justified by the research you were given:

1. **Findings** — what the research shows about the customer, the competitors and the constraints.
2. **Target segment** — who the campaign is for, defined by need rather than just age.
3. **Aims and objectives** — one long-term aim, two or three SMART objectives.
4. **Marketing mix** — product, price, place, promotion (plus people, process, physical evidence for a service), each with a decision, a reason and a cost.
5. **Budget and timeline** — the total must fit the money available.
6. **Measurement** — the numbers that will show whether it worked.

The marks come from the **reason**, not the idea. "Use Instagram" scores little; "use TikTok and Instagram because 71% of the segment finds new venues on mobile, costing £9,000 of the £14,000 budget" earns the marks.`,
      example: `A cinema has research showing that 16–24s come in groups, buy online, and care about price; its weekday afternoons are half empty.

**Segment**: groups of 16–24s, weekday afternoons.
**Objective**: "increase weekday afternoon ticket sales to 16–24s by 20% within three months."
**Mix**: a £6 group ticket (penetration price, because research shows price is the barrier); online booking only (that is where this group buys); TikTok and Instagram content made by local students (cheap, reaches the group where they already are); a student night with a host (people and physical evidence — an event feels different from a cheap ticket).
**Budget**: £14,000 — £9,000 social, £3,000 content creators, £2,000 hosting.
**Measurement**: tickets sold in the target slot, tracked against the same slot last year.`,
      practise: `A garden centre wants more families in the school holidays. Write one SMART objective and one promotion decision, each with its reason.

**Model answer**: objective — "increase family-visit footfall by 15% during the six-week summer holiday, measured by loyalty-card transactions." Promotion — "a free children's planting workshop every Saturday, because it gives families a reason to come in and the parent then buys compost and plants." Both are specific, and each decision has a reason tied to the goal.`,
      check: [
        {
          prompt: "What must every element of the marketing mix include in a rationale?",
          options: [
            "A creative slogan",
            "A decision, a reason and a cost",
            "A competitor comparison",
            "A celebrity endorsement",
          ],
          answer: "A decision, a reason and a cost",
          feedback: "Justification and cost are what earn the marks; creativity alone does not.",
        },
        {
          prompt: "Why must a campaign budget be costed element by element?",
          options: [
            "To make the document longer",
            "So the total can be checked against the money available",
            "Because the research demands it",
            "So the business can avoid tax",
          ],
          answer: "So the total can be checked against the money available",
          feedback: "An uncosted plan is not a plan — the total has to fit the available budget.",
        },
      ],
      recap: ["Justify every decision with the research.", "One aim, two or three SMART objectives.", "Cost each element and check the total."],
    },
  ],
  "Unit 3": [
    {
      key: "l1",
      title: "Break-even and contribution",
      objective: "Calculate contribution, break-even and margin of safety, and explain what the figures mean.",
      minutes: 18,
      understand: `**Contribution** is the money each sale puts towards fixed costs and then profit:

> contribution per unit = selling price − variable cost per unit

**Break-even** is the number of units where total contribution exactly covers fixed costs:

> break-even units = fixed costs ÷ contribution per unit

**Margin of safety** is how far actual sales sit above break-even:

> margin of safety = actual sales − break-even sales

Break-even is not the goal — it is the floor. Below it the business makes a loss; above it, every extra unit adds its full contribution to profit.

Two levers improve break-even: **raise the price** (if demand allows) or **cut variable cost** (a cheaper supplier). Cutting fixed costs lowers the break-even point without changing contribution.`,
      example: `A cake maker has fixed costs of £9,000 a year (kitchen rent, insurance, equipment). Each cake sells for £28 and uses £12 of ingredients and packaging.

- Contribution = £28 − £12 = **£16**
- Break-even = £9,000 ÷ £16 = **563 cakes a year**
- She sells 800 cakes: margin of safety = **237 cakes**
- Profit = 237 × £16 = **£3,792**

If she negotiates cheaper packaging at £10 per cake, contribution rises to £18 and break-even falls to 500 cakes. The same sales now produce 300 × £18 = £5,400 profit — £1,608 more for no extra selling.`,
      practise: `Fixed costs are £36,000. Price is £45, variable cost £27. Sales are 2,600 units. Work out contribution, break-even, margin of safety and profit.

**Model answer**: contribution = £25 − £15 = £18. Break-even = £36,000 ÷ £18 = **2,000 units**. Margin of safety = 2,600 − 2,000 = 600 units. Profit = 600 × £18 = **£10,800**. Always show the formula, the substitution and the units.`,
      check: [
        {
          prompt: "Fixed costs are £12,000, price £25, variable cost £15. What is break-even?",
          options: ["480 units", "1,200 units", "800 units", "1,500 units"],
          options_note: "",
          answer: "1,200 units",
          feedback: "Contribution = £10, and 12,000 ÷ 10 = 1,200 units.",
        },
        {
          prompt: "What does a margin of safety of zero mean?",
          options: [
            "The business is making a large profit",
            "Sales are exactly at break-even, so profit is zero",
            "Fixed costs have been paid twice",
            "The business has no fixed costs",
          ],
          answer: "Sales are exactly at break-even, so profit is zero",
          feedback:
            "At zero margin of safety, sales are exactly at break-even — any fall in sales turns the profit into a loss.",
        },
      ],
      recap: ["Contribution = price − variable cost.", "Break-even = fixed costs ÷ contribution.", "Margin of safety shows how much sales can fall before a loss."],
    },
    {
      key: "l2",
      title: "Cash flow versus profit",
      objective: "Build a cash-flow forecast and explain why a profitable business can still run out of cash.",
      minutes: 16,
      understand: `**Profit** is revenue minus costs over a period. **Cash** is money actually moving in and out of the bank. They are not the same thing, and the difference sinks small businesses.

> net cash flow = inflows − outflows
> closing balance = opening balance + net cash flow

A business can record a sale in January, be owed the money for 60 days, and still have to pay wages in January. On paper it is profitable; in the bank it is empty.

**Cash drains** that are not expenses: buying stock, buying equipment, repaying a loan, paying VAT and tax bills.
**Cash arrives late** from: credit customers, slow-paying large clients, seasonal trade.

Forecasts let a business see a shortfall months ahead and arrange an overdraft, chase debtors, delay a purchase or negotiate better terms — rather than discovering it on payday.`,
      example: `A wedding photographer invoices £3,000 in April, payable in 60 days, and pays £900 of costs in April.

**April profit:** £3,000 − £900 = £2,100 profit on paper.
**April cash**: inflow £0, outflow £900 → net cash flow **−£900**. Closing balance falls by £900.

She is profitable and getting poorer in the bank. Two fixes: take a 30% deposit at booking (cash now), and hold two months of running costs as a buffer.`,
      practise: `A shop has an opening balance of £5,000. Inflows are £9,000 and outflows £13,500. What is the closing balance, and what should the owner do?

**Model answer**: net cash flow = −£4,500, closing balance = £4,500. It is positive, so no crisis — but the trend is negative and the buffer is thin. She should chase debtors, delay non-urgent purchases and agree an overdraft facility before the buffer disappears.`,
      check: [
        {
          prompt: "Which of these reduces cash but is not an expense?",
          options: [
            "Paying wages",
            "Buying a delivery van outright",
            "Paying electricity",
            "Paying interest on a loan",
          ],
          answer: "Buying a delivery van outright",
          feedback: "The van is an asset: cash leaves now, but the cost is spread over its life as depreciation.",
        },
        {
          prompt: "A business records a £5,000 profit but its closing cash balance is negative. What is the most likely cause?",
          options: [
            "It sold too much",
            "Its customers have not paid yet",
            "Its prices are too high",
            "It has no fixed costs",
          ],
          answer: "Its customers have not paid yet",
          feedback: "Profit is recorded when the sale is made; the cash arrives later, after the bills have gone out.",
        },
      ],
      recap: ["Profit is not cash.", "Closing balance = opening balance + net cash flow.", "Forecast early so you can act before the shortfall."],
    },
  ],
  "Unit 6": [
    {
      key: "l1",
      title: "Motivation and management style",
      objective: "Apply Herzberg and Maslow to choose a management response to low motivation.",
      minutes: 16,
      understand: `Motivation theories explain why people put effort in — and what managers can actually change.

**Taylor** (scientific management): pay tied directly to output. Works for simple, measurable work, but ignores pride, autonomy and belonging.

**Maslow**: a hierarchy — physiological, safety, social, esteem, self-actualisation. Lower needs dominate until they are met; you cannot motivate with praise if people are worried about job security.

**Herzberg's two factors** is the most useful in an exam:
- **Hygiene factors** — pay, conditions, policy, supervision, job security. If these are poor, people are dissatisfied. Fixing them removes dissatisfaction but does **not** create motivation.
- **Motivators** — achievement, recognition, the work itself, responsibility, advancement, growth. These create genuine motivation.

The practical consequence: a pay rise can end a complaint and still leave a bored team.

**Management style** matters too: autocratic (fast, low engagement), democratic (buy-in, slower), laissez-faire (autonomy, weak with inexperienced teams), transformational (shared vision, high commitment).`,
      example: `A call centre has 40% annual turnover. Exit interviews cite repetitive work and no progression. It responds with a 4% pay rise.

**Herzberg's verdict:** pay is a hygiene factor, so the rise removes a grumble without creating motivation. Attrition barely changes. The motivators were missing: no recognition, no responsibility, no route to progress.

A better package: team ownership of one improvement each month (responsibility), a monthly recognition scheme tied to customer feedback (recognition), a clear path from advisor to team leader (advancement), and coaching (growth). Keep the pay rise — it stops the dissatisfaction getting worse — but it is not the fix.`,
      example: `A warehouse has 40% annual staff turnover and rising picking errors.

**Wrong diagnosis**: "they are demotivated, so offer a bonus". Pay is a hygiene factor — a bonus may stop people leaving for a month, but the error rate is caused by rushing and unclear targets.

**Better response**: clear daily targets and visible performance (motivators), training so people feel competent (growth), a team brief so people know why speed matters (belonging and purpose), plus fixing the broken heating (hygiene). The hygiene fix stops the complaints; the motivators change the behaviour.`,
      practise: `A call centre has high turnover and low morale. Name one hygiene factor and one motivator you would change, and say what each will achieve.

**Model answer**: hygiene — publish shift patterns a month ahead so people can plan their lives; this reduces the constant low-level dissatisfaction. Motivator — give each advisor ownership of a customer issue until it is resolved, with recognition for the best resolutions; this gives responsibility and achievement, which is what actually lifts motivation. Fixing only the shifts would produce people who are no longer annoyed but still not engaged.`,
      check: [
        {
          prompt: "According to Herzberg, which of these is a motivator?",
          options: ["Salary", "Working conditions", "Recognition for achievement", "Company policy"],
          answer: "Recognition for achievement",
          feedback: "Recognition, responsibility, growth and the work itself are motivators; pay, conditions and policy are hygiene factors.",
        },
        {
          prompt: "Why is delegation more than simply handing over a task?",
          options: [
            "Because the manager keeps accountability for the outcome",
            "Because it saves the manager time",
            "Because it needs no briefing",
            "Because it removes the need for training",
          ],
          answer: "Because the manager keeps accountability for the outcome",
          feedback: "Authority passes down, accountability stays with the manager — so the brief, resources and checkpoints matter.",
        },
      ],
      recap: ["Hygiene factors prevent dissatisfaction; motivators create it.", "Match the theory to the cause of the problem.", "Delegation passes authority, not accountability."],
    },
  ],
};