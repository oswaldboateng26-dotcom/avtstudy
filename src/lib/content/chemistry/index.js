// Assembles the AQA A Level Chemistry 7405 course: components, papers, official
// source links and the topic list in specification order.

import { physicalA } from "./physical-a";
import { physicalB } from "./physical-b";
import { physicalC } from "./physical-c";
import { inorganic } from "./inorganic";
import { organic } from "./organic";

export const components = [
  {
    name: "Physical chemistry",
    code: "Papers 1, 2 and 3",
    kind: "exam",
    weight: "Assessed across all three papers",
    description:
      "Atomic structure, amount of substance, bonding, energetics, kinetics, equilibria, redox, thermodynamics, rate equations, Kp, electrode potentials and acids and bases.",
    sort_order: 1,
  },
  {
    name: "Inorganic chemistry",
    code: "Papers 1 and 3",
    kind: "exam",
    weight: "Assessed in Paper 1 and Paper 3",
    description:
      "Periodicity, Group 2, Group 7, the properties of Period 3 elements and their oxides, transition metals and reactions of ions in aqueous solution.",
    sort_order: 2,
  },
  {
    name: "Organic chemistry",
    code: "Papers 2 and 3",
    kind: "exam",
    weight: "Assessed in Paper 2 and Paper 3",
    description:
      "Nomenclature and isomerism, alkanes, halogenoalkanes, alkenes, alcohols, organic analysis, optical isomerism, carbonyl compounds, aromatic chemistry, amines, polymers, amino acids and DNA, synthesis, NMR and chromatography.",
    sort_order: 3,
  },
  {
    name: "Practical skills",
    code: "Papers 1, 2 and 3",
    kind: "practical",
    weight: "Assessed within all three written papers",
    description:
      "The apparatus and techniques developed through the required practical activities, examined through questions on experimental method, measurement and data analysis.",
    sort_order: 4,
  },
];

export const papers = [
  {
    paper: "Paper 1 — Physical and inorganic chemistry",
    paper_code: "7405/1",
    duration_minutes: 120,
    sort_order: 1,
  },
  {
    paper: "Paper 2 — Physical and organic chemistry",
    paper_code: "7405/2",
    duration_minutes: 120,
    sort_order: 2,
  },
  {
    paper: "Paper 3 — Practical and synoptic",
    paper_code: "7405/3",
    duration_minutes: 120,
    sort_order: 3,
  },
];

export const resources = [
  {
    title: "AQA A Level Chemistry 7405 specification",
    kind: "specification",
    url: "https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405",
    note: "Official specification landing page, including the current version and its dates.",
  },
  {
    title: "AQA 7405 specification at a glance",
    kind: "specification",
    url: "https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/specification-at-a-glance",
    note: "Assessment structure: the content assessed in each paper and the weighting.",
  },
  {
    title: "AQA 7405 subject content",
    kind: "specification",
    url: "https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/subject-content",
    note: "The official subject content, including every section number used on this course.",
  },
  {
    title: "AQA 7405 past papers and mark schemes",
    kind: "past_paper",
    url: "https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/assessment-resources",
    note: "Published by AQA. Official past papers are not reproduced here; all questions on this platform are original practice written in the same style.",
  },
];

const practicals = {
  ref: "App A",
  component: "Practical skills",
  title: "Required practical activities (AS year)",
  minutes: 45,
  summary:
    "The apparatus and techniques behind required practicals 1 to 6, what each one measures, and the main sources of error to discuss in exam answers.",
  objectives: [
    "Describe the method for making a standard solution and carrying out a titration",
    "Measure an enthalpy change and identify the main sources of error",
    "Investigate how the rate of reaction changes with temperature",
    "Carry out test-tube reactions to identify cations and anions",
    "Purify a liquid product by distillation and test organic compounds by test-tube reactions",
  ],
  keyTerms: [
    "Volumetric flask — a flask calibrated to contain an accurately known volume of solution",
    "Concordant titres — repeat titres within a small range, used to calculate a mean",
    "Standard solution — a solution of accurately known concentration",
    "Anhydrous — containing no water of crystallisation",
  ],
  misconceptions: [
    "A conical flask is rinsed with distilled water, not with the solution it will contain, because rinsing with the solution would add extra moles.",
    "The burette is read to the bottom of the meniscus, and the reading is taken at eye level to avoid parallax error.",
    "Heat loss and incomplete reaction explain most differences between school values and data-book values — not 'human error'.",
  ],
  examTips: [
    "Learn the reason for each practical step, not just the sequence — questions often ask why a step is done.",
    "Quote a specific improvement (insulation, excess reagent, repeating and averaging) rather than a vague one.",
    "Give the uncertainty of a measurement as half the smallest scale division when a question asks for it.",
  ],
  notes: `## 1. Making a standard solution and a simple titration
Weigh the solid by difference, dissolve it in a beaker, transfer to a volumetric flask with washings, then make up to the mark with distilled water and invert to mix.

Titrate against a standard solution using a burette, adding indicator, swirling, and repeating until concordant titres are obtained. Use the mean of the concordant titres.

**Errors to discuss:** reading the burette (parallax), the judgement of the end-point, and the uncertainty in the mean titre.

## 2. Measurement of an enthalpy change
Mix reactants in an insulated cup, record the maximum temperature change and calculate q = mc delta T, then divide by the moles reacted. Heat loss to the surroundings and incomplete reaction make the measured value less exothermic than the data-book value.

## 3. How the rate of a reaction changes with temperature
For the reaction of sodium thiosulfate with hydrochloric acid, time how long a cross takes to disappear at different temperatures. Plot 1/time against temperature and explain the steep increase using the Maxwell-Boltzmann distribution: at higher temperature a much greater proportion of molecules exceed the activation energy.

## 4. Identifying cations and anions in aqueous solution
- **Cations:** add sodium hydroxide and observe the precipitate and its behaviour in excess.
- **Anions:** carbonate gives effervescence with acid; sulfate gives a white precipitate with barium chloride; halides give precipitates with silver nitrate.
Always acidify first, so that carbonate ions do not interfere.

## 5. Distillation of a product from a reaction
Distil to separate a volatile product from a reaction mixture. The fraction boiling at the required temperature is collected. Impurities with similar boiling points require fractional distillation.

## 6. Tests for functional groups
- Alkene: bromine water decolourises.
- Alcohol: acidified dichromate(VI) turns from orange to green.
- Aldehyde: Tollens' reagent gives a silver mirror.
- Carboxylic acid: sodium carbonate gives effervescence.
Record the observation as well as the conclusion — the observation is usually worth the mark.`,
  cards: [
    {
      front: "Why is a conical flask rinsed with distilled water before a titration?",
      back: "To remove impurities without adding extra moles of the solution being measured, which would change the result.",
      difficulty: "easy",
    },
    {
      front: "How do you calculate the mean titre?",
      back: "Average the concordant titres, ignoring any rough titre and any result that is clearly not concordant.",
      difficulty: "easy",
    },
    {
      front: "What observation shows an aldehyde is present?",
      back: "A silver mirror forms with Tollens' reagent, or a brick-red precipitate with Fehling's solution.",
      difficulty: "medium",
    },
    {
      front: "Why does the rate of the thiosulfate reaction increase so sharply with temperature?",
      back: "A much greater proportion of molecules have energy above the activation energy, so far more collisions are successful.",
      difficulty: "medium",
    },
  ],
  questions: [
    {
      type: "explain",
      difficulty: "medium",
      prompt:
        "In a titration, a student rinses the burette with distilled water but not with the solution it will contain. Explain the effect on the calculated concentration of the solution in the burette.",
      answer:
        "The water left in the burette dilutes the solution, so the concentration of the solution delivered is lower than expected. More volume is therefore needed to reach the end point, so the calculated concentration of the unknown solution will be too high.",
      explanation:
        "The burette should be rinsed with the solution it will contain so that only that solution is present.",
      markPoints: [
        "Residual water dilutes the solution in the burette",
        "A larger volume is delivered to reach the end point",
        "Calculated concentration of the unknown is too high",
      ],
      marks: 3,
      ao: "AO3",
    },
  ],
};

const componentFor = (ref) => {
  if (ref.startsWith("3.1")) return "Physical chemistry";
  if (ref.startsWith("3.2")) return "Inorganic chemistry";
  if (ref.startsWith("3.3")) return "Organic chemistry";
  return "Practical skills";
};

export const topics = [...physicalA, ...physicalB, ...physicalC, ...inorganic, ...organic, practicals].map(
  (topic) => ({ ...topic, component: topic.component || componentFor(topic.ref) }),
);

export const courseMeta = {
  awardingBody: "AQA",
  code: "7405",
  title: "A Level Chemistry",
  examSeries: "Summer 2027",
  summary:
    "Specification-aligned revision for AQA A Level Chemistry (7405): physical, inorganic and organic chemistry with notes, flashcards and original practice questions.",
  contentNote:
    "AS-level content is published: sections 3.1.1 to 3.1.7, 3.2.1 to 3.2.3 and 3.3.1 to 3.3.6, plus the AS required practicals. The A-level-only sections (3.1.8 to 3.1.12, 3.2.4 to 3.2.6 and 3.3.7 to 3.3.16) are still being written.",
};