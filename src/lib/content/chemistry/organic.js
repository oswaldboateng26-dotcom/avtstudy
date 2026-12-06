// AQA A Level Chemistry 7405 — 3.3.1 to 3.3.6 Organic chemistry (AS content).
// Written for this platform from the AQA 7405 specification. All questions are
// original practice material, not AQA past-paper questions.

export const organic = [
  {
    ref: "3.3.1",
    title: "Introduction to organic chemistry",
    minutes: 40,
    summary:
      "Formulae and IUPAC naming, structural isomerism, and the language of mechanisms: curly arrows, bond fission, electrophiles and nucleophiles.",
    objectives: [
      "Write empirical, molecular, general, structural, displayed and skeletal formulae",
      "Name organic compounds using IUPAC rules",
      "Identify chain, position and functional group isomers",
      "Use curly arrows to show the movement of electron pairs",
      "Classify reactions as addition, substitution or elimination",
    ],
    keyTerms: [
      "Homologous series — a family of compounds with the same general formula and similar chemical properties, differing by CH2",
      "Structural isomer — compounds with the same molecular formula but different structural formulae",
      "Homolytic fission — bond breaking in which each atom takes one electron, forming two radicals",
      "Heterolytic fission — bond breaking in which one atom takes both electrons, forming a cation and an anion",
      "Electrophile — an electron-pair acceptor",
      "Nucleophile — an electron-pair donor",
    ],
    misconceptions: [
      "A curly arrow shows the movement of a pair of electrons, not a single electron or an atom.",
      "Structural isomers have the same molecular formula but different structural formulae — not different molecular formulae.",
      "Radicals have an unpaired electron and are formed by homolytic fission, not heterolytic fission.",
    ],
    examTips: [
      "When naming, find the longest chain containing the functional group, then number to give the functional group the lowest number.",
      "In mechanisms, draw the curly arrow from a lone pair or a bond to the atom that accepts it.",
      "Say 'pair of electrons' in curly arrow explanations — it is often a specific mark.",
    ],
    notes: `## Formulae
- **Empirical** — simplest whole-number ratio of atoms.
- **Molecular** — actual number of each atom.
- **General** — e.g. CnH2n+2 for alkanes.
- **Structural** — shows which atoms are joined, e.g. CH3CH2OH.
- **Displayed** — every bond drawn.
- **Skeletal** — lines only, with carbon atoms at the ends and vertices.

## Nomenclature
1. Find the **longest carbon chain** that contains the functional group.
2. Number the chain so the functional group gets the **lowest possible number**.
3. Name substituents with their position, using di-, tri- where needed.
4. Put substituents in alphabetical order.

Example: CH3CH(CH3)CH2OH is **2-methylpropan-1-ol**.

## Isomerism
**Structural isomers** have the same molecular formula but different structural formulae:

- **Chain isomers** — different branching, e.g. butane and 2-methylpropane.
- **Position isomers** — the functional group is in a different place, e.g. propan-1-ol and propan-2-ol.
- **Functional group isomers** — different functional groups, e.g. propanal and propanone.

## Mechanisms
Organic mechanisms are shown with **curly arrows** that start at a lone pair or a bond and point to where the electrons go.

**Bond fission:**
- **Homolytic** — one electron to each atom, giving two radicals. Favoured by UV light and non-polar bonds.
- **Heterolytic** — both electrons to one atom, giving ions. Favoured in polar bonds.

**Species:**
- **Electrophiles** accept an electron pair (positive ions, polar molecules such as HBr).
- **Nucleophiles** donate an electron pair (OH-, CN-, NH3, H2O).
- **Radicals** have an unpaired electron.

**Reaction types:**
- **Addition** — two reactants join into one product.
- **Substitution** — one group is replaced by another.
- **Elimination** — a small molecule is removed, forming a double bond.`,
    cards: [
      {
        front: "What is a structural isomer?",
        back: "A compound with the same molecular formula as another but a different structural formula.",
        difficulty: "easy",
      },
      {
        front: "What does a curly arrow show in a mechanism?",
        back: "The movement of a pair of electrons, from a lone pair or a bond to where the new bond forms.",
        difficulty: "easy",
      },
      {
        front: "Define electrophile and nucleophile.",
        back: "An electrophile accepts a pair of electrons; a nucleophile donates a pair of electrons.",
        difficulty: "easy",
      },
      {
        front: "What is the difference between homolytic and heterolytic fission?",
        back: "Homolytic fission gives one electron to each atom, forming radicals; heterolytic fission gives both electrons to one atom, forming ions.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "short_answer",
        difficulty: "medium",
        prompt:
          "Name the compound CH3CH2CH(CH3)CH2Cl and state its molecular formula.",
        answer: "1-chloro-2-methylbutane, C5H11Cl",
        explanation:
          "The longest chain containing the chlorine is four carbons, numbered from the end nearest chlorine, so chlorine is on C1 and the methyl group on C2.",
        markPoints: ["Longest chain of 4 carbons", "Chlorine on C1", "Methyl on C2", "C5H11Cl"],
        marks: 2,
        ao: "AO1",
      },
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Butane and 2-methylpropane are isomers. Identify the type of isomerism and explain why they are isomers.",
        answer:
          "They are chain isomers. Both have the molecular formula C4H10, but the carbon skeleton differs: butane has a straight chain of four carbons, while 2-methylpropane has a branched chain with three carbons in the longest chain and a methyl branch.",
        explanation:
          "Same molecular formula, different structural formula, and the difference is in the chain.",
        markPoints: ["Same molecular formula C4H10", "Different structural formula", "Chain isomerism"],
        marks: 2,
        ao: "AO1",
      },
    ],
  },
  {
    ref: "3.3.2",
    title: "Alkanes",
    minutes: 40,
    summary:
      "Fractional distillation and cracking, complete and incomplete combustion, the free radical substitution mechanism, and the environmental problems caused by burning fuels.",
    objectives: [
      "Describe fractional distillation and cracking of crude oil",
      "Write equations for complete and incomplete combustion",
      "Describe the mechanism of free radical substitution of alkanes by halogens",
      "Explain the limitations of radical substitution",
      "Describe the pollutants formed when fuels burn",
    ],
    keyTerms: [
      "Cracking — breaking long-chain alkanes into shorter, more useful alkanes and alkenes",
      "Free radical — a species with an unpaired electron",
      "Initiation — the step in a radical mechanism in which radicals are first formed, usually by UV light",
      "Propagation — the steps in which a radical reacts to form a product and a new radical",
      "Termination — the step in which two radicals combine and the chain ends",
    ],
    misconceptions: [
      "Cracking produces alkenes as well as shorter alkanes, which is why it is used to make feedstock for polymerisation.",
      "Radical substitution is not clean: further substitution gives a mixture of products, and reaction can occur at any hydrogen.",
      "Incomplete combustion produces carbon monoxide and carbon, not just less carbon dioxide.",
    ],
    examTips: [
      "In radical mechanisms, always label initiation, propagation and termination, and show the dot on every radical.",
      "For environmental questions, name the pollutant, its source and its effect — CO, NOx, SO2 and particulates all differ.",
    ],
    notes: `## Crude oil
Crude oil is separated by **fractional distillation**, because the fractions have different boiling points, which depend on chain length: longer chains have stronger induced dipole-dipole forces.

**Cracking** breaks longer chains into shorter alkanes and alkenes, using heat with a catalyst (catalytic cracking) or steam at high temperature (thermal cracking).

C16H34 -> C8H18 + 2C4H8

## Combustion
**Complete:** CH4 + 2O2 -> CO2 + 2H2O

**Incomplete:** CH4 + 1.5O2 -> CO + 2H2O, or carbon (soot) may form.

## Free radical substitution
Methane and chlorine react in UV light:

**Initiation**
Cl2 -> 2Cl•

**Propagation**
Cl- + CH4 -> CH3- + HCl
CH3- + Cl2 -> CH3Cl + Cl-

**Termination**
Cl- + Cl- -> Cl2, CH3- + Cl- -> CH3Cl, CH3- + CH3- -> C2H6

### Limitations
- Further substitution gives CH2Cl2, CHCl3 and CCl4 as well as CH3Cl.
- Substitution can occur at any hydrogen, so a mixture of isomers forms with larger alkanes.
- The product is therefore impure and hard to control.

## Pollution from burning fuels
- **Carbon monoxide** — incomplete combustion, toxic because it binds to haemoglobin.
- **Carbon particulates** — incomplete combustion, cause respiratory problems and smog.
- **Sulfur dioxide** — from sulfur impurities in fossil fuels, causing acid rain.
- **Nitrogen oxides** — formed when nitrogen and oxygen in the air react at the high temperature inside engines; they contribute to photochemical smog and acid rain.`,
    cards: [
      {
        front: "Why does cracking produce alkenes?",
        back: "Cracking breaks long chains into shorter alkanes and alkenes, and the alkenes are valuable feedstock for making polymers.",
        difficulty: "easy",
      },
      {
        front: "What are the three stages of a free radical substitution mechanism?",
        back: "Initiation (radicals formed by UV), propagation (radical reacts to give a product and a new radical), termination (two radicals combine).",
        difficulty: "easy",
      },
      {
        front: "Give two limitations of radical substitution for making a specific halogenoalkane.",
        back: "Further substitution gives a mixture of products, and substitution can occur at different hydrogen atoms giving isomers.",
        difficulty: "medium",
      },
      {
        front: "Write the equation for the complete combustion of methane.",
        back: "CH4 + 2O2 -> CO2 + 2H2O",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "short_answer",
        difficulty: "hard",
        prompt:
          "Chlorine reacts with ethane in the presence of UV light. Write the two propagation steps of the mechanism.",
        answer:
          "C2H6 + Cl- -> C2H5- + HCl; C2H5- + Cl2 -> C2H5Cl + Cl-",
        explanation:
          "A chlorine radical abstracts a hydrogen atom from ethane to give an ethyl radical and HCl. The ethyl radical then reacts with a chlorine molecule to give chloroethane and regenerate a chlorine radical.",
        markPoints: [
          "Chlorine radical abstracts hydrogen from ethane forming HCl",
          "Ethyl radical reacts with Cl2 to form chloroethane",
          "Chlorine radical regenerated",
          "Correct radical dots shown",
        ],
        marks: 4,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.3.3",
    title: "Halogenoalkanes",
    minutes: 40,
    summary:
      "Nucleophilic substitution with hydroxide, cyanide and ammonia, elimination with ethanolic hydroxide, the effect of structure on rate, and the environmental role of CFCs.",
    objectives: [
      "Describe nucleophilic substitution of halogenoalkanes",
      "Write equations for reaction with aqueous hydroxide, cyanide and ammonia",
      "Describe elimination to form an alkene",
      "Explain why tertiary halogenoalkanes react fastest by the SN1 mechanism",
      "Explain how CFCs damage the ozone layer",
    ],
    keyTerms: [
      "Nucleophilic substitution — a reaction in which a nucleophile donates an electron pair and replaces a leaving group",
      "Elimination — removal of a small molecule from adjacent carbon atoms to form a double bond",
      "Hydrolysis — reaction with water or aqueous hydroxide in which the halogen is replaced by OH",
    ],
    misconceptions: [
      "Aqueous conditions with warm hydroxide give substitution (an alcohol); ethanolic conditions with hot hydroxide give elimination (an alkene).",
      "The carbon-halogen bond polarity explains why the carbon is attacked by a nucleophile, not why the rate differs between primary and tertiary.",
      "CFCs are broken down by UV light in the stratosphere to give chlorine radicals, which catalyse ozone destruction.",
    ],
    examTips: [
      "State conditions every time: aqueous or ethanolic, and warm or hot.",
      "In the mechanism, draw the curly arrow from the nucleophile to the partially positive carbon and from the C-X bond to the halogen.",
      "For rate comparisons, refer to the stability of the carbocation intermediate.",
    ],
    notes: `## Nucleophilic substitution
The carbon bonded to the halogen is electron-poor (delta positive), so a nucleophile attacks it and the halide ion leaves.

**With aqueous hydroxide** (warm):

CH3CH2Br + NaOH -> CH3CH2OH + NaBr

**With cyanide** (in ethanol, reflux):

CH3CH2Br + KCN -> CH3CH2CN + KBr

This extends the carbon chain by one carbon, which is useful in synthesis.

**With ammonia** (excess, sealed tube):

CH3CH2Br + 2NH3 -> CH3CH2NH2 + NH4Br

The amine produced can react further to give secondary and tertiary amines, so excess ammonia is used.

## Elimination
With **ethanolic** potassium hydroxide and heat, the halogenoalkane eliminates HX to give an alkene:

CH3CH2Br + KOH -> C2H4 + KBr + H2O

## Rate and structure
Tertiary halogenoalkanes hydrolyse fastest, primary slowest, because the tertiary carbocation intermediate is stabilised by the electron-releasing alkyl groups. The mechanism goes through a carbocation (SN1), so a more stable carbocation means a faster reaction.

## Environmental chemistry
Chlorofluorocarbons were used as refrigerants and propellants because they are unreactive and non-toxic. In the stratosphere, UV light breaks the C-Cl bond:

CFCl3 -> CFCl2- + Cl-

The chlorine radical then destroys ozone:

Cl- + O3 -> ClO- + O2
ClO- + O3 -> Cl- + 2O2

The chlorine radical is regenerated, so one molecule can destroy many thousands of ozone molecules. This led to the Montreal Protocol and the replacement of CFCs.`,
    cards: [
      {
        front: "What conditions give substitution rather than elimination of a halogenoalkane?",
        back: "Warm aqueous hydroxide, which replaces the halogen with OH to give an alcohol.",
        difficulty: "easy",
      },
      {
        front: "Why are tertiary halogenoalkanes hydrolysed faster than primary ones?",
        back: "The tertiary carbocation intermediate is stabilised by three electron-donating alkyl groups, so it forms more readily.",
        difficulty: "medium",
      },
      {
        front: "What reagents and conditions give an alkene from a halogenoalkane?",
        back: "Hot ethanolic potassium hydroxide (elimination).",
        difficulty: "easy",
      },
      {
        front: "How do CFCs damage the ozone layer?",
        back: "UV light breaks C-Cl bonds to give chlorine radicals, which catalyse the breakdown of ozone; one radical can destroy many ozone molecules.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "short_answer",
        difficulty: "medium",
        prompt:
          "1-bromopropane is warmed with aqueous sodium hydroxide. Name the organic product, name the mechanism and state the type of reaction.",
        answer: "Propan-1-ol, by nucleophilic substitution.",
        explanation:
          "The hydroxide ion acts as a nucleophile, attacking the delta positive carbon and displacing the bromide ion.",
        markPoints: ["Propan-1-ol", "Nucleophilic substitution", "Hydroxide ion acts as nucleophile"],
        marks: 2,
        ao: "AO1",
      },
      {
        type: "explain",
        difficulty: "hard",
        prompt:
          "1-iodobutane reacts faster than 1-chlorobutane with aqueous silver nitrate. Explain why.",
        answer:
          "The C-I bond is weaker than the C-Cl bond because the iodine atom is larger and the bond is longer, so less energy is needed to break it. The iodide ion is also a better leaving group, so hydrolysis is faster and the precipitate forms sooner.",
        explanation:
          "Bond enthalpy falls down the halogens as the bonding pair is further from the halogen nucleus and more shielded.",
        markPoints: [
          "C-I bond is weaker than C-I bond is longer / weaker",
          "Less energy needed to break the bond",
          "Iodide is a better leaving group",
        ],
        marks: 3,
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "hard",
        prompt:
          "1-bromobutane reacts with aqueous potassium hydroxide to form butan-1-ol. Explain the mechanism and state the conditions used.",
        answer:
          "Warm aqueous potassium hydroxide provides hydroxide ions, which are nucleophiles. The lone pair on the hydroxide ion attacks the electron-poor carbon bonded to bromine, forming a new C-O bond, while the C-Br bond breaks heterolytically and the bromide ion leaves. The product is butan-1-ol and potassium bromide.",
        explanation:
          "Conditions (aqueous, warm) distinguish this from elimination, which uses ethanolic hydroxide and heat.",
        markPoints: [
          "Aqueous hydroxide, warm",
          "Nucleophile attacks the delta positive carbon",
          "Curly arrow from OH- to carbon and from C-Br bond to Br",
          "Bromide ion leaves and butan-1-ol forms",
        ],
        marks: 4,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.3.4",
    title: "Alkenes",
    minutes: 45,
    summary:
      "The structure of the C=C bond, E-Z isomerism, electrophilic addition with hydrogen, bromine, hydrogen bromide and steam, Markovnikov's rule, and addition polymerisation.",
    objectives: [
      "Describe the bonding in alkenes and the shape around the C=C bond",
      "Explain E-Z isomerism",
      "Describe the mechanism of electrophilic addition",
      "Use Markovnikov's rule to predict the major product",
      "Describe addition polymerisation and the problems of waste polymers",
    ],
    keyTerms: [
      "Electrophilic addition — a reaction in which an electrophile adds across a double bond",
      "Markovnikov's rule — the major product is formed by adding hydrogen to the carbon with more hydrogen atoms already",
      "Carbocation — a positive ion with a positively charged carbon atom",
      "Addition polymerisation — joining many alkene molecules into a long chain without losing any atoms",
    ],
    misconceptions: [
      "The pi bond is the weaker part of the double bond and is what breaks in addition reactions.",
      "E-Z isomerism requires restricted rotation (the double bond) and two different groups on each carbon.",
      "Markovnikov's rule follows from carbocation stability: the more substituted carbocation is more stable, so the major product forms through it.",
    ],
    examTips: [
      "In electrophilic addition mechanisms, show the dipole on the attacking molecule and the curly arrow to the pi bond.",
      "For Markovnikov, name the major product and say the more stable carbocation is formed.",
      "For polymers, draw the repeat unit with the double bond opened and continuation bonds on the two carbons that were double-bonded.",
    ],
    notes: `## Structure
Alkenes contain a C=C double bond: one sigma bond and one pi bond. The pi electrons are exposed above and below the plane, so alkenes attract electrophiles.

## E-Z isomerism
Occurs when each carbon of the double bond carries two different groups and rotation is restricted. Priority is given by atomic number, so the higher-priority group on each carbon decides the label.

## Electrophilic addition
**With hydrogen bromide:**
CH2=CH2 + HBr -> CH3CH2Br

Mechanism: the pi bond repels electrons in HBr, giving H+ and Br-. H+ adds to form a carbocation, then Br- attacks it.

**With bromine:** decolourises bromine water from orange to colourless — the standard test for a C=C.

**With hydrogen and a nickel catalyst:** gives an alkane.

**With steam and a phosphoric acid catalyst:** gives an alcohol.

## Markovnikov's rule
When HX adds to an unsymmetrical alkene, the hydrogen adds to the carbon with more hydrogens, so the halogen ends up on the more substituted carbon. This happens because the more substituted carbocation is more stable, as alkyl groups donate electron density.

Propene + HBr gives mainly **2-bromopropane**.

## Addition polymerisation
Many alkene monomers join with no other product:

nCH2=CH2 -> (-CH2-CH2-)n

The repeat unit has the same atoms as the monomer with the double bond opened.

## Uses and disposal
Polymers are unreactive and non-biodegradable, which makes them useful but creates waste. Burning can release toxic gases; recycling and feedstock recycling are alternatives.`,
    cards: [
      {
        front: "What is the test for an alkene?",
        back: "Shake with bromine water; the orange colour is decolourised.",
        difficulty: "easy",
      },
      {
        front: "State Markovnikov's rule.",
        back: "When HX adds to an unsymmetrical alkene, the hydrogen adds to the carbon with more hydrogen atoms, giving the more stable carbocation.",
        difficulty: "medium",
      },
      {
        front: "Why do alkenes attract electrophiles?",
        back: "The pi bond has exposed electron density above and below the plane, so it attracts electron-deficient species.",
        difficulty: "medium",
      },
      {
        front: "What conditions are used to convert ethene to ethanol industrially?",
        back: "Steam with a phosphoric acid catalyst at high temperature and pressure.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "hard",
        prompt:
          "Propene reacts with hydrogen bromide to give mainly 2-bromopropane. Explain this using the mechanism of electrophilic addition.",
        answer:
          "H+ from HBr adds to the double bond to give a carbocation. Addition to C1 gives a secondary carbocation, which is more stable than the primary carbocation formed by adding to C2, because the two alkyl groups donate electron density. The more stable carbocation forms preferentially, so bromide ion attacks it, giving 2-bromopropane as the major product.",
        explanation:
          "Markovnikov's rule is a consequence of carbocation stability, not a rule to memorise separately.",
        markPoints: [
          "H+ adds to form a carbocation",
          "More stable carbocation is the secondary one",
          "Alkyl groups donate electron density and stabilise the ion",
          "Br- attacks the carbocation giving 2-bromopropane",
        ],
        marks: 4,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.3.5",
    title: "Alcohols",
    minutes: 40,
    summary:
      "Classification of alcohols, production by hydration and fermentation, oxidation with acidified dichromate, dehydration, esterification, and the uses of ethanol as a fuel.",
    objectives: [
      "Classify alcohols as primary, secondary or tertiary",
      "Describe the production of ethanol by fermentation and by hydration of ethene",
      "Describe oxidation, dehydration and esterification reactions of alcohols",
      "Describe the test for an alcohol using acidified potassium dichromate(VI)",
      "Evaluate the use of ethanol as a fuel",
    ],
    keyTerms: [
      "Primary alcohol — the carbon bearing OH is bonded to one other carbon",
      "Oxidising agent — a reagent that removes hydrogen or adds oxygen; acidified potassium dichromate(VI) is used here",
      "Esterification — reaction of an alcohol with a carboxylic acid or acid anhydride to give an ester",
      "Dehydration — removal of water from an alcohol to form an alkene",
    ],
    misconceptions: [
      "Primary alcohols distil to an aldehyde and reflux to a carboxylic acid; secondary alcohols oxidise to ketones; tertiary alcohols are not easily oxidised.",
      "The colour change is orange to green, because dichromate(VI) is reduced to chromium(III).",
      "Fermentation requires anaerobic conditions; oxygen would allow ethanoic acid to form.",
    ],
    examTips: [
      "State the distillation or reflux condition explicitly — it decides the product.",
      "For esterification, name the ester from the alcohol first then the acid (e.g. ethyl ethanoate).",
      "When writing dehydration, use concentrated sulfuric acid or hot aluminium oxide and name the alkene formed.",
    ],
    notes: `## Production
**Hydration of ethene** — steam with a phosphoric acid catalyst:

CH2=CH2 + H2O -> CH3CH2OH

**Fermentation** — glucose with yeast at around 30 degrees C under anaerobic conditions:

C6H12O6 -> 2C2H5OH + 2CO2

Fermentation uses renewable resources and runs at low temperature, but produces a dilute solution that must be distilled and is batch, not continuous.

## Reactions
**Combustion** — alcohols burn to CO2 and H2O, releasing energy.

**Oxidation** with acidified potassium dichromate(VI):
- **Primary** alcohol, distilled -> aldehyde; refluxed -> carboxylic acid.
- **Secondary** alcohol -> ketone.
- **Tertiary** alcohol -> not oxidised under these conditions.

The dichromate colour changes from **orange to green**.

**Dehydration** with concentrated sulfuric acid or hot aluminium oxide -> alkene.

**Esterification** with a carboxylic acid and an acid catalyst, or more quickly with an acid anhydride:

CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O

## Ethanol as a fuel
Ethanol can be blended with petrol. It is renewable and burns more cleanly than petrol in terms of particulates, but it has a lower energy density, and producing it from crops raises land-use questions.

## Required practical: oxidation of alcohols
Warm the alcohol with acidified potassium dichromate(VI) and observe the colour change. Distilling as the product forms isolates the aldehyde before it can be oxidised further.`,
    cards: [
      {
        front: "What colour change is seen when an alcohol is oxidised by acidified dichromate(VI)?",
        back: "Orange to green.",
        difficulty: "easy",
      },
      {
        front: "What product forms when a secondary alcohol is oxidized?",
        back: "A ketone.",
        difficulty: "easy",
      },
      {
        front: "How do you obtain a carboxylic acid rather than an aldehyde from a primary alcohol?",
        back: "Reflux with excess acidified dichromate(VI) instead of distilling the product as it forms.",
        difficulty: "medium",
      },
      {
        front: "Write the equation for the fermentation of glucose.",
        back: "C6H12O6 -> 2C2H5OH + 2CO2",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        prompt:
          "Propan-1-ol and propan-2-ol are both oxidised by acidified potassium dichromate(VI), but they give different products. Identify each product and explain how the observations differ.",
        answer:
          "Propan-1-ol is a primary alcohol and is oxidised first to propanal, and on reflux to propanoic acid. Propan-2-ol is a secondary alcohol and is oxidised to propanone. In both cases the dichromate changes from orange to green; the difference is in the product, which can be identified by testing with In Tollens' reagent or by infrared spectroscopy.",
        explanation:
          "The colour change is the same for both, so the distinction must come from identifying the product.",
        markPoints: [
          "Primary alcohol gives an aldehyde or carboxylic acid",
          "Secondary alcohol gives a ketone",
          "Orange dichromate turns green in both cases",
        ],
        marks: 3,
        ao: "AO2",
      },
    ],
  },
  {
    ref: "3.3.6",
    title: "Organic analysis",
    minutes: 40,
    summary:
      "Test-tube tests to identify functional groups, infrared spectroscopy absorptions, and mass spectrometry including the molecular ion and fragmentation.",
    objectives: [
      "Describe test-tube tests for alkenes, alcohols, aldehydes, ketones and carboxylic acids",
      "Use infrared absorption data to identify functional groups",
      "Interpret a mass spectrum to find the molecular mass and identify fragments",
    ],
    keyTerms: [
      "Infrared spectroscopy — a technique that identifies bonds by the wavelengths of infrared radiation they absorb",
      "Molecular ion — the ion formed when a molecule loses one electron, giving the peak at the highest m/z in the molecular ion cluster",
      "Fragmentation — breaking of a molecular ion into smaller ions, producing the other peaks in a mass spectrum",
    ],
    misconceptions: [
      "The molecular ion peak is not always the tallest peak; the base peak is the most abundant fragment.",
      "The fingerprint region is used for matching against a database, not for assigning individual bonds.",
      "Bromine water decolourises with alkenes, but it also reacts with phenols and some other unsaturated compounds, so it is a test for unsaturation rather than proof of a particular molecule.",
    ],
    examTips: [
      "Quote the wavenumber range with the bond in IR answers.",
      "For mass spectra, identify the molecular ion first, then work out the mass of the fragment lost (Mr minus m/z).",
      "Give the observation and the conclusion for every test-tube test.",
    ],
    notes: `## Test-tube tests
| Test | Observation | Conclusion |
|---|---|---|
| Bromine water | Orange to colourless | C=C present |
| Acidified dichromate(VI), warm | Orange to green | Primary or secondary alcohol |
| Sodium carbonate | Effervescence (CO2) | Carboxylic acid |
| Tollens reagent | Silver mirror | Aldehyde |
| Fehling's solution | Blue to red precipitate | Aldehyde |
| 2,4-DNP | Orange precipitate | Aldehyde or ketone |

## Infrared spectroscopy
Bonds absorb specific infrared frequencies, which correspond to specific bond vibrations. Absorptions are quoted as wavenumbers in cm-1.

| Bond | Absorption (cm-1) |
|---|---|
| O-H (alcohol, broad) | 3200-3600 |
| O-H (carboxylic acid, very broad) | 2500-3300 |
| N-H | 3300-3500 |
| C-H | 2850-3100 |
| C=O | 1680-1750 |
| C=C | 1620-1680 |

An **aldehyde** shows a C=O and a C-H stretch near 2700-2800; a **ketone** shows C=O without that C-H. A **broad carbon dioxide** C=O in the 1680-1750 range plus a broad O-H around 2500-3300 indicates a carboxylic acid.

## Mass spectrometry
The molecular ion peak gives Mr. Other peaks come from fragmentation, which can be used to identify parts of the structure.

For example, ethanol (Mr 46) shows a molecular ion at m/z 46 and a fragment at m/z 31 from loss of CH3, corresponding to CH2OH+.

## Why both techniques?
Infrared identifies which functional groups are present; mass spectrometry gives the molecular mass and structural clues. Together they allow an unknown organic compound to be identified.`,
    cards: [
      {
        front: "What is the test for a carboxylic acid?",
        back: "Add sodium carbonate solution; effervescence of carbon dioxide turns limewater milky.",
        difficulty: "easy",
      },
      {
        front: "Which infrared absorption indicates an O-H bond in an alcohol?",
        back: "A broad absorption around 3200-3600 cm-1.",
        difficulty: "medium",
      },
      {
        front: "What does the molecular ion peak tell you?",
        back: "The relative molecular mass of the compound.",
        difficulty: "easy",
      },
      {
        front: "What is the base peak in a mass spectrum?",
        back: "The most abundant peak, which is not necessarily the molecular ion.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        prompt:
          "A compound of Mr 60 shows a broad infrared absorption at 3300 cm-1 and a sharp absorption at 1710 cm-1. It gives effervescence with sodium carbonate. Identify the functional group present and suggest a structure.",
        answer:
          "The broad absorption at 3300 cm-1 indicates an O-H bond and the sharp absorption at 1710 cm-1 indicates C=O. Together with the reaction with sodium carbonate, this identifies a carboxylic acid. With Mr = 60, the structure is ethanoic acid, CH3COOH.",
        explanation:
          "The combination of O-H and C=O absorptions with effervescence on carbonate is diagnostic of a carboxylic acid; Mr 60 fits CH3COOH.",
        markPoints: [
          "3300 cm-1 is a broad O-H absorption",
          "1710 cm-1 is a C=O absorption",
          "Effervescence with carbonate confirms a carboxylic acid",
          "Ethanoic acid, CH3COOH",
        ],
        marks: 3,
        ao: "AO3",
      },
    ],
  },
];