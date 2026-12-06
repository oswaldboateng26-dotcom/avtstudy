import { digitalCore } from "./core";

/**
 * T Level Digital Data Analytics — Pearson, QN 610/5800/2.
 *
 * Specification Version 1.1 (August 2026), first teaching September 2025.
 * Core 50% (Core Paper 1, Core Paper 2, employer-set project); occupational
 * specialism Data Analytics Technician 50%, with the six content areas listed
 * in section 4 of the specification. This qualification replaces 603/6902/4.
 */
const specialismTopics = [
  {
    component: "Data Analytics Technician",
    ref: "DDA 1 — Sourcing, organising and formatting data",
    title: "Sourcing, organising and formatting data securely",
    summary:
      "Where data comes from, how it is collected and cleaned, and how to store it so that analysis is trustworthy and lawful.",
    minutes: 50,
    objectives: [
      "Distinguish primary and secondary data and evaluate their fitness for purpose",
      "Explain structured, semi-structured and unstructured data",
      "Apply validation and cleaning techniques to a dataset",
      "Explain normalisation and why it matters for analysis",
      "Describe how to store data securely and lawfully",
    ],
    keyTerms: [
      "Primary data",
      "Secondary data",
      "Structured data",
      "Unstructured data",
      "Validation",
      "Cleaning",
      "Data type",
      "Normalisation",
      "Data dictionary",
      "Retention",
      "Pseudonymisation",
    ],
    notes: `## Sources

**Primary** data you collect for this question: a survey, sensor readings, transaction logs. It fits the question exactly but costs time and carries your own bias.

**Secondary** data someone else collected: published statistics, open data, a CRM export, a purchased dataset. Cheap and often large, but it was collected for another purpose, its method may be undocumented and its definitions may not match yours.

Evaluate any source on: who collected it, why, when, how, what population it covers, and whether the definitions match the question. A dataset of "customers" that excludes guest checkouts will quietly understate demand.

## Types of data

- **Structured** — rows and columns with defined types: a sales table, a sensor feed with a schema.
- **Semi-structured** — some structure: JSON, XML, log files.
- **Unstructured** — free text, images, audio, call recordings. Requires extraction before analysis (keyword matching, topic modelling, speech to text).

## Collecting it properly

Define each field before you collect: name, type, allowed values, whether it is mandatory, and how it is measured. That definition is the **data dictionary**, and without it two analysts will disagree about what a column means.

**Validation** at the point of entry prevents bad data: type checks, range checks, format checks, lookup lists, mandatory fields, and duplicate checks. Prevention is far cheaper than cleaning.

## Cleaning

Expect to spend most of your time here. The standard sequence:
1. **Profile** — count rows, distinct values, blanks, minimum and maximum.
2. **Remove duplicates** — decide what makes a record unique.
3. **Standardise** — consistent date formats, capitalisation, units, and category labels (UK and United Kingdom are the same country).
4. **Handle missing values** — drop, impute with a stated method, or keep and flag. Never silently replace blanks with zero, which changes the average.
5. **Handle outliers** — investigate before deleting; an outlier is often the most interesting record.
6. **Check referential integrity** — every order's customer id should exist in the customer table.
7. **Document every change** so the analysis can be reproduced.

**Normalisation** (in the data sense) rescales values so they can be compared — for example converting all weights to kilograms, or scaling a 1-5 survey and a 0-100 score onto the same range.

## Storing it securely

Store only what the question needs, with the minimum access. Encrypt at rest and in transit, restrict by role, log access, and set a retention period the system enforces. **Pseudonymise** identifiers where the analysis does not need identity — you can analyse behaviour without knowing names. Keep raw data separate from the working copy so a cleaning error can always be undone.`,
    misconceptions: [
      "Replacing missing values with zero, which drags averages down and invents information.",
      "Deleting outliers before checking whether they are genuine and important.",
      "Treating secondary data as neutral — its definitions were built for someone else's purpose.",
      "Assuming cleaning is optional; unvalidated data produces confident, wrong conclusions.",
    ],
    examTips: [
      "For a data quality question, name the problem, the effect on the analysis and the fix.",
      "Refer to the data dictionary and validation when asked how to prevent errors.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Distinguish structured from unstructured data.",
        back: "Structured data is organised in defined fields with types (rows and columns); unstructured data has no predefined model — free text, images, audio.",
        difficulty: "easy",
      },
      {
        front: "Why should missing values not be replaced with zero?",
        back: "Zero is a real value, so substituting it invents data and distorts averages and totals. Impute with a stated method, or flag and exclude.",
        difficulty: "medium",
      },
      {
        front: "What is a data dictionary?",
        back: "A definition of every field: its name, type, allowed values, whether it is mandatory, and how it is measured.",
        difficulty: "easy",
      },
      {
        front: "Give three validation checks applied at data entry.",
        back: "Any three of: type, range, format, lookup list, mandatory field, duplicate check.",
        difficulty: "easy",
      },
      {
        front: "What is pseudonymisation?",
        back: "Replacing identifiers with artificial ones so the data can be analysed without exposing who the records belong to.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A retailer's sales export has 12,000 rows. You find 400 duplicate order ids, 900 blank delivery dates, country values of UK, U.K., United Kingdom and GB, and one order worth £450,000 when the next highest is £3,200. Describe how you would handle each issue and what you would record.",
        answer:
          "Remove the duplicates on order id, keeping the most recently updated record and recording the 400 removed. For the 900 blank delivery dates, establish whether they are unfulfilled orders — if so, keep them with a null and exclude them from delivery-time averages rather than imputing a date; state the decision. Standardise the country values to one label with a lookup table so counts are correct. Investigate the £450,000 order before deciding: if it is a data entry error, correct it and record the correction; if genuine, keep it and consider reporting with and without it. Record every change, the rule applied, the row count before and after, and the date, so the analysis can be reproduced.",
        markPoints: [
          "Duplicates removed on a defined key, keeping a defined record",
          "Blanks investigated rather than imputed blindly",
          "Country values standardised",
          "Outlier investigated before any decision",
          "Every change documented with counts",
          "Effect on the analysis stated",
        ],
        explanation: "Marks come from investigating before acting and from documenting the decision.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Data Analytics Technician",
    ref: "DDA 2 — Blending data from multiple sources",
    title: "Blending data from multiple sources",
    summary:
      "Combining datasets without corrupting them: keys, joins, unions, ETL, reconciliation and the checks that catch a bad merge.",
    minutes: 50,
    objectives: [
      "Explain primary, foreign and composite keys in a joined dataset",
      "Distinguish an inner, left, right and full join",
      "Describe an ETL process and where it can fail",
      "Reconcile row counts and totals after a merge",
      "Identify duplicate and orphan records created by blending",
    ],
    keyTerms: [
      "Join",
      "Inner join",
      "Left join",
      "Union",
      "ETL",
      "Extract",
      "Transform",
      "Load",
      "Cardinality",
      "Orphan record",
      "Reconciliation",
      "Surrogate key",
    ],
    notes: `## Why blend

Rarely does one dataset answer the question. Sales sit in one system, customers in another, marketing spend in a spreadsheet, and the answer needs all three joined on a common key.

## Keys

A **primary key** uniquely identifies a row. A **foreign key** references another table's primary key. A **composite key** uses two or more columns together, such as order_id plus line_number. A **surrogate key** is a meaningless generated id, stable even when the business data changes — useful because a customer's email address is not a reliable identifier over time.

## Joins

- **Inner join** — only rows matching in both tables. Safest, and the default choice: it cannot invent a match.
- **Left join** — every row from the left table plus matches from the right. Use it when the left table is your population (all customers, whether or not they bought).
- **Right join** — the mirror image.
- **Full outer join** — everything from both sides, with nulls where there is no match. Useful for reconciliation: it shows what is missing on each side.

**Union** stacks rows with the same structure; a join adds columns side by side. Confusing them is a common and destructive error.

Worked example — customers and orders:
Inner join on customer_id returns only customers who ordered. If you then report average order value across "all customers", you have silently excluded everyone who never bought, which overstates engagement. A left join keeps them with a null order value, and the count tells the truth.

## Cardinality

Check the relationship before joining. Joining a table with duplicate keys multiplies rows: 1,000 orders joined to a table with three duplicate rows per customer id becomes 3,000 rows, and every total is now three times too large. Aggregate to one row per key first, or use DISTINCT, and verify.

## ETL

**Extract** from the source, **transform** (clean, standardise, join, aggregate), **load** into the target.

Failures happen at each stage: a changed source schema, a time zone difference, a renamed category, a partial load. Practical controls: row-count checks, control totals (compare the sum of an amount column before and after), null checks on required fields, and a load log with a timestamp and row counts.

## Reconciling after a merge

Always compare:
- rows in versus rows out, and explain the difference;
- totals of a key measure before and after;
- distinct counts of the identifier;
- unmatched rows on each side.

An unmatched record is information, not noise: a customer with no region code may reveal a process gap upstream.

## Documentation

Record the source, extraction date, filters applied, join keys, and the transformation steps. Someone must be able to reproduce the blended dataset next quarter with the same rules.`,
    misconceptions: [
      "Using an inner join when the left table is the population, then reporting as though nothing was lost.",
      "Joining on a key that is not unique, multiplying rows and inflating every total.",
      "Confusing union (stacking rows) with join (adding columns).",
      "Loading a blend without reconciling row counts or control totals.",
    ],
    examTips: [
      "Name the join type and say what it excludes — that is the mark.",
      "For a reconciliation question, give the specific check and what a discrepancy would mean.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "What does an inner join return?",
        back: "Only rows with a match in both tables — it cannot produce a row with no match on either side.",
        difficulty: "easy",
      },
      {
        front: "When would you use a left join?",
        back: "When the left table is your full population and you want to keep every row, including those with no match on the right.",
        difficulty: "medium",
      },
      {
        front: "Distinguish a join from a union.",
        back: "A join combines columns from two tables side by side on a matching key; a union stacks rows with the same structure.",
        difficulty: "easy",
      },
      {
        front: "How can a join inflate a total?",
        back: "If the joined table has duplicate keys, each source row is repeated, so sums are multiplied.",
        difficulty: "medium",
      },
      {
        front: "Give two controls that catch a failed ETL load.",
        back: "Row-count comparison before and after, and a control total on a numeric column; also null checks on required fields and a load log.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "hard",
        marks: 5,
        prompt:
          "A sales table has 4,000 orders totalling £320,000. After joining to a product table it has 11,600 rows totalling £928,000. Explain what has happened, how to prove it, and how to correct it.",
        answer:
          "Both the row count and the total have multiplied by 2.9, which means the product table has multiple rows per product key — probably several price history records per product — so every order line is repeated for each match. Prove it by counting rows per key in the product table and comparing distinct order ids before and after the join. Correct it by aggregating the product table to one row per key (for example the current price, or the price effective on the order date) before joining, then re-running the reconciliation: rows should equal the original 4,000 and the total should return to £320,000.",
        markPoints: [
          "Recognises duplicate keys causing row multiplication",
          "Ratio consistent across rows and totals",
          "Proves it by counting rows per key",
          "Aggregates the dimension table to one row per key",
          "Reconciles after the fix",
        ],
        explanation: "The tell-tale sign is that both measures inflated by the same factor.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Data Analytics Technician",
    ref: "DDA 3 — Analysing structured and unstructured data",
    title: "Analysing data to support business outcomes",
    summary:
      "Descriptive statistics, comparison, correlation and simple regression, plus how to analyse text — and the limits of each.",
    minutes: 55,
    objectives: [
      "Calculate and interpret mean, median, mode, range and standard deviation",
      "Choose an appropriate measure of average for a distribution",
      "Distinguish correlation from causation",
      "Interpret a simple linear regression and its limits",
      "Describe approaches to analysing unstructured text",
    ],
    keyTerms: [
      "Mean",
      "Median",
      "Mode",
      "Range",
      "Standard deviation",
      "Distribution",
      "Outlier",
      "Correlation",
      "Regression",
      "Sentiment analysis",
      "Segmentation",
      "Confidence",
    ],
    notes: `## Measures of average

- **Mean** — the total divided by the count. Uses every value, so it is sensitive to outliers.
- **Median** — the middle value when ordered. Resistant to outliers, so it is the right choice for income, house prices and call durations.
- **Mode** — the most frequent value. The only sensible average for categories (most common complaint type).

Worked example — call durations in minutes: 2, 3, 3, 4, 18.
Mean = 30 ÷ 5 = 6 minutes. Median = 3 minutes. Mode = 3 minutes. The mean is pulled up by one long call; the median describes the typical experience.

## Spread

**Range** = maximum − minimum, easy but distorted by a single extreme. **Standard deviation** measures how far values typically sit from the mean: a small value means consistency, a large one means variability. Two suppliers with the same mean delivery time are not equivalent if one is always three days and the other varies between one and nine.

## Comparing groups

Compare like with like: same period, same definitions, same currency and units. A year-on-year comparison of a 53-week retail year against a 52-week year flatters the longer one — normalise to a weekly rate or state the distortion.

## Correlation and causation

**Correlation** measures whether two variables move together, from −1 (perfect inverse) through 0 (none) to +1 (perfect positive). It says nothing about cause. Ice cream sales and drowning correlate because both rise in hot weather.

Before claiming cause, ask: is there a plausible mechanism, which came first, and could a third factor explain both? The practical response to a correlation is a controlled test, not a conclusion.

## Regression

Simple linear regression fits a line: y = a + bx, where b is the change in y for a one-unit change in x. It allows a prediction with a stated range.

Worked example: monthly marketing spend and sales give y = 20,000 + 3.5x. A £10,000 spend predicts sales of £55,000. The intercept is not usually meaningful on its own, and extrapolating far beyond the observed range is unsafe — the relationship may not hold.

Report R², the proportion of variation explained: R² = 0.81 means 81% is explained by the model, and 19% is something else. A high R² on a small sample can be luck; state the sample size.

## Segmentation

Grouping customers by behaviour (recency, frequency, monetary value) turns one average into actionable groups. The value is not the segmentation itself but the different action each segment justifies.

## Unstructured data

Text needs preparation: tokenise, remove stop words, stem or lemmatise, then classify. **Sentiment analysis** assigns positive, negative or neutral tone — useful for triage, unreliable on sarcasm and negation ("not bad at all"). Keyword and topic analysis reveal themes at scale; a sample read by a human keeps you honest about what the model is missing.

## Reporting the uncertainty

Give the sample size, the period and the margin of error. A 3% difference from a sample of 40 is noise; from a sample of 40,000 it may be real. Stating uncertainty is what separates analysis from assertion.`,
    misconceptions: [
      "Using the mean for skewed data such as income or call duration.",
      "Presenting a correlation as proof of cause.",
      "Extrapolating a regression well beyond the data it was built on.",
      "Treating sentiment analysis output as fact without sampling the underlying text.",
    ],
    examTips: [
      "State which average you used and why — the justification earns the mark.",
      "For correlation questions, name a plausible third factor.",
      "Always quote the sample size when interpreting a percentage.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "When is the median a better average than the mean?",
        back: "When the data is skewed or has outliers, such as income, house prices or call durations.",
        difficulty: "easy",
      },
      {
        front: "What does a correlation coefficient of −0.8 tell you?",
        back: "A strong inverse relationship: as one variable rises the other tends to fall. It says nothing about causation.",
        difficulty: "medium",
      },
      {
        front: "What does R² represent in a regression?",
        back: "The proportion of variation in the dependent variable explained by the model.",
        difficulty: "medium",
      },
      {
        front: "Give two limits of sentiment analysis.",
        back: "It handles sarcasm and negation poorly, and it depends on the training data matching the language actually used.",
        difficulty: "medium",
      },
      {
        front: "Why does standard deviation matter when comparing two suppliers with the same mean?",
        back: "It shows consistency: the same average with a large standard deviation means unpredictable delivery.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 6,
        prompt:
          "Support ticket resolution times in hours are: 1, 2, 2, 3, 4, 26. Calculate the mean and median, comment on the difference, and recommend which to report to the operations manager with a reason.",
        answer:
          "Mean = (1 + 2 + 2 + 3 + 4 + 26) ÷ 6 = 38 ÷ 6 = 6.33 hours. Median = (2 + 3) ÷ 2 = 2.5 hours. The mean is pulled up by one 26-hour ticket, so it overstates the typical experience. Report the median of 2.5 hours as the typical case, alongside the mean and the number of tickets over a threshold (for example over 8 hours) so the manager sees both the typical performance and the tail that is causing complaints.",
        markPoints: [
          "Mean 6.33 hours",
          "Median 2.5 hours",
          "Explains the outlier's effect on the mean",
          "Recommends the median for typical experience",
          "Recommends reporting the tail or threshold count",
          "Justification given",
        ],
        explanation: "Reporting both the typical case and the tail is what a good analyst does.",
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "Analysis shows that customers who use the mobile app spend 30% more than those who do not. Explain why the business should not conclude that the app causes higher spending, and what it could do instead.",
        answer:
          "The relationship may be the reverse — customers who already spend more are more likely to download the app — or both may be driven by a third factor such as loyalty or income. The comparison is also observational, so self-selection confounds it. Instead, the business could run a controlled test: prompt a random half of new customers to install the app and compare subsequent spend between the two groups, which removes self-selection and allows a causal claim.",
        markPoints: [
          "Reverse causation possible",
          "Third factor (confounder) possible",
          "Self-selection in observational data",
          "Recommends a randomised controlled test",
        ],
        explanation: "Naming the confounder and proposing a controlled test is the full-mark structure.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Data Analytics Technician",
    ref: "DDA 4 — Interpreting and communicating results",
    title: "Interpreting data and communicating the result",
    summary:
      "Turning analysis into a decision: choosing the right visual, writing for the audience, and avoiding the charts that mislead.",
    minutes: 45,
    objectives: [
      "Select an appropriate chart for the data and the message",
      "Explain how visualisations can mislead and how to avoid it",
      "Structure a finding as evidence, interpretation, recommendation",
      "Adapt the level of detail to the audience",
      "State limitations and uncertainty honestly",
    ],
    keyTerms: [
      "Visualisation",
      "Bar chart",
      "Line chart",
      "Scatter plot",
      "Histogram",
      "Dashboard",
      "KPI",
      "Data storytelling",
      "Misleading axis",
      "Limitation",
    ],
    notes: `## Choosing the visual

- **Bar chart** — compare categories. Start the axis at zero.
- **Line chart** — change over time. Use it for trends, not for unrelated categories.
- **Scatter plot** — relationship between two numeric variables.
- **Histogram** — distribution of one variable.
- **Pie chart** — parts of a whole, only with a handful of slices and only when the parts sum to something meaningful.
- **Table** — when precise values matter more than shape.

The question decides the chart, not the software's defaults.

## How charts mislead

- A **truncated y-axis** on a bar chart exaggerates a small change.
- **3D effects** distort area so slices look larger than they are.
- **Dual axes** imply a relationship between two series measured on different scales.
- **Cherry-picked start dates** make a trend look better or worse.
- **Area used for a single number** (a big icon for a bigger number) misreads magnitude.
- **Colour without meaning**, or colour as the only encoding, which excludes colour-blind readers.
- **Missing denominators** — "twice as many complaints" from 2 to 4.

Good practice: label the axes and units, start bars at zero, show the period, annotate the one point you want noticed, and keep the design quiet so the data is loud.

## Structure of a finding

1. **Answer first** — the decision or conclusion in one sentence.
2. **Evidence** — the numbers, with the period and sample.
3. **Interpretation** — why it looks like that, and what else could explain it.
4. **Recommendation** — what to do, who owns it, by when.
5. **Limitations** — what the data cannot tell you.

"Churn rose from 4.1% to 5.6% in Q3, concentrated in customers in their first 90 days; onboarding completion fell over the same period; I recommend testing a shortened onboarding flow with 10% of new customers before the quarter end. This dataset covers only online sign-ups."

That paragraph is worth more than a forty-slide deck.

## Writing for the audience

An executive needs the decision and the confidence level. An operational manager needs the segment and the action. An analyst needs the method and the definitions. Same finding, different artefact — a one-page summary with an appendix is usually the right compromise.

Avoid jargon that excludes: say "the share of customers who left" rather than "churn rate" if the audience is non-specialist. Define every measure once.

## Dashboards

A dashboard is for monitoring, not for storytelling. Fewer, owned, comparable KPIs beat a wall of charts. Every metric should have an owner, a target and a defined refresh. If nobody would act differently when a number moves, remove it.

## Honesty

Report what the data shows, including the part that contradicts the preferred narrative. State the sample size and any excluded records. An analysis that is trusted after being wrong once is worth less than one that is believed because it is careful.`,
    misconceptions: [
      "Using a line chart for categories that have no order.",
      "Presenting a percentage change without the underlying counts.",
      "Believing a colourful dashboard is a communication strategy.",
      "Omitting limitations, which makes the whole analysis less credible when a flaw is found.",
    ],
    examTips: [
      "For a chart choice, name the chart, the reason and one thing to avoid.",
      "Structure an interpretation answer: finding, evidence, cause, recommendation.",
      "Mention the sample and the period in any interpretation.",
    ],
    assessmentObjectives: ["AO2", "AO4"],
    cards: [
      {
        front: "Which chart shows change over time?",
        back: "A line chart.",
        difficulty: "easy",
      },
      {
        front: "Why should a bar chart axis start at zero?",
        back: "Otherwise the visual difference between bars is exaggerated and misrepresents the magnitude of the change.",
        difficulty: "medium",
      },
      {
        front: "Give the four parts of a well-structured finding.",
        back: "Answer, evidence, interpretation, recommendation — with limitations stated.",
        difficulty: "easy",
      },
      {
        front: "Why is a pie chart a poor choice for twelve categories?",
        back: "Small slices become indistinguishable and comparison by angle is inaccurate; a sorted bar chart compares better.",
        difficulty: "medium",
      },
      {
        front: "What should every dashboard metric have?",
        back: "An owner, a target, a defined refresh and a decision that changes when it moves.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "hard",
        marks: 6,
        prompt:
          "A manager presents a bar chart showing customer complaints rising from 98 to 104 with the y-axis starting at 95, and says complaints have 'soared'. Explain what is misleading, what the true change is, and how to present it better.",
        answer:
          "The axis starting at 95 cuts off most of the scale, so a 6% rise looks like a doubling. The true change is 6 complaints, or about 6.1%, over the period. Present it with the axis at zero, label the period and total order volume so the rate can be judged (complaints per 1,000 orders), and annotate the actual figures. If the rise matters, show it against the trend and the seasonal pattern rather than as a single pair of bars.",
        markPoints: [
          "Truncated axis exaggerates the difference",
          "States the true change: 6 complaints, about 6%",
          "Recommends axis at zero",
          "Recommends a rate rather than a count",
          "Adds period and volume context",
          "Suggests trend or seasonality comparison",
        ],
        explanation: "Always convert the visual claim back into numbers before judging it.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Data Analytics Technician",
    ref: "DDA 5 — Legal, ethical and professional principles",
    title: "Legal, ethical and professional principles in data work",
    summary:
      "Handling personal data lawfully, recognising bias, protecting anonymity and acting with the integrity a data role demands.",
    minutes: 45,
    objectives: [
      "Apply UK GDPR principles to an analysis project",
      "Explain anonymisation, pseudonymisation and re-identification risk",
      "Identify sources of bias in data and in analysis",
      "Explain the ethical limits of profiling and automated decisions",
      "Describe professional conduct expected of a data analyst",
    ],
    keyTerms: [
      "UK GDPR",
      "Lawful basis",
      "Purpose limitation",
      "Data minimisation",
      "Special category data",
      "Anonymisation",
      "Re-identification",
      "Informed consent",
      "Bias",
      "Automated decision-making",
      "DPIA",
    ],
    notes: `## The legal frame

The **UK GDPR** and **Data Protection Act 2018** require personal data to be processed lawfully, fairly and transparently, for a specified purpose, limited to what is necessary, accurate, kept no longer than needed, and kept secure.

Two principles do most of the work in analytics:
- **Purpose limitation** — data collected to deliver a service cannot simply be reused for unrelated analysis. Using delivery addresses to infer household composition is a new purpose.
- **Data minimisation** — analyse the narrowest dataset that answers the question. You rarely need names, full postcodes or dates of birth; a cohort and a region will do.

**Special category data** (health, ethnicity, religion, sexual orientation, biometrics, and more) needs an additional condition and much stronger justification. A **DPIA** (data protection impact assessment) is required for high-risk processing, including large-scale profiling.

Individuals have rights — access, rectification, erasure, objection — and an analysis must be able to honour them. That is one reason to keep identifiable and analytical data separate.

## Anonymisation is harder than it looks

Removing names is not anonymisation. Combinations re-identify: a full postcode plus a date of birth plus a job title can point to one person. **Pseudonymisation** (replacing identifiers with codes) reduces risk but the data is still personal because the key exists.

Practical tests: how many records share the same combination of quasi-identifiers (k-anonymity), and does the published table allow someone to subtract known values to reveal an individual. Aggregate before publishing, suppress small counts, and generalise (age bands rather than exact ages).

## Bias

- **Selection bias** — the sample is not the population (an online survey excludes the offline).
- **Survivorship bias** — analysing only the customers who stayed.
- **Measurement bias** — the thing measured is a proxy that does not mean what you claim.
- **Historical bias** — the data records past decisions that were themselves unfair.
- **Reporting bias** — publishing the result that supports the preferred story.

Naming the bias is half the remedy; the other half is checking the outcome by group and stating who is missing from the data.

## Ethical limits

Profiling people to make decisions about them — credit, insurance, employment, policing — carries obligations beyond legality: is it fair, is it explainable, can it be challenged, and does it treat people as means or as ends? Automated decisions with significant effects require human review and a route to contest.

## Professional conduct

Accuracy over convenience: do not adjust a definition to reach a preferred number, do not drop the quarter that looks bad, do not present a correlation as a cause. Protect confidentiality, keep credentials out of notebooks, and state your method so someone else can reproduce it. If asked to produce a misleading analysis, record the request, explain the problem and escalate.`,
    misconceptions: [
      "Thinking removing names makes data anonymous.",
      "Assuming consent given for a service covers any later analysis.",
      "Believing a model is neutral because it contains no explicit demographic field — proxies such as postcode carry the same information.",
      "Treating a small-count table as safe; differencing can reveal individuals.",
    ],
    examTips: [
      "Name the principle, then the practical control, then the consequence of ignoring it.",
      "For an anonymity question, discuss quasi-identifiers and aggregation.",
    ],
    assessmentObjectives: ["AO1", "AO4"],
    cards: [
      {
        front: "What does purpose limitation require?",
        back: "Personal data collected for one purpose may only be used for that purpose unless there is a lawful basis for the new use.",
        difficulty: "easy",
      },
      {
        front: "Why is pseudonymised data still personal data?",
        back: "The records can be linked back to individuals using the key, so they remain identifiable in practice.",
        difficulty: "medium",
      },
      {
        front: "Give three quasi-identifiers that can re-identify someone when combined.",
        back: "Any three of: full postcode, date of birth, job title, employer, rare diagnosis, exact dates of activity.",
        difficulty: "medium",
      },
      {
        front: "What is survivorship bias?",
        back: "Analysing only the cases that survived a process, which hides why the others failed.",
        difficulty: "easy",
      },
      {
        front: "When is a DPIA required?",
        back: "For high-risk processing, such as large-scale profiling, systematic monitoring or special category data.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 6,
        prompt:
          "A council wants to publish a dataset of social care referrals by neighbourhood to 'increase transparency'. Each row includes ward, date of birth and referral reason. Explain the risks and how the publication should change.",
        answer:
          "The combination of ward, date of birth and referral reason is likely to identify individuals, particularly in small wards where only one person of that age was referred for that reason — the data is personal even without names, and referral reason is health data, a special category. Publishing it would be unlawful processing likely to cause distress. The publication should aggregate: report counts by ward and broad age band, suppress cells below a minimum threshold, avoid exact dates, and never include referral reason at ward level. A DPIA should be completed, the purpose and necessity tested, and the aggregated output checked for differencing before release.",
        markPoints: [
          "Combination of fields allows re-identification",
          "Referral reason is special category health data",
          "Small counts make identification more likely",
          "Aggregate to ward and age band",
          "Suppress small cells and exact dates",
          "Complete a DPIA and check for differencing",
        ],
        explanation: "The strongest answers fix the publication, not only the principle.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Data Analytics Technician",
    ref: "DDA 6 — Reliable sources of knowledge",
    title: "Discovering, evaluating and applying reliable sources",
    summary:
      "Finding evidence that stands up: authoritative sources, published methodology, replication and the discipline of recording what you used.",
    minutes: 35,
    objectives: [
      "Identify authoritative sources for data and method",
      "Evaluate a published statistic for methodology and fitness",
      "Check a finding by replicating it independently",
      "Record sources so the analysis is reproducible",
      "Recognise misleading statistical claims",
    ],
    keyTerms: [
      "Primary source",
      "Methodology",
      "Sampling frame",
      "Replication",
      "Triangulation",
      "Provenance",
      "Metadata",
      "Open data",
      "Statistical significance",
    ],
    notes: `## Where to look

- **National statistics** (the Office for National Statistics, government departments) — documented method, published revisions.
- **Regulators and public bodies** — sector data with legal definitions.
- **Peer-reviewed research** — method visible, limitations stated.
- **Company and internal systems** — the operational truth, but check the definition of every field.
- **Commercial reports** — often useful for orientation and rarely neutral; read the method section, or the absence of one.

## Evaluating a published statistic

Ask: who produced it, for what purpose, from what sample, over what period, with what definition, and has it been revised? A figure with no method is a claim, not evidence.

Two particular traps:
- **Definition drift** — "unemployment" measured by claimant count and by the Labour Force Survey are different measures and will not agree.
- **Base and denominator** — a 50% rise from 2 to 3 is trivial; the percentage alone hides it.

## Triangulation and replication

Check a finding against an independent source. If your analysis says sales fell 8% and the finance ledger says 3%, one of them is wrong — find out which before publishing. Replicating someone else's result with your own data is the strongest test of a method, and failing to replicate is a finding worth reporting.

## Statistical significance

A difference can be real in the sample and absent in the population. Significance testing estimates how likely a result this extreme would be if there were no real effect. It does not measure importance: with a large enough sample, a trivial difference becomes significant. Report the effect size and the confidence interval, not only the p-value.

## Recording sources

For each source record: title, publisher, date, URL or system, the exact definition used, the extraction date and any filters. Keep a **provenance** note with the dataset — metadata is what lets someone else trust and reproduce your work.

## Recognising weak claims

Warning signs: a percentage with no base, a correlation presented as cause, a survey with an unstated sample, a chart with no axis labels, "up to" claims, and a single dramatic case presented as a trend. Naming the weakness is a professional skill, and it is what an assessor is looking for.`,
    misconceptions: [
      "Treating a search result as a source without checking who published it.",
      "Assuming two statistics with the same name measure the same thing.",
      "Believing statistical significance proves importance.",
      "Publishing a figure without its definition and extraction date.",
    ],
    examTips: [
      "Justify a source by authority, method and currency.",
      "When evaluating a claim, name the specific weakness rather than saying it is unreliable.",
    ],
    assessmentObjectives: ["AO2", "AO4"],
    cards: [
      {
        front: "Give four questions to ask of a published statistic.",
        back: "Who produced it, from what sample, over what period, using what definition (also: has it been revised).",
        difficulty: "medium",
      },
      {
        front: "What is triangulation?",
        back: "Checking a finding against an independent source to confirm it.",
        difficulty: "easy",
      },
      {
        front: "Does statistical significance mean the effect is important?",
        back: "No — it estimates how likely the result would be by chance; with a large sample a trivial effect can be significant.",
        difficulty: "medium",
      },
      {
        front: "What should a provenance record contain?",
        back: "Source, publisher, date, extraction date, definitions used and any filters applied.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A report claims that 'customer satisfaction has risen 200%' after a change, based on a survey of 25 respondents. Explain two weaknesses and what you would ask for before using the claim.",
        answer:
          "First, the sample is very small, so the result is unstable — a handful of changed answers moves the percentage dramatically and the margin of error is large. Second, a 200% rise is presented without the base figures, so it could be from 1 satisfied customer to 3, which is meaningless. Before using it I would ask for the underlying counts, the question wording and how respondents were selected, the response rate, and whether the survey ran before and after with the same method.",
        markPoints: [
          "Sample size too small for a stable result",
          "Percentage quoted without base figures",
          "Asks for question wording and sampling method",
          "Asks for comparison on a consistent method",
        ],
        explanation: "Two weaknesses, then the specific evidence you would request.",
        ao: "AO4",
      },
    ],
  },
];

export const digitalDataAnalytics = {
  slug: "digital-data-analytics",
  subjectName: "Digital Data Analytics",
  title: "T Level Technical Qualification in Digital Data Analytics",
  awardingBody: "Pearson Edexcel",
  code: "610/5800/2",
  routeArea: "Digital",
  version: "Version 1.1 (August 2026) — Generation 2, first teaching September 2025",
  specUrl: "https://qualifications.pearson.com/en/qualifications/t-levels/digital-data-analytics.html",
  examSeries: "Summer 2027",
  sortOrder: 33,
  summary:
    "The Generation 2 Digital core plus the Data Analytics Technician specialism: sourcing and cleaning data, blending sources, analysing structured and unstructured data, communicating results, and applying legal and ethical principles.",
  contentNote:
    "Written for revision by the Ascend team against the Pearson Generation 2 specification (v1.1, August 2026) and the qualification description. It is not specification wording and not official assessment material. This qualification replaces 603/6902/4; content here follows the September 2025 specification only.",
  specialisms: ["Data Analytics Technician"],
  components: [
    {
      name: "Core component — examined content",
      kind: "core_exam",
      weight: "50% of the qualification",
      description:
        "The shared Digital core, assessed by Core Paper 1, Core Paper 2 and the employer-set project.",
    },
    {
      name: "Employer-set project",
      kind: "esp",
      description:
        "Employer-set project assessing the core skills synoptically, externally set and marked by Pearson.",
    },
    {
      name: "Data Analytics Technician",
      kind: "occupational_specialism",
      weight: "50% of the qualification",
      description:
        "The single occupational specialism: sourcing, blending and analysing data, communicating results, and applying legal, ethical and professional principles.",
    },
  ],
  assessments: [
    {
      paper: "Core Paper 1 — knowledge and understanding",
      assessment_type: "core_exam",
      note: "30% of the core component. Externally set and marked by Pearson. Duration and dates are set by Pearson.",
    },
    {
      paper: "Core Paper 2 — problem solving",
      assessment_type: "core_exam",
      note: "30% of the core component. Externally set and marked by Pearson. Duration and dates are set by Pearson.",
    },
    {
      paper: "Employer-set project",
      assessment_type: "esp",
      note: "40% of the core component. Externally set and marked by Pearson.",
    },
    {
      paper: "Data Analytics Technician — occupational specialism assignment",
      assessment_type: "other",
      note: "50% of the qualification. Pearson-set and externally marked. Duration and dates are set by Pearson.",
    },
  ],
  resources: [
    {
      title: "Pearson T Level Digital Data Analytics — specification (v1.1, August 2026)",
      kind: "specification",
      url: "https://qualifications.pearson.com/content/dam/pdf/TLevels/digital-data-analytics/2025/specification-and-sample-assessment-materials/digital-dda-specification.pdf",
      note: "Generation 2 specification, first teaching September 2025. Core content, Data Analytics Technician content areas and diagrams appendix.",
    },
    {
      title: "Pearson qualification page — Digital Data Analytics (610/5800/2)",
      kind: "guidance",
      url: "https://qualifications.pearson.com/en/qualifications/t-levels/digital-data-analytics.html",
      note: "Current specification, sample assessment materials and teaching resources.",
    },
  ],
  topics: [...digitalCore, ...specialismTopics],
};