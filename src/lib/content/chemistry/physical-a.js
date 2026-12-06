// AQA A Level Chemistry 7405 — 3.1.1 Atomic structure, 3.1.2 Amount of substance.
// Written for this platform from the AQA 7405 specification. All flashcards and
// questions here are original practice material, not AQA past-paper questions.

export const physicalA = [
  {
    ref: "3.1.1",
    title: "Atomic structure, isotopes and mass spectrometry",
    minutes: 35,
    summary:
      "Fundamental particles, mass number and isotopes, relative atomic mass from isotopic abundance, and how a time of flight mass spectrometer works.",
    objectives: [
      "Determine the number of protons, neutrons and electrons in atoms and ions",
      "Explain why isotopes of an element have identical chemical properties",
      "Calculate relative atomic mass from isotopic abundance",
      "Describe the four stages of time of flight mass spectrometry",
      "Interpret a simple mass spectrum of an element",
    ],
    keyTerms: [
      "Atomic (proton) number (Z) — the number of protons in the nucleus, which identifies the element",
      "Mass number (A) — protons plus neutrons",
      "Isotopes — atoms of the same element with different numbers of neutrons",
      "Relative atomic mass — the weighted mean mass of an atom of an element compared with 1/12 of the mass of an atom of carbon-12",
      "Time of flight (TOF) mass spectrometry — a technique that separates ions by the time they take to travel a fixed distance",
    ],
    misconceptions: [
      "Relative atomic mass is a weighted mean, not the simple average of the isotopes you happen to be given.",
      "Isotopes have the same chemical properties because the electron configuration is unchanged — the number of neutrons does not affect bonding.",
      "In TOF mass spectrometry the lighter ions arrive at the detector first, because all ions are accelerated to the same kinetic energy and v is proportional to 1 divided by the square root of m.",
    ],
    examTips: [
      "Always show the sum of (mass x abundance) divided by the total abundance — method marks are usually available.",
      "Give relative atomic masses to a sensible number of significant figures and never more than the data justify.",
      "In TOF explanations, name the stage (ionisation, acceleration, drift, detection) before you explain it.",
    ],
    notes: `## Inside the atom
An atom has a nucleus of protons and neutrons surrounded by electrons.

- **Proton** — relative mass 1, relative charge +1
- **Neutron** — relative mass 1, charge 0
- **Electron** — relative mass 1/1836, relative charge -1

Atomic (proton) number **Z** = number of protons, which fixes the element. Mass number **A** = protons + neutrons, so neutrons = A - Z. For an ion the charge tells you the electron count: a 2+ ion has two electrons fewer than the neutral atom.

### Worked example
An ion of 27Al with a 3+ charge: 13 protons, 14 neutrons (27 - 13), 10 electrons (13 - 3).

## Isotopes
Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons.

- The electron configuration is identical, so **chemical** properties are the same.
- The mass differs, so **physical** properties such as density and rate of diffusion differ slightly.
- Relative atomic mass is the weighted mean mass of an atom of an element compared with 1/12 of the mass of an atom of carbon-12.

Ar = sum of (isotopic mass x percentage abundance) / total abundance

### Worked example
Magnesium: 24Mg 79.0%, 25Mg 10.0%, 26Mg 11.0%.

Ar = (24 x 79.0 + 25 x 10.0 + 26 x 11.0) / 100 = (1896 + 250 + 286) / 100 = **24.3**

## Time of flight mass spectrometry
1. **Ionisation.** *Electron impact* fires high-energy electrons at a vaporised sample and knocks an electron out, giving 1+ ions. *Electrospray* dissolves the sample and adds a proton, giving an M+H+ ion.
2. **Acceleration.** An electric field gives every ion the same kinetic energy. Since kinetic energy = 1/2 m v squared, lighter ions move faster.
3. **Ion drift.** The ions travel down a flight tube. Time of flight depends on mass, so ions separate.
4. **Detection.** Ions strike the detector and produce a current. The size of the current is proportional to the number of ions, so peak height measures abundance.

A mass spectrum plots m/z against relative abundance.

- For an **element**, each peak is an isotope, so you can read off the isotopes present and calculate Ar.
- For a **compound**, the molecular ion peak (the highest m/z in the molecular ion cluster) gives Mr, and the small peak one unit higher (M+1) comes from the 1.1% natural abundance of carbon-13.`,
    cards: [
      {
        front: "Define relative atomic mass.",
        back: "The weighted mean mass of an atom of an element compared with 1/12 of the mass of an atom of carbon-12.",
        difficulty: "easy",
      },
      {
        front: "In TOF mass spectrometry, why do lighter ions reach the detector first?",
        back: "All ions are accelerated to the same kinetic energy, so the lighter ion has the higher speed and takes less time to travel the flight tube.",
        difficulty: "medium",
      },
      {
        front: "What two pieces of information does the molecular ion region of a mass spectrum give you?",
        back: "The molecular ion peak gives the relative molecular mass (Mr); the M+1 peak shows the contribution from carbon-13.",
        difficulty: "medium",
      },
      {
        front: "A sample of boron is 20% 10B and 80% 11B. What is its relative atomic mass?",
        back: "Ar = (10 x 20 + 11 x 80) / 100 = 10.8",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "easy",
        prompt:
          "A sample of chlorine contains 75.0% of the isotope 35Cl and 25.0% of the isotope 37Cl. Calculate the relative atomic mass of this sample. Give your answer to 3 significant figures.",
        answer: "35.5",
        explanation:
          "Ar = (35 x 75.0 + 37 x 25.0) / 100 = (2625 + 925) / 100 = 35.5. The weighted mean sits closer to 35 because that isotope is more abundant.",
        markPoints: ["Multiply each isotopic mass by its abundance", "Divide by the total abundance (100)", "35.5 to 3 significant figures"],
        marks: 2,
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Chlorine-35 and chlorine-37 have the same chemical properties but slightly different physical properties. Explain why.",
        answer:
          "Both isotopes have 17 protons and therefore the same electron configuration, so they form the same bonds. They differ in the number of neutrons, so they have different masses, which affects physical properties such as density and rate of diffusion.",
        explanation:
          "Chemistry is controlled by electrons; mass is controlled by protons plus neutrons. Same electrons means same reactivity, different mass means different physical behaviour.",
        markPoints: [
          "Same number of protons / same electron configuration, so same bonding",
          "Different number of neutrons, so different mass",
          "Mass affects physical properties such as density or diffusion rate",
        ],
        marks: 3,
        ao: "AO1",
      },
      {
        type: "explain",
        difficulty: "hard",
        prompt:
          "A sample is analysed by time of flight mass spectrometry using electron impact ionisation. Explain why the ions are accelerated to a constant kinetic energy and why this causes separation in the flight tube.",
        answer:
          "Accelerating all ions to the same kinetic energy means the only variable affecting speed is mass. Since kinetic energy = 1/2 m v squared, a smaller mass gives a larger velocity, so lighter ions travel through the flight tube faster and are detected first.",
        explanation:
          "Constant kinetic energy turns the flight tube into a mass separator: time of flight becomes a direct measure of mass to charge ratio.",
        markPoints: [
          "Constant kinetic energy so speed depends only on mass",
          "Kinetic energy = 1/2 m v squared",
          "Lighter ions have a higher speed and shorter time of flight",
        ],
        marks: 3,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.1.1",
    title: "Electron configuration and ionisation energy",
    minutes: 40,
    summary:
      "Sub-shells and orbitals up to Z = 36, the rules for filling them, first and successive ionisation energies, and the evidence they give for shells and sub-shells.",
    objectives: [
      "Write electron configurations of atoms and ions up to Z = 36",
      "Define first ionisation energy and write its equation with state symbols",
      "Explain the factors that affect ionisation energy",
      "Use successive ionisation energies to deduce shell structure",
      "Explain trends in first ionisation energy across Period 3 and down Group 2",
    ],
    keyTerms: [
      "Sub-shell — a group of orbitals of the same type (s, p or d) within a shell",
      "Orbital — a region that can hold up to two electrons with opposite spins",
      "First ionisation energy — the energy needed to remove one electron from each atom in one mole of gaseous atoms to form one mole of gaseous 1+ ions",
      "Shielding — the reduction in nuclear attraction felt by an outer electron caused by inner electrons",
    ],
    misconceptions: [
      "State symbols matter: ionisation energies are defined for gaseous atoms, so Na(g) not Na(s).",
      "4s fills before 3d, but when a transition metal forms an ion the 4s electrons are lost first: Fe is [Ar]3d6 4s2 but Fe2+ is [Ar]3d6.",
      "Shielding comes from inner-shell electrons, not from other electrons in the same outer shell.",
    ],
    examTips: [
      "Always quote the three factors together — nuclear charge, distance from the nucleus, shielding — and say which way each changes.",
      "For successive ionisation energy questions, quote the actual values and identify the big jump rather than describing it vaguely.",
      "Write configurations with the 3d sub-shell after 4s when listing in energy order, but group the shells when the question asks for shell structure.",
    ],
    notes: `## Shells, sub-shells and orbitals
Electrons occupy shells at increasing distance from the nucleus. Each shell (except the first) splits into sub-shells, and each sub-shell contains orbitals.

- **s** sub-shell: 1 orbital, holds 2 electrons
- **p** sub-shell: 3 orbitals, holds 6 electrons
- **d** sub-shell: 5 orbitals, holds 10 electrons

Filling order follows increasing energy: 1s 2s 2p 3s 3p **4s 3d** 4p.

### Worked examples
- Na (Z = 11): 1s2 2s2 2p6 3s1
- Cl (Z = 17): 1s2 2s2 2p6 3s2 3p5
- Ca (Z = 20): 1s2 2s2 2p6 3s2 3p6 4s2
- Fe (Z = 26): 1s2 2s2 2p6 3s2 3p6 3d6 4s2, or [Ar] 3d6 4s2

Two elements break the pattern because a half-full or full d sub-shell is more stable:

- **Cr**: [Ar] 3d5 4s1
- **Cu**: [Ar] 3d10 4s1

When transition metals ionise, the 4s electrons are removed first: Fe2+ is [Ar] 3d6 and Fe3+ is [Ar] 3d5.

## Ionisation energy
**First ionisation energy** is the energy required to remove one electron from each atom in one mole of gaseous atoms, forming one mole of gaseous 1+ ions.

Na(g) -> Na+(g) + e-

The second ionisation energy removes the next electron from the 1+ ion:

Na+(g) -> Na2+(g) + e-

Three factors control how strongly an outer electron is held:

1. **Nuclear charge** — more protons pull harder, so ionisation energy rises.
2. **Distance from the nucleus** — further away means weaker attraction, so ionisation energy falls.
3. **Shielding by inner electrons** — more inner shells means less attraction, so ionisation energy falls.

## Evidence for shells and sub-shells
Successive ionisation energies of an element always increase, because each electron is removed from an increasingly positive ion. A **large jump** marks the start of a new shell, closer to the nucleus.

Magnesium has jumps after the 2nd and the 10th electron, showing shells of 2, 8 and 2.

Smaller steps within a shell show sub-shell structure: aluminium rises gently for three electrons (3p1), then jumps.

## Trends you must be able to explain
- **Across Period 3 (Na to Ar):** general increase, because nuclear charge increases while shielding stays similar and the electrons are in the same shell. There are two dips: **Al** (the 3p electron is further out and shielded by the 3s pair) and **S** (one 3p orbital holds a pair, so the repulsion makes that electron easier to remove).
- **Down Group 2 (Be to Ba):** decrease, because the outer electron is in a shell further from the nucleus and extra inner shells increase shielding, which outweighs the increase in nuclear charge.`,
    cards: [
      {
        front: "Define first ionisation energy.",
        back: "The energy required to remove one electron from each atom in one mole of gaseous atoms to form one mole of gaseous 1+ ions.",
        difficulty: "easy",
      },
      {
        front: "Write the electron configuration of a Cu atom and explain the exception.",
        back: "[Ar] 3d10 4s1 — a full 3d sub-shell is more stable, so one 4s electron moves into 3d.",
        difficulty: "medium",
      },
      {
        front: "Why does first ionisation energy decrease down Group 2?",
        back: "The outer electron is in a shell further from the nucleus and there are more inner shells shielding it; these outweigh the increase in nuclear charge.",
        difficulty: "medium",
      },
      {
        front: "What does a large jump in successive ionisation energies tell you?",
        back: "That the electron being removed has come from a shell closer to the nucleus, so a new shell has started.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Explain why the first ionisation energy of magnesium (738 kJ mol⁻¹) is greater than that of sodium (496 kJ mol⁻¹).",
        answer:
          "Magnesium has one more proton, so the nuclear charge is greater. The electron being removed is in the same 3s sub-shell at a similar distance and with the same shielding, so the greater nuclear attraction holds it more strongly and more energy is needed to remove it.",
        explanation:
          "Same shell, same shielding, more protons — the comparison is clean, so the answer is nuclear charge.",
        markPoints: [
          "Mg has a greater nuclear charge / more protons",
          "Electron removed from the same shell / similar distance and shielding",
          "Greater attraction so more energy required",
        ],
        marks: 3,
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "The successive ionization energies of magnesium are 738, 1451, 7733, 10 540, 13 630, 17 995, 21 700, 25 700, 50 600 and 87 400 kJ mol-1. Explain what these values tell you about the electronic structure of magnesium.",
        answer:
          "Values increase as each electron is removed because the ion becomes more positive. The very large jump between the 2nd and 3rd values (1451 to 7731 kJ mol-1) shows the third electron is in a shell nearer the nucleus, so the first shell holds 2 electrons. The next large jump is between the 10th and 11th values, so the second shell holds 8 and the third holds 2.",
        explanation:
          "Big jumps = new shell. Small steps inside a shell come from electrons at a similar distance and shielding.",
        markPoints: [
          "Successive values increase because the ion becomes more positive",
          "Large jump between 2nd and 3rd ionisation energies",
          "Second large jump after the 10th electron",
          "Shells of 2, 8 and 2 electrons",
        ],
        marks: 4,
        ao: "AO3",
      },
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Explain why the first ionisation energy of sulfur is lower than that of phosphorus, even though sulfur has a greater nuclear charge.",
        answer:
          "In sulfur the electron removed is one of a pair in a 3p orbital. The repulsion between the two electrons in that orbital outweighs the effect of the extra proton, so the electron is easier to remove.",
        explanation:
          "This is the classic pairing-repulsion dip; the same reasoning explains the dip at aluminium, where the electron is in a higher-energy 3p sub-shell.",
        markPoints: ["Identify a paired electron in a 3p orbital", "Electron-electron repulsion", "Repulsion outweighs the extra nuclear charge"],
        marks: 2,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.1.2",
    title: "The mole, concentration and the ideal gas equation",
    minutes: 35,
    summary:
      "The mole and the Avogadro constant, reacting masses, concentration of solutions, the ideal gas equation, and empirical and molecular formulas.",
    objectives: [
      "Carry out calculations using the Avogadro constant",
      "Use n = m / Mr and n = c x V",
      "Use the ideal gas equation pV = nRT with correct units",
      "Calculate empirical and molecular formulae",
      "Carry out titration calculations",
    ],
    keyTerms: [
      "Mole — the amount of substance containing the Avogadro number of particles",
      "Avogadro constant — 6.02 x 10^23 particles per mole",
      "Concentration — the amount of solute in moles per cubic decimetre of solution",
      "Empirical formula — the simplest whole-number ratio of atoms of each element in a compound",
      "Molar gas volume — 24.0 dm3 per mole at 20 degrees C and 101 kPa",
    ],
    misconceptions: [
      "Volume in cm3 must be divided by 1000 before it goes into n = cV, because concentration is in mol dm-3.",
      "In pV = nRT, pressure must be in pascals and volume in m3, and temperature in kelvin (add 273).",
      "The empirical formula is not the molecular formula unless Mr matches the empirical mass.",
    ],
    examTips: [
      "Write the equation, then substitute with units — most lost marks are unit slips, not chemistry.",
      "Quote final answers to the same number of significant figures as the least precise piece of data.",
      "For titration calculations, always work out moles of the known solution first, then use the mole ratio.",
    ],
    notes: `## The mole
One mole contains the **Avogadro constant** of particles, 6.02 x 10^23. The mole applies to atoms, molecules, ions, electrons and formula units.

n = m / Mr

### Worked example
Calculate the amount in 8.00 g of sodium hydroxide, Mr = 40.0.
n = 8.00 / 40.0 = **0.200 mol**

## Concentration
Concentration is measured in mol dm-3:

n = c x V, with V in dm3

### Worked example
25.0 cm3 of 0.200 mol dm-3 sodium hydroxide:
V = 25.0 / 1000 = 0.0250 dm3
n = 0.20 x 0.0250 = 5.0 x 10^-3 mol

## Gases
At 20 degrees C and 101 kPa, one mole of any gas occupies 24.0 dm3. For other conditions use the ideal gas equation:

**pV = nRT**, with p in Pa, V in m3, T in K and R = 8.31 J K-1 mol-1

### Worked example
Calculate the volume occupied by 0.500 mol of gas at 100 kPa and 298 K.

V = nRT / p = (0.500 x 8.31 x 298) / 100000 = 0.0124 m3 = **12.4 dm3**

## Empirical and molecular formula
1. Divide each percentage by the relative atomic mass.
2. Divide by the smallest answer to get the simplest ratio.
3. If the Mr is given, divide Mr by the empirical mass to find the multiplier.

### Worked example
A compound is 40.0% C, 6.7% H and 53.3% O by mass, with Mr = 180.

C: 40.0/12 = 3.33, H: 6.7/1 = 6.7, O: 53.3/16 = 3.33

Ratio 1 : 2 : 1, so the empirical formula is CH2O (mass 30). Mr / 30 = 6, so the molecular formula is **C6H12O6**.

## Titration calculation
25.0 cm3 of 0.100 mol dm-3 NaOH is neutralised by 24.50 cm3 of HCl.

NaOH + HCl -> NaCl + H2O, so the ratio is 1 : 1.

Moles NaOH = 0.100 x 0.0250 = 2.50 x 10^-3 mol, so moles HCl = 2.50 x 10^-3 mol.

[HCl] = 2.50 x 10^-3 / 0.02450 = **0.102 mol dm-3**`,
    cards: [
      {
        front: "State the equation linking moles, mass and relative formula mass.",
        back: "n = m / Mr, where m is in grams and n in moles.",
        difficulty: "easy",
      },
      {
        front: "What units must pressure and volume be in for pV = nRT?",
        back: "Pressure in pascals (Pa) and volume in cubic metres (m3), with temperature in kelvin.",
        difficulty: "easy",
      },
      {
        front: "What is the molar gas volume at 20 degrees C and 101 kPa?",
        back: "24.0 dm3 mol-1",
        difficulty: "easy",
      },
      {
        front: "How do you find the molecular formula from the empirical formula?",
        back: "Divide Mr by the empirical formula mass to get the multiplier, then multiply every subscript by it.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        prompt:
          "25.0 cm3 of sodium hydroxide solution of unknown concentration is titrated with hydrochloric acid of concentration 0.120 mol dm-3. The mean titre is 21.40 cm3. Calculate the concentration of the sodium hydroxide in mol dm-3. Give your answer to 3 significant figures.",
        answer: "0.103 mol dm-3",
        explanation:
          "Moles HCl = 0.120 x 0.02140 = 2.568 x 10^-3 mol. NaOH + HCl is 1:1, so moles NaOH = 2.568 x 10^-3 mol. [NaOH] = 2.568 x 10^-3 / 0.0250 = 0.1027 = 0.103 mol dm-3.",
        markPoints: [
          "Convert the titre to dm3",
          "Moles of HCl = 0.120 x 0.02140 = 2.57 x 10^-3",
          "1:1 mole ratio gives the same moles of NaOH",
          "Divide by 0.0250 dm3 to give 0.103 mol dm-3",
        ],
        marks: 4,
        ao: "AO2",
      },
      {
        type: "calculation",
        difficulty: "hard",
        prompt:
          "A 0.500 g sample of a gaseous hydrocarbon occupies 200 cm3 at 100 kPa and 298 K. Calculate its relative molecular mass. (R = 8.31 J K-1 mol-1)",
        answer: "Mr = 62.0 (approximately)",
        explanation:
          "n = pV/RT = (100000 x 0.000200) / (8.31 x 298) = 20.0 / 2476 = 8.08 x 10^-3 mol. Mr = 0.500 / 8.08 x 10^-3 = 61.9, so Mr is approximately 62.",
        markPoints: [
          "Convert 200 cm3 to 2.00 x 10^-4 m3",
          "n = pV/RT = 8.08 x 10^-3 mol",
          "Mr = m/n = 61.9, approximately 62",
        ],
        marks: 3,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.1.2",
    title: "Balanced equations, yield and atom economy",
    minutes: 30,
    summary:
      "Writing full and ionic equations, using them to calculate masses and volumes, percentage yield, and percentage atom economy with its industrial importance.",
    objectives: [
      "Balance equations for familiar and unfamiliar reactions",
      "Write ionic equations for reactions in solution",
      "Calculate percentage yield from a balanced equation",
      "Calculate percentage atom economy",
      "Explain the economic, ethical and environmental value of high atom economy",
    ],
    keyTerms: [
      "Percentage yield — actual amount of product obtained divided by the theoretical maximum, expressed as a percentage",
      "Atom economy — the proportion of reactant atoms that end up in the desired product",
      "Limiting reagent — the reactant that is used up first and so limits the amount of product",
      "Ionic equation — an equation showing only the species that change during a reaction",
    ],
    misconceptions: [
      "Atom economy and percentage yield are different: yield compares what you actually got with what you could have got, atom economy compares the mass of desired product with the mass of all products.",
      "A high yield does not mean a high atom economy — an inefficient reaction can still be run to completion.",
      "In an ionic equation, spectator ions are cancelled, but the equation must still balance for atoms and charge.",
    ],
    examTips: [
      "State the formula, substitute and give the answer as a percentage to 3 significant figures.",
      "For atom economy, the denominator is the total Mr of all reactants, not all products — they are equal by conservation of mass, but AQA marks the reactant version.",
      "Check unfamiliar equations for charge balance as well as atom balance.",
    ],
    notes: `## Balancing equations
Change only the coefficients, never the subscripts. Balance elements that appear once first, and leave hydrogen and oxygen until last.

### Worked example
C3H8 + 5O2 -> 3CO2 + 4H2O

Carbon 3, hydrogen 8, oxygen 10 on each side.

**Ionic equations** keep only the species that change:

Ag+(aq) + Cl-(aq) -> AgCl(s)

## Percentage yield
%% yield = (actual mass of product / theoretical mass of product) x 100

### Worked example
2. of g of magnesium is burned in excess oxygen. The equation is 2Mg + O2 -> 2MgO.

Moles Mg = 2.40 / 24.3 = 0.0988 mol, so theoretical moles MgO = 0.0988 mol, mass = 0.0988 x 40.3 = 3.98 g.

If 2.80 g is collected, percentage yield = (2.80 / 3.20) x 100 = **87.5%**.

Reasons yields are below 100%: side reactions, incomplete reaction, product lost in transfer, impurities.

## Atom economy
Percentage atom economy = (Mr of desired product / sum of Mr of all reactants) x 100

### Worked example
C2H5OH + CH3COOH -> CH3COOC2H5 + H2O

Mr: ethanol 46, ethanoic acid 60, ester 88. Total reactants = 106.

Atom economy = (88 / 106) x 100 = **83.0%**

By contrast, a substitution reaction that produces a large by-product can have an atom economy well under 50%, because most of the reactant mass leaves as waste.

## Why atom economy matters
- **Economic** — by-products must be separated and sold or disposed of, so waste costs money.
- **Environmental** — less waste means fewer emissions and less energy for separation.
- **Ethical and social** — efficient processes conserve finite raw materials and reduce the environmental burden on the communities near a plant.

## Ionic equations
For reactions in solution, cancel spectator ions.

2Na+ + CO3^2- + 2H+ + 2Cl- -> 2Na+ + 2Cl- + H2O + CO2

becomes:

CO3^2- + 2H+ -> H2O + CO2`,
    cards: [
      {
        front: "State the formula for percentage atom economy.",
        back: "(Mr of desired product / total Mr of all reactants) x 100",
        difficulty: "easy",
      },
      {
        front: "Give two reasons why a percentage yield may be below 100%.",
        back: "Side reactions producing unwanted products, incomplete reaction, or loss of product during transfer and purification.",
        difficulty: "easy",
      },
      {
        front: "Why does industry want a high atom economy?",
        back: "Less raw material is wasted, so fewer raw materials are used, less waste must be disposed of, and the process is more sustainable and cheaper.",
        difficulty: "medium",
      },
      {
        front: "What is a spectator ion?",
        back: "An ion that is unchanged on both sides of a reaction and is cancelled when writing the ionic equation.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        prompt:
          "Ethyl ethanoate is made by reacting ethanol with ethanoic acid: C2H5OH + CH3COOH -> CH3COOC2H5 + H2O. Using the relative atomic masses, calculate the percentage atom economy of ethyl ethanoate. Give your answer to 3 significant figures.",
        answer: "83.0%",
        explanation:
          "Mr of ethyl ethanoate = 88. Mr of ethanol = 46 and ethanoic acid = 60, total reactants = 106. Atom economy = (88/106) x 100 = 83.0%.",
        markPoints: ["Mr of product = 88", "Total Mr of reactants = 106", "(88/106) x 100 = 83.0%"],
        marks: 3,
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "A company making a pharmaceutical intermediate has a 95% yield but an atom economy of 12%. Explain why a process with such a high yield can still be considered inefficient, and suggest one way the company could improve its atom economy.",
        answer:
          "Yield only shows how much of the theoretical product was recovered. A low atom economy means most of the mass of the reactants ends up in by-products rather than the desired product, so raw materials are wasted and a large volume of waste must be separated and disposed of. The company could use a different route such as a catalytic addition reaction, where the atoms of the reactants all appear in the product.",
        explanation:
          "The distinction is between efficiency of the conversion (yield) and efficiency of atom usage (atom economy).",
        markPoints: [
          "Yield only measures how much of the theoretical product is obtained",
          "Low atom economy means most reactant mass becomes waste",
          "Waste means cost of raw materials and disposal, plus environmental harm",
          "Use a route with fewer by-products, such as a catalytic addition",
        ],
        marks: 4,
        ao: "AO3",
      },
    ],
  },
];