// AQA A Level Chemistry 7405 — 3.1.5 Kinetics, 3.1.6 Chemical equilibria and Kc, 3.1.7 Redox.
// Written for this platform from the AQA 7405 specification. All questions are
// original practice material, not AQA past-paper questions.

export const physicalC = [
  {
    ref: "3.1.5",
    title: "Kinetics and collision theory",
    minutes: 35,
    summary:
      "Collision theory, activation energy, Maxwell-Boltzmann distributions, and how concentration, pressure, temperature, surface area and catalysts change the rate of reaction.",
    objectives: [
      "Use collision theory to explain the effect of concentration, pressure, surface area and temperature on rate",
      "Draw and interpret Maxwell-Boltzmann distribution curves",
      "Explain how a catalyst increases the rate of reaction",
      "Describe how the rate of reaction can be measured experimentally",
    ],
    keyTerms: [
      "Activation energy — the minimum energy colliding particles need in order to react",
      "Collision theory — particles must collide with sufficient energy and in the correct orientation to react",
      "Maxwell-Boltzmann distribution — the spread of molecular energies in a gas at a given temperature",
      "Catalyst — a substance that increases the rate of reaction by providing an alternative route with a lower activation energy, and is not used up",
    ],
    misconceptions: [
      "Increasing temperature increases the rate mainly because a much larger proportion of molecules have energy greater than the activation energy — not simply because collisions are more frequent.",
      "A catalyst does not increase the yield or the value of the equilibrium constant; it only shortens the time taken to reach equilibrium.",
      "The area under a Maxwell-Boltzmann curve stays the same when temperature changes; the peak moves right and becomes lower.",
    ],
    examTips: [
      "For Maxwell-Boltzmann questions, describe what happens to the peak, the curve to the right of Ea, and the total area.",
      "When asked why rate increases, always link back to the number of successful collisions per second.",
      "State the measurement you would take for a rate experiment (e.g. volume of gas collected against time) and how the gradient gives the rate.",
    ],
    notes: `## Collision theory
For a reaction to occur, particles must:

1. **collide**, and
2. collide with **at least the activation energy**, and
3. collide in the correct orientation.

The rate of reaction is the number of successful collisions per unit time.

## What changes the rate
- **Concentration or pressure.** More particles per unit volume means more frequent collisions, so the rate increases.
- **Surface area.** A powder exposes more surface than a single lump, so more collisions are possible.
- **Temperature.** Particles move faster, so collisions are more frequent, and — much more importantly — a far greater proportion of molecules have energy above the activation energy.
- **Catalyst.** Provides an alternative pathway with a lower activation energy, so more collisions are successful.

## Maxwell-Boltzmann distribution
The curve shows the range of molecular energies at a given temperature. There are no molecules with zero energy, and the curve never touches the x-axis.

When temperature increases:
- the peak moves to the **right** and becomes **lower**,
- the curve broadens,
- the **area under the curve is unchanged** (same number of molecules),
- the area beyond the activation energy **increases greatly**.

When a catalyst is added, the activation energy line moves left, so a much larger fraction of the distribution lies beyond it.

## Measuring rate
Suitable measurements include:

- volume of gas evolved against time (gas syringe),
- loss in mass as gas escapes (on a balance),
- time taken for a colour change or a precipitate to obscure a cross,
- change in pH or conductivity.

Plot the quantity against time; the **gradient** of the tangent at a given time is the rate at that moment.

## Required practical: rates of reaction
For the reaction between sodium thiosulfate and hydrochloric acid, the time taken for a cross to disappear is measured at different concentrations. Plotting 1/time against concentration shows the rate is directly proportional to concentration.`,
    cards: [
      {
        front: "What two conditions must a collision satisfy for a reaction to occur?",
        back: "The particles must collide with at least the activation energy, in the correct orientation.",
        difficulty: "easy",
      },
      {
        front: "What happens to the Maxwell-Boltzmann curve when temperature increases?",
        back: "The peak moves right and gets lower, the curve broadens, and the area beyond the activation energy increases, while the total area stays the same.",
        difficulty: "medium",
      },
      {
        front: "How does a catalyst increase the rate of reaction?",
        back: "It provides an alternative reaction pathway with a lower activation energy, so more collisions are successful.",
        difficulty: "easy",
      },
      {
        front: "Why does increasing pressure increase the rate of a gaseous reaction?",
        back: "The particles are closer together, so they collide more frequently per unit time.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Explain, in terms of collision theory, why increasing the temperature by 10 degrees C has a much greater effect on the rate of reaction than a small increase in concentration.",
        answer:
          "Increasing the temperature gives the particles more kinetic energy, so they move faster and collide more frequently. More importantly, a much larger proportion of molecules now have energy greater than the activation energy, so a far greater fraction of collisions are successful. Increasing concentration only increases the frequency of collisions, without changing the proportion of successful ones.",
        explanation:
          "The key discriminator is the proportion of molecules exceeding the activation energy, which rises steeply with temperature.",
        markPoints: [
          "Particles have more kinetic energy and collide more often",
          "A much greater proportion exceed the activation energy",
          "So a greater fraction of collisions are successful",
          "Concentration only increases collision frequency",
        ],
        marks: 4,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.1.6",
    title: "Chemical equilibria, Le Chatelier's principle and Kc",
    minutes: 45,
    summary:
      "Dynamic equilibrium, Le Chatelier's principle applied to concentration, pressure and temperature, the equilibrium constant Kc and its units, and the industrial conditions for the Haber and Contact processes.",
    objectives: [
      "Describe a dynamic equilibrium in a closed system",
      "Use Le Chatelier's principle to predict the effect of changes in concentration, pressure and temperature",
      "Write Kc expressions and calculate Kc from equilibrium amounts",
      "Explain why a catalyst does not change the position of equilibrium",
      "Discuss the compromise conditions used in the Haber and Contact processes",
    ],
    keyTerms: [
      "Dynamic equilibrium — the state in a closed system where the forward and reverse reactions occur at equal rates and concentrations remain constant",
      "Le Chatelier's principle — when a system at equilibrium is disturbed, the position of equilibrium shifts to oppose the change",
      "Equilibrium constant Kc — the ratio of product concentrations to reactant concentrations, each raised to the power of its stoichiometric coefficient, at equilibrium",
      "Homogeneous equilibrium — an equilibrium in which all species are in the same phase",
    ],
    misconceptions: [
      "At equilibrium the reactions have not stopped — both continue at equal rates.",
      "A catalyst does not shift the position of equilibrium; it only makes equilibrium be reached sooner.",
      "Kc changes only with temperature. Changing concentration or pressure shifts the position but leaves Kc unchanged.",
    ],
    examTips: [
      "In Kc calculations, use equilibrium concentrations, not initial ones, and check whether amounts or concentrations are given.",
      "State the units of Kc — work them out from the powers in the expression.",
      "When discussing industrial conditions, always name the conflict between yield and rate.",
    ],
    notes: `## Dynamic equilibrium
In a closed system, a reversible reaction reaches equilibrium when the forward and reverse reactions occur at **equal rates**. The concentrations remain constant, but both reactions continue.

## Le Chatelier's principle
When a system at equilibrium is disturbed, the position of equilibrium moves to **oppose** the change.

- **Increase concentration of a reactant** — equilibrium shifts to the products to use it up.
- **Increase pressure** — equilibrium shifts towards the side with **fewer moles of gas**.
- **Increase temperature** — equilibrium shifts in the **endothermic** direction, which lowers the temperature.
- **Catalyst** — no shift, but equilibrium is reached faster.

## The equilibrium constant Kc
For aA + bB ⇌ cC + dD:

**Kc = [C]^c [D]^d / [A]^a [B]^b**

Concentrations must be in mol dm-3 at equilibrium.

### Worked example
H2 + I2 ⇌ 2HI. At equilibrium in a 1.00 dm3 vessel: [H2] = 0.120, [I2] = 0.120, [HI] = 0.760 mol dm-3.

Kc = (0.760)^2 / (0.120 x 0.120) = 0.5776 / 0.0144 = **40.1**

There are two moles of gas on each side, so Kc has **no units** here.

## How Kc responds to change
- **Temperature** changes Kc. For an exothermic forward reaction, raising the temperature lowers Kc.
- **Concentration and pressure** change the position of equilibrium but not Kc.
- A **catalyst** does not change Kc.

## Industrial compromises
**Haber process** (N2 + 3H2 ⇌ 2NH3, exothermic, fewer moles of gas on the right):
- High pressure (around 200 atm) favours the products.
- A moderate temperature (around 450 degrees C) is a compromise: a lower temperature gives a higher yield but too slow a rate.
- An iron catalyst speeds up attainment of equilibrium.

**Contact process** (2SO2 + O2 ⇌ 2SO3, exothermic):
- Around 2 atm and 450 degrees C with a vanadium(V) oxide catalyst — again a compromise between yield and rate.`,
    cards: [
      {
        front: "State Le Chatelier's principle.",
        back: "When a system at equilibrium is subjected to a change, the position of equilibrium shifts to oppose the change.",
        difficulty: "easy",
      },
      {
        front: "Write the Kc expression for N2 + 3H2 ⇌ 2NH3.",
        back: "Kc = [NH3]^2 / ([N2][H2]^3)",
        difficulty: "easy",
      },
      {
        front: "What effect does a catalyst have on the position of equilibrium?",
        back: "None — it increases the rate at which equilibrium is reached but does not change the position or the value of Kc.",
        difficulty: "easy",
      },
      {
        front: "What happens to Kc for an exothermic reaction when temperature is increased?",
        back: "Kc decreases, because the equilibrium shifts in the endothermic (reverse) direction.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "hard",
        prompt:
          "At equilibrium in a 2.00 dm3 vessel, 0.500 mol of H2 and 0.500 mol of I2 have reacted to form HI (H2 + I2 ⇌ 2HI). If 0.800 mol of HI is present at equilibrium, calculate Kc.",
        answer: "Kc = 64 (no units)",
        explanation:
          "Concentrations: [HI] = 0.800/2.00 = 0.400, [H2] = 0.500/2.00 = 0.250, [I2] = 0.250 mol dm-3. Kc = (0.400)^2 / (0.250 x 0.250) = 0.160 / 0.0625 = 64. Equal moles of gas on each side, so Kc has no units.",
        markPoints: [
          "Divide moles by 2.00 dm3 to get concentrations",
          "Kc = [HI]^2 / ([H2][I2])",
          "(0.400)^2 / (0.250 x 0.250) = 64",
          "No units",
        ],
        marks: 4,
        ao: "AO2",
      },
      {
        type: "evaluate",
        difficulty: "hard",
        prompt:
          "The Haber process is operated at about 450 degrees C and 200 atm with an iron catalyst, even though a lower temperature would give a higher equilibrium yield. Evaluate these conditions.",
        answer:
          "The forward reaction is exothermic and produces fewer moles of gas, so low temperature and high pressure both favour ammonia. However, at low temperature the rate of reaction is far too slow to be economic, so 450 degrees C is a compromise that gives an acceptable yield at a usable rate. The high pressure is expensive to maintain but greatly increases the yield and the rate, and the iron catalyst improves the rate without affecting the yield.",
        explanation:
          "Full marks need the yield-rate trade-off, the reason pressure is high, and the role of the catalyst as rate-only.",
        markPoints: [
          "Forward reaction is exothermic, so low temperature favours products",
          "Fewer moles of gas on the right, so high pressure favours products",
          "Low temperature would be too slow, so 450 degrees C is a compromise",
          "High pressure is costly but increases yield and rate",
          "Catalyst increases rate only, not yield",
        ],
        marks: 5,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "3.1.7",
    title: "Oxidation, reduction and redox equations",
    minutes: 35,
    summary:
      "Oxidation states, redox in terms of electron transfer and oxidation number, disproportionation, and constructing balanced half equations and full ionic equations.",
    objectives: [
      "Assign oxidation states using the standard rules",
      "Identify oxidation and reduction in terms of electron loss or gain and changes in oxidation state",
      "Identify oxidising and reducing agents",
      "Write balanced half equations and combine them into a full ionic equation",
      "Recognise disproportionation reactions",
    ],
    keyTerms: [
      "Oxidation — loss of electrons, or an increase in oxidation state",
      "Reduction — gain of electrons, or a decrease in oxidation state",
      "Oxidising agent — a species that accepts electrons and is itself reduced",
      "Reducing agent — a species that donates electrons and is itself oxidised",
      "Disproportionation — the simultaneous oxidation and reduction of the same element in a reaction",
    ],
    misconceptions: [
      "The oxidising agent is the species that is reduced, not the one that is oxidised.",
      "Oxygen is not required for oxidation — electron loss is the defining feature.",
      "In a compound, fluorine is always -1 and oxygen is -2 except in peroxides and when bonded to fluorine.",
    ],
    examTips: [
      "Balance half equations for atoms, then oxygen with water, then hydrogen with H+, then charge with electrons.",
      "Check the number of electrons lost equals the number gained before adding the two half equations.",
      "In alkaline conditions, add OH- to both sides to neutralise H+ after balancing.",
    ],
    notes: `## Oxidation states
Use these rules in order:

1. An element on its own has oxidation state **0**.
2. A monatomic ion has the oxidation state of its charge.
3. Oxygen is **-2** (except in peroxides, where it is -1, and in OF2, where it is +2).
4. Hydrogen is **+1** (except in metal hydrides, where it is -1).
5. Fluorine is always **-1**.
6. The sum of oxidation states in a neutral compound is **0**; in a polyatomic ion it equals the ion's charge.

### Worked examples
- In KMnO4: K is +1, O is 4(-2) = -8, so Mn must be **+7**.
- In Cr2O7^2-: 2x + 7(-2) = -2, so x = **+6**.
- In Na2S2O3: 2(+1) + 2x + 3(-2) = 0, so x = **+2**.

## Redox definitions
- **Oxidation** is loss of electrons (OIL) and an increase in oxidation state.
- **Reduction** is gain of electrons (RIG) and a decrease in oxidation state.

The species that is oxidised is the **reducing agent**; the species that is reduced is the **oxidising agent**.

## Disproportionation
An element is simultaneously oxidised and reduced. For example, chlorine with cold dilute sodium hydroxide:

Cl2 + 2NaOH -> NaCl + NaClO + H2O

Chlorine goes from 0 to -1 (reduced) and 0 to +1 (oxidised).

## Building a balanced redox equation
**Example:** MnO4- + Fe2+ -> Mn2+ + Fe3+ (acidic)

1. Split into half equations:
   - MnO4- + 8H+ + 5e- -> Mn2+ + 4H2O
   - Fe2+ -> Fe3+ + e-
2. Multiply the iron half equation by 5 so the electrons match.
3. Add and cancel electrons:

**MnO4- + 8H+ + 5Fe2+ -> Mn2+ + 4H2O + 5Fe3+**

Check both atoms and charge: left = -1 + 8 + 10 = +17; right = +2 + 15 = +17.`,
    cards: [
      {
        front: "Define oxidation in terms of electrons and oxidation state.",
        back: "Loss of electrons and an increase in oxidation state.",
        difficulty: "easy",
      },
      {
        front: "What is the oxidation state of manganese in KMnO4?",
        back: "+7",
        difficulty: "easy",
      },
      {
        front: "What is a disproportionation reaction?",
        back: "A reaction in which the same element is simultaneously oxidised and reduced.",
        difficulty: "medium",
      },
      {
        front: "Is the oxidising agent oxidised or reduced?",
        back: "Reduced — it accepts electrons from the species being oxidised.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        prompt: "Determine the oxidation state of chromium in the dichromate ion, Cr2O7^2-.",
        answer: "+6",
        explanation:
          "Let the oxidation state of Cr be x. 2x + 7(-2) = -2, so 2x - 14 = -2, giving 2x = 12 and x = +6.",
        markPoints: ["Set up 2x + 7(-2) = -2", "Solve to give x = +6"],
        marks: 2,
        ao: "AO2",
      },
      {
        type: "short_answer",
        difficulty: "hard",
        prompt:
          "In acidic solution, manganate(VII) ions oxidise iron(II) ions to iron(III) ions while being reduced to manganese(II) ions. Write the balanced ionic equation.",
        answer: "MnO4- + 8H+ + 5Fe2+ -> Mn2+ + 4H2O + 5Fe3+",
        explanation:
          "MnO4- + 8H+ + 5e- -> Mn2+ + 4H2O and Fe2+ -> Fe3+ + e-. Multiplying the iron half equation by five matches the electrons, then the half equations are added and the electrons cancelled.",
        markPoints: [
          "Correct half equation for manganate(VII)",
          "Correct half equation for iron(II)",
          "Iron half equation multiplied by 5",
          "Full equation with electrons cancelled and charge balanced",
        ],
        marks: 3,
        ao: "AO2",
      },
    ],
  },
];