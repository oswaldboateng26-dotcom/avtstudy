// AQA A Level Chemistry 7405 — 3.1.3 Bonding, 3.1.4 Energetics.
// Written for this platform from the AQA 7405 specification. All questions are
// original practice material, not AQA past-paper questions.

export const physicalB = [
  {
    ref: "3.1.3",
    title: "Ionic, covalent and metallic bonding",
    minutes: 40,
    summary:
      "How ionic, covalent and metallic bonds arise, the structures they produce, and how bonding and structure explain melting point, solubility and electrical conductivity.",
    objectives: [
      "Describe ionic bonding as electrostatic attraction between oppositely charged ions",
      "Describe covalent bonding as a shared pair of electrons, including dative covalent bonds",
      "Describe metallic bonding as attraction between cations and delocalised electrons",
      "Explain the properties of giant ionic, simple molecular, giant covalent and metallic structures",
      "Explain why ice is less dense than water and why graphite conducts",
    ],
    keyTerms: [
      "Ionic bond — the electrostatic attraction between oppositely charged ions",
      "Covalent bond — the electrostatic attraction between a shared pair of electrons and the nuclei of the bonded atoms",
      "Dative (coordinate) covalent bond — a shared pair of electrons in which both electrons come from the same atom",
      "Metallic bond — the attraction between metal cations and a sea of delocalised electrons",
      "Giant covalent structure — a lattice of atoms joined by covalent bonds throughout the structure",
    ],
    misconceptions: [
      "Ionic compounds do not conduct when solid — the ions are held in fixed positions in the lattice, so there are no mobile charge carriers.",
      "In a dative covalent bond the shared pair is not different once formed; the NH4+ ion has four identical N-H bonds.",
      "Graphite conducts because of delocalised electrons between the layers, not because of the covalent bonds within the layers.",
    ],
    examTips: [
      "When asked why something has a high melting point, name the structure, name the force or bond broken, and say it is strong so a lot of energy is needed.",
      "Never say 'molecules of NaCl' — ionic compounds form a lattice, not molecules.",
      "For solubility questions, link the energy released on hydration to the energy needed to break the lattice.",
    ],
    notes: `## Ionic bonding
Metal atoms lose electrons and non-metal atoms gain them, giving a lattice of oppositely charged ions. The bond is the **electrostatic attraction** in every direction between these ions.

- **High melting point** — strong electrostatic attractions throughout the giant lattice must be overcome.
- **Brittle** — a small displacement brings like charges next to each other, so the lattice splits.
- **Conducts when molten or dissolved** — the ions become mobile charge carriers. Solid ionic compounds do not conduct.

## Covalent bonding
A covalent bond is a shared pair of electrons. In a **dative covalent bond** both electrons in the pair come from the same atom, as in the formation of NH4+ from NH3 and H+.

- **Simple molecular** substances (CO2, H2O, I2) have weak intermolecular forces between molecules, so they have low melting points even though the covalent bonds inside the molecules are strong.
- **Giant covalent** structures (diamond, silicon dioxide) have many strong covalent bonds to break, so melting points are very high.
- **Graphite** has layers of hexagonal rings; each carbon bonds to three others and the fourth electron is delocalised between the layers, so graphite conducts and the layers slide.

## Metallic bonding
Metal cations in a regular lattice are surrounded by delocalised electrons. The attraction between them is the metallic bond. Delocalised electrons explain electrical and thermal conductivity, and the ability of layers to slide explains malleability.

## Explaining the properties
| Structure | Melting point | Conducts? |
|---|---|---|
| Giant ionic | High | Only when molten or aqueous |
| Simple molecular | Low | No (unless it reacts with water to give ions) |
| Giant covalent | Very high | Graphite yes, diamond no |
| Metallic | Wide range, generally high | Yes, solid and molten |

## Why ice floats
In ice, each water molecule hydrogen bonds to four neighbours in a rigid open lattice with large gaps. When ice melts, the lattice collapses and the molecules pack closer, so liquid water is denser than ice.`,
    cards: [
      {
        front: "Why do simple molecular substances have low melting points?",
        back: "Only the weak intermolecular forces between molecules need to be overcome, not the strong covalent bonds within molecules.",
        difficulty: "easy",
      },
      {
        front: "Why does solid sodium chloride not conduct electricity?",
        back: "The ions are fixed in the lattice, so there are no mobile charge carriers.",
        difficulty: "easy",
      },
      {
        front: "What is a dative covalent bond?",
        back: "A shared pair of electrons in which both electrons are donated by the same atom.",
        difficulty: "easy",
      },
      {
        front: "Why is ice less dense than liquid water?",
        back: "Hydrogen bonds hold water molecules in a rigid open lattice with large gaps; on melting the structure collapses and molecules pack closer.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Diamond and graphite are both made only of carbon, yet diamond does not conduct electricity and graphite does. Explain this difference.",
        answer:
          "In diamond each carbon atom is covalently bonded to four others in a tetrahedral giant lattice, so all four outer electrons are localised in bonds and there are no mobile charge carriers. In graphite each carbon bonds to three others, leaving one delocalised electron per atom free to move along the layers, so graphite conducts.",
        explanation:
          "Conductivity requires mobile charge carriers. The difference is entirely about how many electrons are used in bonding.",
        markPoints: [
          "Diamond: all four outer electrons used in covalent bonds, none free to move",
          "Graphite: three covalent bonds per carbon, one delocalised electron per atom",
          "Delocalised electrons are mobile charge carriers",
        ],
        marks: 3,
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Magnesium oxide has a melting point of 2852 degrees C, whereas sodium chloride melts at 801 degrees C. Explain the difference.",
        answer:
          "Both are giant ionic lattices, but the ions in magnesium oxide are 2+ and 2- rather than 1+ and 1-. The higher charges give much stronger electrostatic attraction, and the ions are also smaller, so more energy is needed to break the lattice.",
        explanation:
          "Melting point reflects the strength of the electrostatic attraction, which increases with ionic charge and decreases with ionic radius.",
        markPoints: ["Both have giant ionic lattices", "Mg2+ and O2- carry higher charges than Na+ and Cl-", "Stronger electrostatic attraction requires more energy to break"],
        marks: 3,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.1.3",
    title: "Shapes of molecules, polarity and intermolecular forces",
    minutes: 45,
    summary:
      "VSEPR shapes and bond angles, how lone pairs change them, bond polarity and molecular polarity, and the three intermolecular forces with their evidence and consequences.",
    objectives: [
      "Predict the shape and bond angle of simple molecules and ions from the number of electron pairs",
      "Explain how lone pairs reduce bond angles",
      "Decide whether a molecule is polar from its shape and bond polarities",
      "Describe van der Waals, dipole-dipole and hydrogen bonding",
      "Explain trends in boiling point using intermolecular forces",
    ],
    keyTerms: [
      "Electron pair repulsion theory — electron pairs repel and arrange themselves as far apart as possible",
      "Electronegativity — the ability of an atom to attract the electron density in a covalent bond",
      "Permanent dipole-dipole force — attraction between the permanent dipoles of polar molecules",
      "Hydrogen bond — an especially strong dipole-dipole attraction between a lone pair on N, O or F and a hydrogen atom bonded to N, O or F",
      "Induced dipole-dipole (van der Waals) forces — temporary attractions caused by fluctuating electron clouds",
    ],
    misconceptions: [
      "A molecule with polar bonds is not automatically polar overall — the dipoles must not cancel. CO2 has two polar C=O bonds but is non-polar overall.",
      "Hydrogen bonds are much stronger than other intermolecular forces but much weaker than covalent bonds.",
      "Lone pairs repel more strongly than bonding pairs, so they push bond angles below the ideal value.",
    ],
    examTips: [
      "Count electron pairs around the central atom first, then subtract lone pairs to get the shape name.",
      "When comparing boiling points, always name the intermolecular force and relate its strength to the size of the molecule or the presence of hydrogen bonding.",
      "For polarity questions, mention the shape and the direction of the dipoles, not just the electronegativity difference.",
    ],
    notes: `## Shapes from electron pair repulsion
Electron pairs repel and arrange themselves as far apart as possible. Lone pairs repel more strongly than bonding pairs.

| Electron pairs (bonding + lone) | Shape | Bond angle |
|---|---|---|
| 2 | Linear (CO2) | 180 |
| 3 | Trigonal planar (BF3) | 120 |
| 4 | Tetrahedral (CH4) | 109.5 |
| 3 + 1 lone pair | Pyramidal (NH3) | 107 |
| 2 + 2 lone pairs | Bent (H2O) | 104.5 |
| 5 | Trigonal bipyramidal (PCl5) | 90 and 120 |
| 6 | Octahedral (SF6) | 90 |

Each lone pair reduces the bond angle by roughly 2.5 degrees because lone pairs repel more than bonding pairs.

## Polarity
A bond is polar if the two atoms have different electronegativities, giving a dipole. Whether the **molecule** is polar depends on whether the dipoles cancel.

- CO2 is linear, so the two C=O dipoles point in opposite directions and cancel — non-polar.
- H2O is bent, so the O-H dipoles do not cancel — polar.
- CCl4 is tetrahedral and symmetrical — non-polar, even though each C-Cl bond is polar.

## Intermolecular forces (weakest to strongest)
1. **Induced dipole-dipole (van der Waals).** Fluctuating electron clouds create temporary dipoles. Strength increases with the number of electrons, so boiling points rise down a group (F2 < Cl2 < Br2, I2).
2. **Permanent dipole-dipole.** Between molecules with permanent dipoles, such as HCl. The delta+ of one molecule attracts the delta- of another.
3. **Hydrogen bonding.** A particularly strong dipole-dipole attraction between H bonded to N, O or F and a lone pair on N, O or F of another molecule. It explains the anomalously high boiling point of water, the high boiling point of HF compared with HCl, and the lower density of ice.

### Comparing boiling points
Ethanol (Mr 46) boils at 78 degrees C but propane (Mr 44) boils at -42 degrees C. Both have similar electron counts, but ethanol forms hydrogen bonds, so far more energy is needed to separate its molecules.

## Solubility
Substances dissolve when the energy released forming new attractions with the solvent is enough to overcome the attractions broken in the solute and solvent. Polar solutes dissolve in water because they can hydrogen bond; non-polar solutes dissolve in non-polar solvents by induced dipole-dipole forces.`,
    cards: [
      {
        front: "Why is the bond angle in NH3 (107) smaller than in CH4 (109.5)?",
        back: "The lone pair repels more strongly than a bonding pair, pushing the N-H bonds slightly closer together.",
        difficulty: "medium",
      },
      {
        front: "Explain why CO2 is non-polar even though C=O bonds are polar.",
        back: "The molecule is linear and the two equal dipoles point in opposite directions, so they cancel.",
        difficulty: "medium",
      },
      {
        front: "What is a hydrogen bond?",
        back: "An attraction between a lone pair on N, O or F and a hydrogen atom that is bonded to N, O or F on another molecule.",
        difficulty: "easy",
      },
      {
        front: "State the shape and bond angle of BF3 and SF6.",
        back: "BF3 is trigonal planar with 120 degree angles; SF6 is octahedral with 90 degree angles.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "short_answer",
        difficulty: "medium",
        prompt:
          "Predict the shape and bond angle of the BF4- ion and name the type of bond formed when BF3 reacts with F-.",
        answer:
          "Tetrahedral with a bond angle of 109.5 degrees. BF3 accepts a lone pair from F- to form a dative covalent bond.",
        explanation:
          "Boron has three bonding pairs in BF3 and gains a fourth pair from the fluoride ion, giving four bonding pairs and no lone pairs on boron — tetrahedral.",
        markPoints: ["Tetrahedral", "109.5 degrees", "Dative (coordinate) covalent bond"],
        marks: 3,
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "hard",
        prompt:
          "Explain why the boiling point of water (100 degrees C) is much higher than that of hydrogen sulfide (Mr 34, boiling point -60 degrees C), even though hydrogen sulfide has more electrons.",
        answer:
          "Water molecules form hydrogen bonds, because oxygen is highly electronegative and has lone pairs, so the O-H dipoles attract lone pairs on neighbouring molecules strongly. Sulfur is much less electronegative, so H2S has only weak permanent dipole-dipole and induced dipole forces. The hydrogen bonds in water need far more energy to overcome, which outweighs the larger electron count of H2S.",
        explanation:
          "Hydrogen bonding is the dominant factor here: the comparison is designed to show that electron count alone does not decide boiling point.",
        markPoints: [
          "Water forms hydrogen bonds between molecules",
          "Oxygen is highly electronegative and has lone pairs",
          "H2S has only weaker dipole-dipole / induced dipole forces",
          "More energy needed to overcome hydrogen bonds in water",
        ],
        marks: 4,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "3.1.4",
    title: "Enthalpy changes and calorimetry",
    minutes: 40,
    summary:
      "Exothermic and endothermic reactions, standard enthalpy definitions, measuring enthalpy change with q = mc delta T, and the sources of error in calorimetry.",
    objectives: [
      "Define standard enthalpy of reaction, formation and combustion",
      "Draw and interpret enthalpy level diagrams for exothermic and endothermic reactions",
      "Calculate enthalpy change from q = mc delta T",
      "Describe a calorimetry experiment and its main sources of error",
    ],
    keyTerms: [
      "Enthalpy change — the heat energy transferred in a reaction at constant pressure",
      "Exothermic — releases heat to the surroundings, so delta H is negative",
      "Standard enthalpy of formation — the enthalpy change when one mole of a compound forms from its elements in their standard states under standard conditions",
      "Standard enthalpy of combustion — the enthalpy change when one mole of a substance burns completely in excess oxygen under standard conditions",
    ],
    misconceptions: [
      "A negative delta H means the reaction releases energy, so it feels hot — exothermic.",
      "In q = mc delta T, m is the mass of the solution or water being heated, not the mass of the solid added.",
      "Enthalpy of combustion is always defined for complete combustion to CO2 and H2O.",
    ],
    examTips: [
      "State standard conditions when a definition asks for a standard enthalpy: 100 kPa and a stated temperature, usually 298 K.",
      "Watch the sign: cooling means an endothermic process, so delta T is negative and so is the calculated enthalpy change of the surroundings.",
      "Convert J to kJ before quoting an answer in kJ mol-1, and divide by the moles actually reacted.",
    ],
    notes: `## Enthalpy changes
Enthalpy change (delta H) is the heat energy transferred at constant pressure.

- **Exothermic**: energy is released, surroundings get warmer, delta H is **negative**.
- **Endothermic**: energy is absorbed, surroundings cool, delta H is **positive**.

Standard conditions are 100 kPa and a stated temperature, normally 298 K, with all substances in their standard states.

## Calorimetry
The heat released or absorbed is calculated from the temperature change of a known mass of water:

**q = m x c x delta T**

where q is in joules, m is the mass of water in grams, c = 4.18 J g-1 K-1, and delta T is in kelvin (the same size as a degree Celsius).

### Worked example
3.00 g of a fuel burns and raises the temperature of 200 g of water by 12.0 degrees C.

q = 200 x 4.18 x 12.0 = 10032 J = 10.0 kJ

If the fuel is methanol (Mr 32), moles burned = 3.00 / 32 = 0.0938 mol.

delta Hc = -10.0 / 0.0938 = **-107 kJ mol-1**

## Sources of error in a simple calorimeter
- Heat lost to the surroundings and to the apparatus.
- Incomplete combustion of the fuel.
- Some fuel evaporates before burning.
- The water may not be heated uniformly.

A bomb calorimeter reduces these errors by sealing the sample and insulating the vessel, which is why data-book values are more exothermic than school experiments.

## Enthalpy level diagrams
Exothermic reactions have products lower in energy than reactants, with delta H negative. Endothermic reactions have products higher, with delta H positive.

## Required practical: measuring an enthalpy change
For a displacement or neutralisation reaction, mix known amounts in an insulated cup, record the maximum temperature reached, and calculate q = mc delta T. Divide by the moles of the limiting reagent to get delta H in kJ mol-1.`,
    cards: [
      {
        front: "State the equation used to calculate heat energy from a temperature change.",
        back: "q = m x c x delta T, with m the mass of water heated, c = 4.18 J g-1 K-1.",
        difficulty: "easy",
      },
      {
        front: "What is the sign of delta H for an exothermic reaction?",
        back: "Negative — energy is transferred from the system to the surroundings.",
        difficulty: "easy",
      },
      {
        front: "Define standard enthalpy of combustion.",
        back: "The enthalpy change when one mole of a substance burns completely in excess oxygen under standard conditions, with all reactants and products in their standard states.",
        difficulty: "medium",
      },
      {
        front: "Give two reasons a school calorimetry value is less exothermic than the data-book value.",
        back: "Heat loss to the surroundings, and incomplete combustion of the fuel.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        prompt:
          "When 2.00 g of a solid dissolves in 50.0 g of water in an insulated cup, the temperature falls from 21.0 to 16.4 degrees C. Calculate the enthalpy change of solution in kJ mol-1. (Mr of the solid = 80.0, c = 4.18 J g-1 K-1)",
        answer: "+38.4 kJ mol-1",
        explanation:
          "q = 50.0 x 4.18 x 4.6 = 961 J absorbed by the dissolving solid. The temperature falls, so the process is endothermic and delta H is positive. Moles = 2.00 / 80.0 = 0.0250 mol, so delta H = 0.961 / 0.0250 = +38.4 kJ mol-1.",
        markPoints: [
          "q = 50.0 x 4.18 x 4.6 = 961 J",
          "Temperature falls, so the process is endothermic and delta H is positive",
          "Moles = 2.00 / 80.0 = 0.0250",
          "delta H = 0.961 / 0.0250 = +38.4 kJ mol-1",
        ],
        marks: 4,
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "A student measures the enthalpy of combustion of ethanol using a spirit burner and a copper can of water, and obtains a value much less exothermic than the data book. Explain two reasons for the difference.",
        answer:
          "Heat is lost to the surroundings rather than transferred to the water, because the apparatus is not insulated. The ethanol may also burn incompletely, releasing less energy per mole than complete combustion to carbon dioxide and water.",
        explanation:
          "Both errors reduce the measured temperature rise, so the calculated enthalpy change is smaller in magnitude.",
        markPoints: [
          "Heat loss to surroundings / draughts",
          "Incomplete combustion of the fuel",
          "Either effect reduces the temperature rise",
        ],
        marks: 2,
        ao: "AO3",
      },
    ],
  },
  {
    ref: "3.1.4",
    title: "Hess's law and bond enthalpies",
    minutes: 40,
    summary:
      "Using Hess's law cycles with enthalpies of formation and combustion, and calculating enthalpy changes from mean bond enthalpies.",
    objectives: [
      "State Hess's law",
      "Construct and use Hess cycles from enthalpies of formation and combustion",
      "Calculate enthalpy changes from mean bond enthalpies",
      "Explain why bond enthalpy calculations give approximate answers",
    ],
    keyTerms: [
      "Hess's law — the enthalpy change of a reaction is independent of the route taken, provided the initial and final conditions are the same",
      "Mean bond enthalpy — the average energy needed to break one mole of a particular covalent bond in the gaseous state, averaged across different compounds",
      "Enthalpy of formation cycle — a Hess cycle built from standard enthalpies of formation of the reactants and products",
    ],
    misconceptions: [
      "Bond breaking is endothermic (positive) and bond forming is exothermic (negative); delta H = bonds broken minus bonds formed.",
      "Mean bond enthalpies give approximate values because the same bond has different strengths in different compounds.",
      "In a formation cycle, the elements are on the opposite side of the cycle from the compound, so the arrows are reversed and the signs change.",
    ],
    examTips: [
      "Draw the cycle every time — a clear triangle earns method marks even if the arithmetic slips.",
      "Reverse the sign of any value you use against the arrow direction.",
      "For bond enthalpy questions, count every bond in every molecule, including bonds you might overlook such as C-H in a ring.",
    ],
    notes: `## Hess's law
The total enthalpy change of a reaction is the same whatever route is taken, because enthalpy is a state function.

Two standard cycles are used:

**From enthalpies of formation:**
delta H reaction = sum of (delta Hf of products) - sum of (delta Hf of reactants)

**From enthalpies of combustion:**
delta H reaction = sum of (delta Hc of reactants) - sum of (delta Hc of products)

Note the reversal: combustion values are subtracted in the opposite order, because burning the reactants and the products approaches the same final oxides.

### Worked example (formation)
Calculate delta H for: CH4 + 2O2 -> CO2 + 2H2O

Data: delta Hf CH4 = -75, CO2 = -393, H2O = -286 kJ mol-1.

delta H = [(-393) + 2(-286)] - [(-75) + 0] = -965 + 75 = **-890 kJ mol-1**

## Bond enthalpies
Breaking bonds requires energy; forming bonds releases energy.

**delta H = sum of bonds broken - sum of bonds formed**

### Worked example
H2 + Cl2 -> 2HCl, with H-H = 436, Cl-Cl = 243 and H-Cl = 432 kJ mol-1.

Bonds broken: 436 + 243 = 679. Bonds formed: 2 x 432 = 864.

delta H = 679 - 864 = **-185 kJ mol-1**

## Why bond enthalpies are only approximate
Mean bond enthalpies are averaged over many different compounds, so the actual bond strength in the molecule you are considering differs. They are also defined for gaseous species, so any change of state adds an extra unknown. Values calculated this way are usually accurate to within a few per cent, which is why exam questions often ask you to comment on the difference between a calculated and a data-book value.`,
    cards: [
      {
        front: "State Hess's law.",
        back: "The enthalpy change of a reaction is independent of the route taken, provided the initial and final conditions are the same.",
        difficulty: "easy",
      },
      {
        front: "Write the expression for delta H using bond enthalpies.",
        back: "delta H = sum of bonds broken - sum of bonds formed",
        difficulty: "easy",
      },
      {
        front: "Why do bond enthalpy calculations give approximate answers?",
        back: "Mean bond enthalpies are averages across many compounds, so the actual bond strength in a given molecule differs.",
        difficulty: "medium",
      },
      {
        front: "Using enthalpies of formation, how is delta H reaction calculated?",
        back: "Sum of delta Hf of products minus sum of delta Hf of reactants.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        prompt:
          "Calculate the enthalpy change for the reaction N2 + 3H2 -> 2NH3 using mean bond enthalpies: N=N 945, H-H 436, N-H 391 kJ mol-1.",
        answer: "-93 kJ mol-1",
        explanation:
          "Bonds broken: 945 + 3(436) = 945 + 1308 = 2253 kJ. Bonds formed: 6 x 391 = 2346 kJ. delta H = 2253 - 2346 = -93 kJ mol-1.",
        markPoints: ["Bonds broken = 945 + 3(436) = 2253", "Bonds formed = 6 x 391 = 2346", "delta H = -93 kJ mol-1"],
        marks: 3,
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "hard",
        prompt:
          "A value of -93 kJ mol-1 is calculated from mean bond enthalpies for the formation of ammonia, but the data-book value is -46 kJ mol-1 for one mole of ammonia. Explain the difference.",
        answer:
          "The calculated value is for two moles of ammonia, so per mole it is -46.5 kJ mol-1, which is very close to the data-book value. The small remaining difference arises because mean bond enthalpies are averages across many compounds, and because the calculation ignores any change in intermolecular forces between gaseous molecules.",
        explanation:
          "Always check whether the equation you used matches the quantity the question quotes. Here the main 'error' is a factor of two.",
        markPoints: [
          "Calculated value is for 2 mol NH3",
          "Per mole it is -46.5 kJ mol-1",
          "Remaining difference due to mean bond enthalpies being averages",
        ],
        marks: 3,
        ao: "AO3",
      },
    ],
  },
];