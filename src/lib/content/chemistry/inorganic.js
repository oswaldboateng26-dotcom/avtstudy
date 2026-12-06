// AQA A Level Chemistry 7405 — 3.2.1 Periodicity, 3.2.2 Group 2, 3.2.3 Group 7.
// Written for this platform from the AQA 7405 specification. All questions are
// original practice material, not AQA past-paper questions.

export const inorganic = [
  {
    ref: "3.2.1",
    title: "Periodicity",
    minutes: 30,
    summary:
      "The structure of the periodic table and the trends in atomic radius, melting point and first ionisation energy across Period 3, explained by structure and bonding.",
    objectives: [
      "Describe the periodic table in terms of periods, groups and blocks",
      "Explain the trend in atomic radius across a period",
      "Explain the trend in melting point across Period 3 in terms of structure and bonding",
      "Explain the trend in first ionisation energy across a period",
    ],
    keyTerms: [
      "Periodicity — a repeating pattern of properties across different periods",
      "First ionisation energy — the energy needed to remove one electron from each atom in one mole of gaseous atoms",
      "Atomic radius — a measure of the size of an atom, usually taken as half the distance between neighbouring atoms",
    ],
    misconceptions: [
      "Atomic radius decreases across a period because nuclear charge increases while the electrons are added to the same shell — not because the atoms lose electrons.",
      "The melting point trend across Period 3 follows structure and bonding, so it does not rise steadily; it peaks at silicon.",
      "The dip in ionisation energy at aluminium and sulfur has different causes: a new sub-shell for Al, electron pairing for S.",
    ],
    examTips: [
      "For melting point questions, name the structure and the force broken before comparing magnitudes.",
      "Quote the actual elements when describing a trend rather than saying 'it increases then decreases'.",
    ],
    notes: `## Structure of the table
Elements are arranged in order of increasing atomic number. A **period** is a horizontal row, a **group** is a vertical column with the same number of outer-shell electrons, and a **block** is a region defined by the sub-shell being filled (s, p or d).

## Atomic radius across Period 3
Radius **decreases** from sodium to argon. Nuclear charge increases by one proton per element, while the electrons enter the same shell, so shielding stays similar and the outer electrons are pulled closer.

Down a group, radius **increases**, because each element adds a new shell.

## Melting point across Period 3
| Element | Structure | Melting point |
|---|---|---|
| Na, Mg, Al | Metallic | Rises: ions get smaller and charge increases, so metallic bonding strengthens |
| Si | Giant covalent | Highest: many strong covalent bonds must be broken |
| P4, S8, Cl2, Ar | Simple molecular | Low: only weak induced dipole-dipole forces between molecules |

The sharp drop from silicon to phosphorus marks the change from a giant covalent structure to simple molecules. Sulfur (S8) has a higher melting point than phosphorus (P4) because it has more electrons and a larger molecule, so stronger induced dipole-dipole forces.

## First ionisation energy across Period 3
The general trend is an **increase**, because nuclear charge rises while shielding stays similar. There are two dips:

- **Aluminium** — the electron removed is in a 3p sub-shell, which is higher in energy and shielded by the 3s electrons.
- **Sulfur** — the electron removed is one of a pair in a 3p orbital, and the repulsion between the pair makes it easier to remove.

## Reactions across a period
Metallic character decreases across the period: sodium and magnesium react vigorously with water and oxygen, aluminium is protected by an oxide layer, and chlorine is a reactive non-metal while argon is unreactive.`,
    cards: [
      {
        front: "Why does atomic radius decrease across Period 3?",
        back: "Nuclear charge increases while electrons are added to the same shell, so the outer electrons are pulled closer to the nucleus.",
        difficulty: "easy",
      },
      {
        front: "Why does silicon have the highest melting point in Period 3?",
        back: "It has a giant covalent structure, so many strong covalent bonds must be broken to melt it.",
        difficulty: "easy",
      },
      {
        front: "Why is the first ionisation energy of aluminium lower than that of magnesium?",
        back: "The electron removed from aluminium is in a 3p sub-shell, which is higher in energy and shielded by the 3s electrons.",
        difficulty: "medium",
      },
      {
        front: "Why are the melting points of phosphorus, sulfur, chlorine and argon low?",
        back: "They are simple molecular substances, so only weak induced dipole-dipole forces between molecules need to be overcome.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Explain the trend in melting point from sodium to aluminium in Period 3.",
        answer:
          "All three are metals with a lattice of cations surrounded by delocalised electrons. From sodium to aluminium the ionic charge increases from 1+ to 3+ and the ionic radius decreases, so the attraction between the cations and the delocalised electrons becomes stronger. More energy is therefore needed to melt the metal, so the melting point rises.",
        explanation:
          "The trend is driven by charge density: higher charge and smaller size both strengthen the metallic bond.",
        markPoints: [
          "Metallic bonding with delocalised electrons",
          "Ion charge increases from 1+ to 3+",
          "Ionic radius decreases",
          "Stronger electrostatic attraction, so higher melting point",
        ],
        marks: 3,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.2.2",
    title: "Group 2, the alkaline earth metals",
    minutes: 40,
    summary:
      "Trends in atomic radius, ionisation energy and reactivity down Group 2, the reactions of the elements and their compounds, and the solubility and uses of Group 2 hydroxides and sulfates.",
    objectives: [
      "Explain the trends in atomic radius, first ionisation energy and reactivity down Group 2",
      "Write equations for the reactions of Group 2 elements with water, oxygen and chlorine",
      "Describe the reactions of Group 2 oxides, hydroxides and carbonates",
      "Explain the trends in solubility of Group 2 hydroxides and sulfates",
      "Describe uses of Group 2 compounds",
    ],
    keyTerms: [
      "Alkaline earth metals — the Group 2 elements, which form 2+ ions",
      "Limewater — calcium hydroxide solution, used to test for carbon dioxide",
      "Thermal decomposition — the breakdown of a compound on heating",
    ],
    misconceptions: [
      "Reactivity increases down Group 2 because the ionisation energy decreases, even though the atoms get larger.",
      "Barium sulfate is insoluble, which is why it is used as a barium meal rather than a soluble barium salt.",
      "Magnesium reacts very slowly with cold water but vigorously with steam — the products are different.",
    ],
    examTips: [
      "Give state symbols in equations — they are often worth a mark.",
      "Explain solubility trends using the balance between lattice energy and hydration enthalpy, but always state the trend first.",
    ],
    notes: `## Trends down Group 2
- **Atomic radius increases** — an extra shell is added.
- **First ionisation energy decreases** — the outer electron is further from the nucleus and more shielded, which outweighs the greater nuclear charge.
- **Reactivity increases** — the two outer electrons are lost more readily, so the element is a stronger reducing agent.

## Reactions of the elements
**With oxygen** — a white solid oxide forms:

2Mg + O2 -> 2MgO

**With water** — magnesium reacts slowly with cold water, but vigorously with steam (the oxide forms in steam):

Mg + 2H2O(g) -> MgO + H2

Calcium and the metals below it react with cold water to give the hydroxide and hydrogen:

Ca + 2H2O -> Ca(OH)2 + H2

**With chlorine** — white chloride forms:

Mg + Cl2 -> MgCl2

## Compounds
- **Oxides** are basic. They neutralise acids: MgO + 2HCl -> MgCl2 + H2O.
- **Hydroxides** are alkaline and neutralise acids. Calcium hydroxide is used to neutralise acidic soil and industrial waste.
- **Carbonates** decompose on heating to the oxide and carbon dioxide. Thermal stability **increases** down the group, because the larger cation distorts the carbonate ion less.

## Solubility trends
- **Hydroxides** become **more soluble** down the group, so barium hydroxide is the most soluble. This is why Group 2 hydroxides become stronger alkalis down the group.
- **Sulfates** become **less soluble** down the group. Barium sulfate is effectively insoluble, which is why barium sulfate is swallowed as a radiography contrast agent — it is safe because it is not absorbed.

## Uses
- Magnesium in alloys, and magnesium hydroxide as an antacid.
- Calcium carbonate in building materials and to neutralise acidity.
- Barium sulfate as a radiopaque contrast medium.
- Strontium and barium compounds in flame tests (crimson and apple-green respectively).`,
    cards: [
      {
        front: "Why does reactivity increase down Group 2?",
        back: "Ionisation energy decreases, because the outer electron is further from the nucleus and more shielded, so it is lost more easily.",
        difficulty: "easy",
      },
      {
        front: "What are the products when magnesium reacts with steam?",
        back: "Magnesium oxide and hydrogen: Mg + 2H2O(g) -> MgO + H2",
        difficulty: "easy",
      },
      {
        front: "How does the solubility of Group 2 hydroxides change down the group?",
        back: "It increases, so barium hydroxide is the most soluble.",
        difficulty: "medium",
      },
      {
        front: "Why is barium sulfate safe to use in a barium meal?",
        back: "It is insoluble, so it is not absorbed into the bloodstream; soluble barium salts are toxic.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Explain why the first ionisation energy of barium is lower than that of magnesium.",
        answer:
          "Barium's outer electron is in a shell further from the nucleus, and there are more inner shells shielding it. Although barium has a greater nuclear charge, the increased distance and shielding outweigh this, so the electron is easier to remove.",
        explanation:
          "Down a group the distance and shielding effects dominate the increasing nuclear charge.",
        markPoints: [
          "Outer electron in a shell further from the nucleus",
          "More inner shells / greater shielding",
          "These outweigh the greater nuclear charge",
        ],
        marks: 3,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.2.3",
    title: "Group 7, the halogens",
    objectives: [
      "Explain the trends in electronegativity, boiling point and oxidising power down Group 7",
      "Write equations for displacement reactions of halogens with halide ions",
      "Describe the reactions of the hydrogen halides and the trend in thermal stability",
      "Describe the tests for halide ions using silver nitrate",
      "Explain the trend in reducing power of the halides",
    ],
    minutes: 45,
    summary:
      "Trends down Group 7, displacement reactions, the reactions of halide ions with silver nitrate, and the uses of chlorine including its reaction with water.",
    keyTerms: [
      "Disproportionation — the simultaneous oxidation and reduction of the same element",
      "Oxidising power — the ability to accept electrons and oxidise another species",
      "Displacement reaction — a reaction in which a more reactive halogen displaces a less reactive halide from solution",
      "Disproportionation — an element is simultaneously oxidized and reduced",
    ],
    examTips: [
      "When explaining the trend in oxidising power, refer to the ability to attract electrons and the shielding of the outer shell.",
      "For the silver nitrate test, name the halide, the precipitate colour, and its behaviour with dilute and concentrated ammonia.",
      "Balance chlorine reactions in water carefully: chlorine is both oxidised and reduced.",
    ],
    misconceptions: [
      "Chlorine water contains HClO and HCl, not just dissolved Cl2.",
      "Bromine is a liquid at room temperature and iodine is a solid, even though fluorine and chlorine are gases.",
      "The trend in boiling point down Group 7 is caused by stronger induced dipole-dipole forces, not by stronger covalent bonds.",
    ],
    notes: `## Trends down Group 7
- **Electronegativity decreases** — the outer shell is further from the nucleus and more shielded.
- **Boiling point increases** — molecules get larger with more electrons, so induced dipole-dipole forces strengthen. Fluorine and chlorine are gases, bromine is a liquid, iodine is a solid.
- **Oxidising power decreases** — the ability to attract an electron falls as the outer shell gets further away and more shielded. Fluorine is the strongest oxidising agent.
- **Reducing power of the halide ions increases** — larger ions lose an electron more easily.

## Displacement reactions
A more reactive halogen displaces a less reactive halide from solution:

Cl2 + 2KBr -> 2KCl + Br2

The solution turns orange as bromine forms.

## Reactions with silver nitrate
Add dilute nitric acid, then silver nitrate solution. The halide ions form insoluble silver halides:

- **Chloride** — white precipitate, soluble in dilute ammonia
- **Bromide** — cream precipitate, soluble in concentrated ammonia
- **Iodide** — pale yellow precipitate, insoluble in concentrated ammonia

## Chlorine in water
Chlorine disproportionates in water:

Cl2 + H2O ⇌ HCl + HClO

The chloric(I) acid (HClO) is the active disinfectant. In sunlight, chloric(I) acid decomposes and chlorine is lost:

2ClO- -> 2Cl- + O2

With cold dilute sodium hydroxide:

Cl2 + 2NaOH -> NaCl + NaClO + H2O

This is used to make bleach.

## Uses and risks
Chlorine is used to disinfect water supplies and to make bleach and PVC. The risks include the formation of chlorinated hydrocarbons, which are carcinogenic, so water treatment is a balance between disinfection and chemical risk.

## Hydrogen halides
The hydrogen halides dissolve in water to give acidic solutions. Hydrogen fluoride is a weak acid, whereas HCl, HBr and HI are strong acids.`,
    cards: [
      {
        front: "Why does oxidising power decrease down Group 7?",
        back: "The outer shell is further from the nucleus and more shielded, so the atom attracts an electron less strongly.",
        difficulty: "medium",
      },
      {
        front: "What are the observations for chloride, bromide and iodide ions with silver nitrate?",
        back: "Chloride: white precipitate soluble in dilute ammonia. Bromide: cream precipitate soluble in concentrated ammonia. Iodide: pale yellow precipitate insoluble in concentrated ammonia.",
        difficulty: "medium",
      },
      {
        front: "Write the equation for chlorine reacting with water.",
        back: "Cl2 + H2O ⇌ HCl + HClO",
        difficulty: "easy",
      },
      {
        front: "Why does boiling point increase down Group 7?",
        back: "Larger molecules with more electrons have stronger induced dipole-dipole forces.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Explain why chlorine displaces bromide ions from solution but bromine does not displace chloride ions.",
        answer:
          "Chlorine is a stronger oxidising agent than bromine, because its outer shell is closer to the nucleus and less shielded, so it attracts electrons more strongly. Chlorine therefore takes electrons from bromide ions, oxidising them to bromine, while bromine cannot oxidise chloride ions in the same way.",
        explanation:
          "The displacement follows oxidising power, which falls down the group.",
        markPoints: [
          "Chlorine is a stronger oxidising agent",
          "Outer shell closer to the nucleus and less shielded",
          "Chlorine accepts electrons from bromide ions",
          "Bromine cannot oxidise chloride ions",
        ],
        marks: 4,
        ao: "AO2",
      },
    ],
  },
];