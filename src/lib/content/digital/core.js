/**
 * Generation 2 Digital T Level — shared core component.
 *
 * The core component is common to all three Pearson Digital T Levels (Digital
 * Software Development 610/5801/4, Digital Data Analytics 610/5800/2, Digital
 * Support and Security 610/5799/X), all at specification Version 1.1 (August
 * 2026), first teaching September 2025. The specification lists the core topics
 * as: problem solving, introduction to programming, emerging issues, legislation
 * and regulatory requirements, business context, digital environments, security.
 *
 * Core weighting: Core Paper 1 = 30% of the core, Core Paper 2 = 30% of the
 * core, employer-set project = 40% of the core; the core is 50% of the whole
 * qualification. Platform-written revision content, not specification wording.
 */
export const digitalCore = [
  {
    component: "Core component — examined content",
    ref: "Core 1 — Problem solving",
    title: "Problem solving and computational thinking",
    summary:
      "How to break a messy problem into something a computer can solve: decomposition, abstraction, pattern recognition, algorithms, requirements and the tools used to express them.",
    minutes: 45,
    objectives: [
      "Apply decomposition, abstraction and pattern recognition to a problem",
      "Write requirements and acceptance criteria that can be tested",
      "Express an algorithm as pseudocode and as a flowchart",
      "Compare algorithm efficiency using simple time complexity",
      "Describe a structured approach to debugging",
    ],
    keyTerms: [
      "Decomposition",
      "Abstraction",
      "Pattern recognition",
      "Algorithm",
      "Pseudocode",
      "Flowchart",
      "Requirement",
      "Acceptance criteria",
      "Edge case",
      "Time complexity",
      "Debugging",
    ],
    notes: `## Computational thinking

**Decomposition** breaks a problem into smaller parts that can be solved separately — a booking system becomes search, availability, payment and confirmation. Each part can then be built and tested on its own.

**Abstraction** removes detail that does not matter for the task. A map does not show every tree; a customer record does not need the customer's shoe size. Good abstraction keeps what the solution needs and discards the rest, which makes the problem smaller without losing accuracy.

**Pattern recognition** spots that the same shape recurs — every "list of things with a search box" behaves the same way — so a solution can be reused rather than reinvented.

## Requirements and acceptance criteria

A **requirement** states what the system must do: the user must be able to reset a password by email. A good requirement is specific, testable and free of solution detail — "must use SMTP" is a design decision, not a requirement.

**Acceptance criteria** define when the requirement is met: a reset link is emailed within 60 seconds and expires after 30 minutes. If you cannot write a test for it, it is not an acceptance criterion.

Distinguish **functional** requirements (what it does) from **non-functional** ones (how well: performance, security, accessibility, availability). Most failed projects fail on the non-functional ones.

## Algorithms

An **algorithm** is a finite, ordered set of unambiguous steps that solves a problem. Express it as **pseudocode** (structured English with IF, WHILE, FOR) or as a **flowchart** (start and end terminators, process rectangles, decision diamonds, input and output parallelograms).

Worked example — find the largest number in a list:
1. Set largest to the first item.
2. For each remaining item: if it is greater than largest, set largest to it.
3. Return largest.

Trace it by hand with the list 4, 9, 2: largest = 4; 9 > 4 so largest = 9; 2 is not greater, so largest stays 9. The answer is 9. Always test with an empty list and a single item — those are **edge cases**.

## Efficiency

Linear search checks each item in turn: on 1,000 items it may take 1,000 comparisons — O(n). Binary search halves the search space each time and needs about 10 comparisons for 1,000 items — O(log n) — but only works on sorted data. Choosing the right algorithm matters more as data grows.

## Debugging

1. Reproduce the fault reliably.
2. Read the error message and the stack trace properly.
3. Narrow the location — print or inspect values, comment out sections, use a breakpoint.
4. Form one hypothesis at a time and test it.
5. Fix the cause, not the symptom.
6. Add a test that would have caught it.

Rubber-ducking — explaining the code aloud — works because it forces you to read what is written rather than what you meant.`,
    misconceptions: [
      "Thinking abstraction means dumbing down; it means removing irrelevant detail while keeping behaviour.",
      "Writing requirements as solutions (use a database) instead of needs.",
      "Assuming a program that works on one input is correct — test edge cases and invalid data.",
      "Confusing a syntax error (the code will not run) with a logic error (it runs and gives the wrong answer).",
    ],
    examTips: [
      "For a decomposition question, name the sub-problems and say what each produces.",
      "In pseudocode, keep to standard constructs and indent consistently — examiners mark structure as well as logic.",
      "When asked to evaluate an algorithm, compare it with an alternative and refer to data size.",
    ],
    assessmentObjectives: ["AO1", "AO2"],
    cards: [
      {
        front: "Define decomposition.",
        back: "Breaking a complex problem into smaller, manageable sub-problems that can be solved and tested separately.",
        difficulty: "easy",
      },
      {
        front: "What is the difference between a functional and a non-functional requirement?",
        back: "Functional: what the system does. Non-functional: how well it does it — performance, security, accessibility, availability.",
        difficulty: "easy",
      },
      {
        front: "Why is binary search faster than linear search?",
        back: "It halves the remaining data on each comparison, giving O(log n) rather than O(n), but it requires the data to be sorted.",
        difficulty: "medium",
      },
      {
        front: "Give two edge cases to test when searching a list.",
        back: "An empty list and a list with a single item (also: the item is first, the item is last, the item is absent, duplicate values).",
        difficulty: "medium",
      },
      {
        front: "Distinguish a syntax error from a logic error.",
        back: "A syntax error breaks the rules of the language so the program will not run; a logic error runs but produces the wrong result.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        marks: 5,
        prompt:
          "A college wants a system that lets students book a study room. Write two functional requirements and one non-functional requirement, and give an acceptance criterion for one of the functional requirements.",
        answer:
          "Functional: a student can search for free rooms by date and time; a student can cancel a booking up to one hour before it starts. Non-functional: the search must return results within two seconds for up to 500 concurrent users. Acceptance criterion for the first: given a date and time with at least one free room, the search returns that room with its capacity and location within two seconds.",
        markPoints: [
          "Two clear functional requirements",
          "One non-functional requirement",
          "Acceptance criterion that is measurable and testable",
          "Requirement stated as a need, not a solution",
          "Acceptance criterion tied to the requirement",
        ],
        explanation: "Marks come from testability: a requirement you cannot check is not a requirement.",
        ao: "AO2",
      },
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt: "Explain how decomposition and abstraction would help a team build a fitness tracking app.",
        answer:
          "Decomposition splits the app into parts that can be built and tested independently — activity capture, data storage, progress charts, notifications — so different developers can work in parallel and a fault can be isolated. Abstraction keeps each part focused: the chart component needs a list of dates and values, not the raw sensor data, so it can be built and tested before the sensor code is finished. Together they reduce complexity and allow work to progress without every part being complete.",
        markPoints: [
          "Decomposition into named parts",
          "Benefit: parallel work and isolated faults",
          "Abstraction removing irrelevant detail",
          "Benefit: components can be built and tested independently",
        ],
        explanation: "Name the technique, then the concrete benefit to this team.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 2 — Introduction to programming",
    title: "Introduction to programming",
    summary:
      "The constructs every program is built from — variables, selection, iteration, functions and data structures — plus how to write code someone else can read.",
    minutes: 50,
    objectives: [
      "Declare and use variables of appropriate data types",
      "Write selection and iteration using the correct constructs",
      "Define and call functions, explaining parameters and return values",
      "Use lists and dictionaries to store related data",
      "Explain the purpose of comments, naming conventions and validation",
    ],
    keyTerms: [
      "Variable",
      "Data type",
      "Integer",
      "Float",
      "String",
      "Boolean",
      "Selection",
      "Iteration",
      "Function",
      "Parameter",
      "Return value",
      "List",
      "Dictionary",
      "Scope",
      "Validation",
    ],
    notes: `## Variables and types

A **variable** is a named store for a value. The **data type** determines what can be done with it: integer (whole number), float (decimal), string (text), boolean (true or false), and structures built from them.

Choosing the wrong type causes real bugs: a price stored as an integer loses pence; a postcode stored as a number loses the leading zero; comparing the text "10" with the number 10 fails in some languages because one is text.

## Selection

IF the condition is true, do this; ELSE do that. Use ELIF for multiple branches. Conditions combine with AND, OR and NOT.

Worked example — a grading rule:
IF mark >= 80 THEN grade = "Distinction"
ELIF mark >= 60 THEN grade = "Merit"
ELIF mark >= 40 THEN grade = "Pass"
ELSE grade = "Unclassified"

Order matters: check the highest band first, or every mark above 40 becomes a Pass.

## Iteration

- **Counted (FOR)** — repeat a known number of times.
- **Conditional (WHILE)** — repeat while a condition holds; the condition must eventually become false or the loop never ends.
- **FOR EACH** — visit every item in a collection.

A **nested loop** inside another multiplies the work: 100 items each checked against 100 items is 10,000 comparisons.

## Functions

A **function** is a named block that performs one job, takes **parameters** and may **return** a value. Functions make code reusable and testable, and they give a name to an intention.

**Scope** decides where a variable can be seen: a local variable exists only inside its function, a global one is visible everywhere. Prefer local — globals create hidden dependencies and are hard to test.

Worked example in Python:

def average(values):
    if not values:
        return 0
    return sum(values) / len(values)

The guard clause handles the empty list, which would otherwise divide by zero.

## Data structures

- **List or array** — ordered collection, accessed by index from 0, so scores[0] is the first item.
- **Dictionary or map** — key and value pairs, accessed by key, so student["grade"] is clearer than student[3].
- **Set** — unique values only.

Choosing between them is a design decision: a list preserves order and allows duplicates; a dictionary gives fast lookup by a meaningful key.

## Writing readable code

Meaningful names (totalPrice, not tp), consistent indentation, one job per function, comments that explain why rather than what, and **validation** of input before it is used. A program that crashes on unexpected input is not finished.

## Testing as you write

Test the normal case, the boundaries (zero, the maximum, an empty list) and invalid input. Run the code often — small steps with immediate feedback beat writing 300 lines and hoping.`,
    misconceptions: [
      "Believing a variable's type never matters — it drives what operations are valid and what precision is kept.",
      "Putting the lowest condition first in a grading IF chain.",
      "Writing a WHILE loop whose condition never changes, causing an infinite loop.",
      "Using a global variable for convenience and then being unable to find where it changed.",
    ],
    examTips: [
      "In code questions, follow the language conventions shown in the specification appendix and keep indentation consistent.",
      "When asked to find an error, state the line, the type of error and the correction.",
      "For a write-a-function question, handle the empty or invalid case — it is usually worth a mark.",
    ],
    assessmentObjectives: ["AO1", "AO2"],
    cards: [
      {
        front: "Name four primitive data types and give an example of each.",
        back: "Integer (42), float (3.14), string (hello), boolean (True).",
        difficulty: "easy",
      },
      {
        front: "What is the difference between a parameter and a return value?",
        back: "A parameter is data passed into a function; a return value is data the function sends back to the caller.",
        difficulty: "easy",
      },
      {
        front: "Why must a WHILE loop's condition eventually become false?",
        back: "Otherwise the loop never ends and the program hangs — an infinite loop.",
        difficulty: "easy",
      },
      {
        front: "When would you choose a dictionary over a list?",
        back: "When each item is naturally identified by a key, so lookup by meaning is faster and clearer than by numeric position.",
        difficulty: "medium",
      },
      {
        front: "What is variable scope?",
        back: "The region of a program in which a variable can be accessed: local to a function, or global to the whole program.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 4,
        prompt:
          "Trace this pseudocode with the values 3, 7, 2, 9 and state the output.\n\nSET total = 0\nSET count = 0\nFOR each n in list\n  IF n > 4 THEN\n    total = total + n\n    count = count + 1\n  END IF\nEND FOR\nOUTPUT total / count",
        answer:
          "Only 7 and 9 are greater than 4, so total = 16 and count = 2. The output is 16 / 2 = 8. If the list contained no values above 4, the division would fail, so the code needs a guard for count = 0.",
        markPoints: [
          "Identifies 7 and 9 as the qualifying values",
          "total = 16",
          "count = 2",
          "Output 8",
          "Notes the division-by-zero risk",
        ],
        explanation: "Trace with a table of values; it prevents arithmetic slips and shows your working.",
        ao: "AO2",
      },
      {
        type: "apply",
        difficulty: "medium",
        marks: 5,
        prompt:
          "Write a function in a language of your choice that takes a list of exam marks and returns the number of marks that are a pass (40 or above). Include validation for an empty list.",
        answer:
          "def count_passes(marks):\n    if not marks:\n        return 0\n    passes = 0\n    for mark in marks:\n        if mark >= 40:\n            passes = passes + 1\n    return passes\n\nThe function checks for an empty list first, then iterates once, incrementing a counter for each qualifying mark and returning the total.",
        markPoints: [
          "Function defined with a parameter",
          "Guard for the empty list",
          "Iteration over the list",
          "Correct comparison (>= 40)",
          "Returns a value",
        ],
        explanation: "A guard clause plus a single loop is the cleanest solution; nested loops or globals lose clarity marks.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 3 — Emerging issues",
    title: "Emerging issues and technologies",
    summary:
      "The technologies reshaping the digital sector — AI, cloud, IoT, automation, extended reality — and the ethical, social and environmental questions they raise.",
    minutes: 40,
    objectives: [
      "Describe current and emerging digital technologies and their business uses",
      "Explain the ethical issues raised by AI and data-driven systems",
      "Explain the environmental impact of digital technology and how it can be reduced",
      "Discuss the effect of automation on employment and skills",
      "Explain the digital divide and its consequences",
    ],
    keyTerms: [
      "Artificial intelligence",
      "Machine learning",
      "Internet of Things",
      "Cloud computing",
      "Automation",
      "Extended reality",
      "Algorithmic bias",
      "Digital divide",
      "Sustainability",
      "Data ethics",
    ],
    notes: `## The technologies

**Artificial intelligence and machine learning** — systems that classify, predict or generate. Used for fraud detection, demand forecasting, chatbots and image recognition. Machine learning finds patterns in training data; the quality of the output depends entirely on the quality and representativeness of that data.

**Cloud computing** — computing delivered as a service over the internet: IaaS (infrastructure), PaaS (platform), SaaS (software). It converts capital cost into operating cost, scales on demand, and shifts responsibility for physical security to the provider while leaving the organisation accountable for its data.

**Internet of Things** — networked sensors and devices: smart meters, fleet trackers, medical monitors. Value comes from continuous data; risk comes from thousands of poorly secured endpoints.

**Automation and robotics** — rules-based software (RPA) and physical robots performing repeatable tasks. Reliable, tireless and poor at exceptions.

**Extended reality and spatial computing** — VR, AR and mixed reality for training, design review and remote assistance.

**Quantum computing** — still emerging; the significant risk is that it will break widely used public-key encryption, which is why organisations are already planning migration to post-quantum algorithms.

## Ethical issues

- **Algorithmic bias** — a model trained on biased history reproduces and scales that bias (recruitment tools that favour one demographic; risk scoring that penalises a postcode).
- **Transparency and explainability** — a decision that cannot be explained is hard to challenge, which matters in credit, health and employment.
- **Consent and surveillance** — collecting more data than needed, or using it for a purpose the person did not agree to.
- **Accountability** — when an automated system causes harm, a human and an organisation must still be answerable.
- **Deepfakes and synthetic media** — erode trust in evidence.

A practical test: who benefits, who is harmed, who decided, and can the decision be challenged?

## Environmental impact

Data centres consume electricity for power and cooling; devices consume rare materials and create e-waste. Practical responses: right-sizing cloud resources, switching off idle services, measuring energy per transaction, extending device life, refurbishing and recycling, and choosing providers with renewable commitments. Sustainability is now a procurement question, not a gesture.

## Employment and skills

Automation removes routine tasks faster than it removes whole jobs, changing what people do: less data entry, more exception handling, oversight and customer work. The people most affected are often those with the least access to retraining. Good practice is to plan the transition — redeployment, training, and designing roles around judgement rather than keystrokes.

## The digital divide

Access depends on connectivity, devices, affordability and skills. Services that assume a smartphone and reliable broadband exclude people, which is why public services must offer non-digital routes and accessible design.`,
    misconceptions: [
      "Assuming AI is objective because it is mathematical — it inherits the bias in its data and its design choices.",
      "Thinking moving to the cloud removes responsibility for security; the data controller stays accountable.",
      "Believing automation mainly threatens professional jobs; routine, rules-based work goes first.",
      "Treating sustainability as only about energy — device manufacture and disposal dominate the lifecycle impact.",
    ],
    examTips: [
      "For an ethical question, use a framework: benefit, harm, rights, accountability — then a judgement.",
      "Name a specific technology and a specific use; a vague statement that AI is changing things scores nothing.",
      "When asked to evaluate, give both sides and a supported conclusion.",
    ],
    assessmentObjectives: ["AO1", "AO3"],
    cards: [
      {
        front: "Define algorithmic bias.",
        back: "Systematic unfairness in a model's output caused by biased or unrepresentative training data or design choices, which scales that bias across every decision it makes.",
        difficulty: "medium",
      },
      {
        front: "Distinguish IaaS, PaaS and SaaS.",
        back: "IaaS supplies infrastructure (servers, storage); PaaS supplies a platform to deploy on; SaaS supplies finished software over the internet.",
        difficulty: "easy",
      },
      {
        front: "Why is quantum computing a security concern?",
        back: "It threatens to break widely used public-key encryption, so organisations are planning migration to post-quantum algorithms.",
        difficulty: "medium",
      },
      {
        front: "Name two environmental impacts of digital technology.",
        back: "Energy used by data centres for power and cooling, and e-waste plus rare-material use from device manufacture and disposal.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 6,
        prompt:
          "A company proposes using an AI tool to screen job applications. Explain two ethical risks and two safeguards you would recommend, and state what evidence you would want before approving it.",
        answer:
          "Risk one: the model learns from past hires, so it reproduces historical bias and may disadvantage groups under-represented in the existing workforce. Risk two: candidates cannot see why they were rejected, so the decision cannot be challenged and the company may be unable to explain it under equality law. Safeguards: audit outcomes by demographic group and publish the results, and keep a human decision-maker who reviews and can override every rejection, with an appeals route. Before approving, I would want evidence from a controlled trial comparing the tool's shortlist with a human-only shortlist, showing both selection quality and the absence of adverse impact.",
        markPoints: [
          "Risk: bias inherited from historical data",
          "Risk: lack of transparency and challenge",
          "Safeguard: outcome auditing for bias",
          "Safeguard: human oversight and appeals",
          "Evidence: controlled trial against human shortlisting",
          "Judgement on whether to approve",
        ],
        explanation: "Two risks, two safeguards, and the evidence test — that structure fits most ethics questions.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 4 — Legislation and regulatory requirements",
    title: "Legislation and regulatory requirements",
    summary:
      "The laws that govern digital work in the UK — data protection, computer misuse, copyright, accessibility, health and safety — and what each requires in practice.",
    minutes: 45,
    objectives: [
      "Explain the principles of the UK GDPR and the Data Protection Act 2018",
      "Explain the offences created by the Computer Misuse Act 1990",
      "Explain copyright and licensing as they apply to software and content",
      "Explain the accessibility duties that affect digital products",
      "Identify the health and safety duties relevant to screen-based and equipment work",
    ],
    keyTerms: [
      "UK GDPR",
      "Data Protection Act 2018",
      "Personal data",
      "Data subject",
      "Lawful basis",
      "Subject access request",
      "Computer Misuse Act 1990",
      "Copyright",
      "Licence",
      "Open source",
      "WCAG",
      "ICO",
    ],
    notes: `## Data protection

The **UK GDPR** and **Data Protection Act 2018** govern **personal data** — information about an identifiable living person. Key principles: process lawfully, fairly and transparently; collect only what is needed; keep it accurate; retain it no longer than necessary; keep it secure; and be accountable for it.

You need a **lawful basis** for processing (consent, contract, legal obligation, vital interests, public task, legitimate interests). Individuals have rights: to be informed, to access (**subject access request**, answered within one month), to rectification, erasure, restriction, portability and objection.

Breaches that risk people's rights must be reported to the **ICO** within 72 hours. Practical duties: privacy notices, data protection by design, access control, encryption, retention schedules and secure disposal.

## Computer Misuse Act 1990

Three core offences:
1. Unauthorised access to computer material — using someone else's login, even just to look.
2. Unauthorised access with intent to commit a further offence — accessing in order to commit fraud.
3. Unauthorised modification of computer material — deleting, altering or introducing malware.

Penalties range from fines to imprisonment. Note that looking is still offence one. A penetration test without written authorisation is a criminal act, not research.

## Copyright and licensing

The **Copyright, Designs and Patents Act 1988** protects original code, text, images, music and video from the moment they are created. Using someone's image or code without permission infringes copyright unless a licence allows it or an exception applies (fair dealing for criticism, review, news reporting, research).

Licences matter: **open source** does not mean no rules — the licence sets the terms. Permissive licences (MIT, Apache) allow reuse with attribution; copyleft (GPL) requires derivative works to be shared under the same terms. Using a GPL library in a closed product can oblige you to publish your source.

Also: trademarks protect brand names and logos, patents protect inventions, and database right protects substantial investment in a database.

## Equality and accessibility

The **Equality Act 2010** requires services to be accessible and to make reasonable adjustments. For digital work this means accessible design: sufficient colour contrast, keyboard navigation, alternative text, captions, resizable text and semantic structure. **WCAG** provides the technical standard (perceivable, operable, understandable, robust), with levels A, AA and AAA — AA is the usual target. Public sector bodies have specific accessibility regulations and must publish an accessibility statement.

## Health and safety

The **Health and Safety at Work etc. Act 1974** places a duty on employers to protect employees and others. For digital work: display screen equipment assessments, breaks from repetitive work, correct seating and posture, risk assessments for equipment and cabling, and electrical safety. The **Management of Health and Safety at Work Regulations 1999** require risk assessment.

## Other requirements you should recognise

Consumer protection (goods and services as described), fraud and bribery law, anti-money-laundering duties in regulated sectors, payment card rules (**PCI DSS**) for handling card data, and sector regulators. Regulation is not a list to memorise — it is the set of constraints any solution must satisfy.`,
    misconceptions: [
      "Thinking anonymised-looking data is always out of scope — pseudonymised data that can be re-identified is still personal data.",
      "Assuming open source means free of obligation; the licence terms bind you.",
      "Believing accessibility is optional polish; it is a legal duty under the Equality Act.",
      "Treating a subject access request as optional or chargeable by default — it must be answered within a month, normally free.",
    ],
    examTips: [
      "Name the Act, then the specific duty or offence, then apply it to the scenario.",
      "For a breach scenario, say what should have happened, not only what went wrong.",
      "In accessibility answers, refer to WCAG and give two concrete requirements.",
    ],
    assessmentObjectives: ["AO1", "AO4"],
    cards: [
      {
        front: "Within what period must a personal data breach be reported to the ICO?",
        back: "72 hours after becoming aware of it, where it is likely to result in a risk to people's rights and freedoms.",
        difficulty: "easy",
      },
      {
        front: "Name the three core offences under the Computer Misuse Act 1990.",
        back: "Unauthorised access; unauthorised access with intent to commit a further offence; unauthorised modification of computer material.",
        difficulty: "medium",
      },
      {
        front: "What does a copyleft licence such as GPL require?",
        back: "Derivative works must be distributed under the same licence, so using the code can oblige you to release your source.",
        difficulty: "medium",
      },
      {
        front: "What are the four WCAG principles?",
        back: "Perceivable, operable, understandable, robust.",
        difficulty: "medium",
      },
      {
        front: "Name two lawful bases for processing personal data.",
        back: "Any two of: consent, contract, legal obligation, vital interests, public task, legitimate interests.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 6,
        prompt:
          "A developer at a small company is asked to test the security of a client's website. She finds the client's admin password in an old shared spreadsheet, logs in to check whether the admin area is protected, and finds it is not. Explain which laws are engaged and what she should have done differently.",
        answer:
          "Logging in with a password she was not authorised to use is unauthorised access to computer material under the Computer Misuse Act 1990, even though she intended no harm and was acting to help. She also accessed personal data without a lawful basis or the client's authorisation, which engages the UK GDPR and Data Protection Act 2018 — access must be lawful and limited to what is necessary. She should have obtained written authorisation and a defined scope before testing, used a test account rather than a real admin credential, recorded what she did and what she found, and reported the shared password as a vulnerability in its own right.",
        markPoints: [
          "Computer Misuse Act 1990 — unauthorised access",
          "Intent and good motive are not a defence",
          "UK GDPR and Data Protection Act 2018 — unlawful access to personal data",
          "Should have obtained written authorisation and scope",
          "Should have used a test account",
          "Should have recorded and reported the finding",
        ],
        explanation: "The examiner wants the law named and the professional process described.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 5 — Business context",
    title: "The business context of digital work",
    summary:
      "Why digital projects exist: organisational aims, stakeholders, costs and benefits, service levels, and the commercial pressures on a technology team.",
    minutes: 40,
    objectives: [
      "Explain how digital projects support organisational objectives",
      "Identify stakeholders and their differing requirements",
      "Distinguish capital from operating cost in a digital project",
      "Explain total cost of ownership and return on investment",
      "Explain the purpose of a service level agreement and a contract",
    ],
    keyTerms: [
      "Stakeholder",
      "Value proposition",
      "Total cost of ownership",
      "Return on investment",
      "Capital expenditure",
      "Operating expenditure",
      "Service level agreement",
      "Key performance indicator",
      "Business case",
      "Scope creep",
    ],
    notes: `## Organisations and objectives

Private organisations pursue profit, growth and market share; public organisations pursue service outcomes within a budget; charities pursue a mission. Every digital project should trace back to one of those objectives. A project with no stated objective cannot be judged a success or a failure — only a cost.

## Stakeholders

**Internal**: users, managers, finance, IT operations, security, legal. **External**: customers, suppliers, regulators, partners.

Each has a different question. A user asks whether it makes the job easier, finance asks what it costs and what we get, security asks what could go wrong, and operations asks who supports it at 2am. A requirements process that listens only to the buyer produces a system nobody uses.

## Costs and benefits

**Capital expenditure** buys an asset: servers, licences bought outright, development. **Operating expenditure** is ongoing: subscriptions, support, hosting, staff.

**Total cost of ownership** includes everything over the life of the solution: purchase, implementation, integration, training, support, upgrades and decommissioning. Comparing a cloud subscription with an on-premises server on purchase price alone is a classic error.

**Return on investment** = (benefit − cost) ÷ cost × 100. Benefits may be cash (reduced staff hours, fewer errors) or non-cash (faster decisions, compliance, customer satisfaction). Be explicit about which, and about the assumptions — an ROI built on optimistic assumptions is a sales document, not an analysis.

Worked example: a system costs £60,000 to build and £12,000 a year to run. It removes 1,500 manual hours a year at £22 an hour (£33,000) and reduces error costs by £9,000. Annual benefit = £42,000; annual net benefit = £30,000; payback is about 2 years. In year one the return is negative because the build cost is included, and it turns positive in year two. Always state the period.

## The business case

A business case states the problem, the options considered (including doing nothing), the recommended option, the costs, the benefits, the risks and how success will be measured. It is a decision document, not a justification after the fact.

## Service and contract

A **service level agreement** sets measurable expectations: availability (for example 99.9%), response and resolution times, support hours, and remedies if they are missed. 99.9% sounds high until you calculate it: about 43 minutes of downtime a month.

A contract sets scope, price, payment terms, intellectual property ownership, confidentiality, liability and exit. For digital work the two most neglected clauses are who owns the code and what happens to the data when the relationship ends.

## Measuring success

Choose a small number of **KPIs** tied to the objective — adoption rate, task completion time, error rate, cost per transaction, uptime. A project that delivers on time and budget but which nobody uses has failed.

## Scope creep

Small unrequested additions accumulate until the deadline or the budget breaks. Control it with a written scope, a change process and a decision-maker who can say no.`,
    misconceptions: [
      "Comparing cloud and on-premises on purchase price rather than total cost of ownership.",
      "Treating a benefit as cash when it is actually a time saving that may never be realised.",
      "Believing on-time, on-budget delivery proves success regardless of adoption.",
      "Assuming the person paying for the system is the person who will use it.",
    ],
    examTips: [
      "For an ROI or payback question, show the formula, the figures and the period.",
      "When asked about stakeholders, name them and state their specific concern.",
      "Link every technical recommendation back to a business objective.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "What does total cost of ownership include?",
        back: "Every cost over the life of the solution: purchase or build, implementation, integration, training, support, upgrades and decommissioning.",
        difficulty: "medium",
      },
      {
        front: "State the ROI formula.",
        back: "(Benefit − cost) ÷ cost × 100, stated for a defined period.",
        difficulty: "easy",
      },
      {
        front: "What does 99.9% availability allow per month?",
        back: "About 43 minutes of downtime a month (0.1% of roughly 43,200 minutes).",
        difficulty: "medium",
      },
      {
        front: "Give two clauses commonly neglected in a digital contract.",
        back: "Ownership of intellectual property in the code, and what happens to the data at the end of the relationship.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "calculation",
        difficulty: "medium",
        marks: 5,
        prompt:
          "A warehouse considers a stock system costing £45,000 to implement and £8,000 a year to run. It is expected to save 900 hours of stocktaking a year at £18 an hour and reduce stock write-offs by £7,000 a year. Calculate the annual net benefit and the payback period, and comment on one risk in the figures.",
        answer:
          "Annual benefit = (900 × £18) + £7,000 = £16,200 + £7,000 = £23,200. Annual net benefit = £23,200 − £8,000 = £15,200. Payback = £45,000 ÷ £15,200, about 3.0 years. Risk: the time saving is only a cash benefit if hours are actually removed or redeployed; if staff simply absorb the time, the real benefit is the write-off reduction alone (£7,000), and payback stretches to about 6.4 years.",
        markPoints: [
          "Annual benefit £23,200",
          "Annual net benefit £15,200",
          "Payback about 3 years",
          "Identifies that saved hours may not become cash",
          "Recalculates or explains the effect",
        ],
        explanation: "The comment carries the marks that separate a calculation from an analysis.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 6 — Digital environments",
    title: "Digital environments",
    summary:
      "What a system is made of — hardware, operating systems, networks, virtualisation and cloud — and how those choices affect cost, performance and resilience.",
    minutes: 45,
    objectives: [
      "Describe the roles of CPU, memory, storage and input and output devices",
      "Explain the purpose of an operating system",
      "Explain how data moves across a network, naming the key protocols",
      "Compare on-premises, virtualised and cloud environments",
      "Explain backup, redundancy and disaster recovery",
    ],
    keyTerms: [
      "CPU",
      "RAM",
      "ROM",
      "Storage",
      "Operating system",
      "Virtualisation",
      "Hypervisor",
      "LAN and WAN",
      "TCP/IP",
      "DNS",
      "DHCP",
      "HTTPS",
      "Bandwidth",
      "Redundancy",
      "Disaster recovery",
    ],
    notes: `## Hardware

- **CPU** — executes instructions; performance depends on cores, clock speed and cache.
- **RAM** — volatile working memory; more RAM allows more programs to run at once without swapping to disk.
- **Storage** — persistent: SSD (fast, quiet, more expensive per GB) or HDD (cheaper, slower, good for bulk). Cloud storage adds a network dependency.
- **Input and output** — keyboards, sensors, screens, printers, network interfaces.

A bottleneck is whichever component is slowest for the task. Upgrading the CPU when the disk is the constraint wastes money.

## Operating systems

The OS manages hardware, provides a file system, schedules processes, allocates memory, enforces user permissions and presents an interface. It is also a security boundary: user accounts, permissions and audit logs all live here. Patch it — most exploited vulnerabilities are known and fixable.

## Networks

- **LAN** — one site, high speed, privately managed. **WAN** — links sites over distance, often using a provider.
- **TCP/IP** — the addressing and transport foundation; TCP guarantees delivery and order, UDP does not (used where speed matters more, such as streaming).
- **DNS** — translates names to IP addresses. **DHCP** — issues addresses automatically.
- **HTTP and HTTPS** — web transfer; HTTPS adds TLS encryption.
- **Wi-Fi and Ethernet** — wireless and wired local access.

**Bandwidth** is capacity; **latency** is delay. Video calls need both; bulk backup mainly needs bandwidth.

## Virtualisation and cloud

A **hypervisor** runs multiple virtual machines on one physical host, improving utilisation and allowing snapshots and rapid recovery. Containers go further, sharing the host OS and starting in seconds.

**Cloud** models — IaaS, PaaS and SaaS — differ in how much you manage. Shared responsibility: the provider secures the physical and platform layers; you secure identity, access, configuration and data.

## Resilience

- **Backup** — a copy, kept separately, tested by restoring it. The 3-2-1 rule: three copies, two media, one off-site.
- **Redundancy** — duplicate components (power, disks in RAID, network links) so one failure does not stop service.
- **Disaster recovery** — the plan and the targets: **RTO** (how long until service is restored) and **RPO** (how much data loss is acceptable).
- **High availability** — designing so that a failure causes a brief interruption rather than an outage.

## Choosing an environment

Match the choice to the workload: predictable, high-volume, steady load often suits owned infrastructure; spiky or rapidly changing demand suits cloud; regulated data may require specific locations and controls. Consider cost over the whole life, the skills available to operate it, latency to users, and the exit route if the provider relationship ends.`,
    misconceptions: [
      "Thinking more RAM fixes a slow disk-bound system.",
      "Assuming cloud is automatically cheaper — unmanaged resources and egress charges often make it dearer.",
      "Believing a backup exists because a schedule is configured; only a tested restore proves it.",
      "Confusing high availability (brief interruption) with disaster recovery (recovery after major loss).",
    ],
    examTips: [
      "Name the component or protocol and say what it does, then link it to the scenario's constraint.",
      "For resilience questions, use RTO and RPO — they show precise understanding.",
    ],
    assessmentObjectives: ["AO1", "AO2"],
    cards: [
      {
        front: "What does DNS do?",
        back: "Translates human-readable domain names into IP addresses so devices can locate each other.",
        difficulty: "easy",
      },
      {
        front: "State the 3-2-1 backup rule.",
        back: "Three copies of the data, on two different media, with one copy off-site.",
        difficulty: "easy",
      },
      {
        front: "Distinguish RTO from RPO.",
        back: "RTO is the target time to restore service; RPO is the acceptable amount of data loss measured in time.",
        difficulty: "medium",
      },
      {
        front: "What is a hypervisor?",
        back: "Software that runs and manages multiple virtual machines on one physical host.",
        difficulty: "easy",
      },
      {
        front: "In the cloud shared responsibility model, what stays with the customer?",
        back: "Identity and access, configuration, and the data itself — the provider secures the physical and platform layers.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A small charity's file server is five years old and staff complain that opening large documents is slow, while the server's processor is rarely above 20% utilisation. Explain the most likely cause and two remedies.",
        answer:
          "The processor is not the constraint, so the bottleneck is most likely disk performance or network throughput — an ageing mechanical disk or a saturated link. Remedies: replace the disks with SSDs (or move the file store to cloud storage) to raise input and output throughput, and check the network — upgrade to gigabit switching or improve Wi-Fi coverage if large files are being pulled over a congested link. Measuring before spending would confirm which of the two is limiting.",
        markPoints: [
          "Identifies disk or network as the bottleneck, not the CPU",
          "Uses the low CPU utilisation as evidence",
          "Remedy: SSD or cloud storage",
          "Remedy: network upgrade",
        ],
        explanation: "The evidence in the scenario is the low CPU figure — use it.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Core component — examined content",
    ref: "Core 7 — Security",
    title: "Security and threat mitigation",
    summary:
      "The confidentiality, integrity and availability model, the main threat types, and the controls that reduce risk to an acceptable level.",
    minutes: 50,
    objectives: [
      "Explain the CIA triad and apply it to a scenario",
      "Describe common threats, including social engineering and malware",
      "Explain authentication and authorisation, including multi-factor authentication",
      "Explain how encryption, firewalls and patching reduce risk",
      "Describe a proportionate incident response and the principle of least privilege",
    ],
    keyTerms: [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Phishing",
      "Social engineering",
      "Malware",
      "Ransomware",
      "Multi-factor authentication",
      "Encryption",
      "Firewall",
      "Least privilege",
      "Incident response",
      "Vulnerability",
      "Threat",
      "Risk",
    ],
    notes: `## The CIA triad

- **Confidentiality** — only authorised people can see the data.
- **Integrity** — the data is accurate and has not been altered.
- **Availability** — the data and systems are there when needed.

Every control serves at least one of these, and controls can trade off: aggressive encryption protects confidentiality, but lose the key and you lose availability.

## Threat, vulnerability, risk

A **threat** is something that could cause harm (a criminal, a piece of malware). A **vulnerability** is a weakness it could exploit (an unpatched server, a reused password). **Risk** is the combination of likelihood and impact. You cannot remove all threats; you reduce the risk to a level the organisation accepts.

## Common threats

- **Phishing and spear-phishing** — fraudulent messages that harvest credentials or deliver malware. Spear-phishing is targeted and researched, so it is far more convincing.
- **Social engineering** — manipulating a person: pretexting as IT support, tailgating through a door, urgent requests from a spoofed director's address.
- **Malware** — viruses, worms, trojans, spyware; **ransomware** encrypts data and demands payment, and paying funds crime without guaranteeing recovery.
- **Denial of service** — flooding a service so legitimate users cannot reach it.
- **Insider threat** — a malicious or careless employee; the careless one is more common.
- **Web application attacks** — SQL injection (malicious input altering a query) and cross-site scripting (injected script running in another user's browser). Prevented by validating and parameterising input, escaping output, and never trusting the client.
- **Credential attacks** — brute force, and credential stuffing from breached password lists.

## Authentication and authorisation

Authentication proves identity; authorisation decides what that identity may do. Use a strong password policy with breach checking, **multi-factor authentication** for remote and privileged access, and single sign-on to reduce password sprawl.

**Least privilege**: give the minimum access needed for the job, review it regularly, and remove it promptly when someone leaves or changes role. Privileged accounts should be separate from everyday accounts.

## Controls

- **Encryption** — at rest (disk, database) and in transit (TLS). Protects data if a device or link is compromised; does not protect against a compromised account.
- **Firewalls** — filter traffic by rule; a web application firewall inspects application-layer requests.
- **Patching** — most successful attacks use known, fixable vulnerabilities. A patch schedule with an emergency route is a control, not an IT chore.
- **Network segmentation** — keeps a compromise contained.
- **Logging and monitoring** — you cannot respond to what you cannot see; centralise logs and alert on anomalies.
- **Backups** — the control that makes ransomware survivable, provided they are offline or immutable and tested.
- **Training and a reporting culture** — staff who report a suspicious email quickly are a control; staff who fear blame are a liability.

## Incident response

1. **Prepare** — plan, roles, contacts, backups.
2. **Identify** — detect and confirm.
3. **Contain** — isolate affected systems; stop the spread.
4. **Eradicate** — remove the cause.
5. **Recover** — restore service from known-good data, monitoring closely.
6. **Review** — what happened, what it cost, what changes.

Report personal data breaches to the ICO within 72 hours where rights are at risk, and preserve evidence — deleting logs destroys the investigation.`,
    misconceptions: [
      "Thinking antivirus alone is sufficient; most breaches start with a person or an unpatched system.",
      "Believing encryption makes data safe from a compromised account — the attacker is already authorised.",
      "Paying a ransom as a recovery strategy without testing backups first.",
      "Confusing authentication (who you are) with authorisation (what you may do).",
    ],
    examTips: [
      "Match each control to the CIA element it protects and the threat it addresses.",
      "For incident questions, use the response stages in order.",
      "Distinguish prevention, detection and recovery controls — good answers cover all three.",
    ],
    assessmentObjectives: ["AO1", "AO3"],
    cards: [
      {
        front: "What does the CIA triad stand for?",
        back: "Confidentiality, integrity and availability.",
        difficulty: "easy",
      },
      {
        front: "Distinguish a threat from a vulnerability.",
        back: "A threat is something that could cause harm; a vulnerability is a weakness the threat could exploit.",
        difficulty: "easy",
      },
      {
        front: "How is SQL injection prevented?",
        back: "By validating input, using parameterised queries or prepared statements, and never building queries by concatenating user input.",
        difficulty: "medium",
      },
      {
        front: "State the principle of least privilege.",
        back: "Each user and process has only the minimum access needed to do its job, reviewed regularly and removed promptly.",
        difficulty: "easy",
      },
      {
        front: "Give the first three stages of incident response.",
        back: "Prepare, identify, contain — then eradicate, recover and review.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 7,
        prompt:
          "An employee receives an email that appears to come from the finance director, asking for an urgent payment to a new supplier. The email address is one character different from the real one. Explain the type of attack, the controls that would have prevented it, and what the employee should do.",
        answer:
          "This is spear-phishing using a lookalike domain, combined with a business email compromise pretext — urgency, authority and a new payee. Preventive controls: a payment process that requires independent verification of new bank details by telephone using a known number, dual authorisation above a threshold, and DMARC, SPF and DKIM email authentication to reject spoofed domains. Detective controls: a supplier master-file change report reviewed by a second person, and reporting of suspicious mail to IT so the domain can be blocked. The employee should not reply or pay, should report it immediately through the phishing route, and should verify by calling the finance director on a known number. If a payment has already gone, the bank must be contacted immediately and the incident logged and reviewed.",
        markPoints: [
          "Identifies spear-phishing or business email compromise",
          "Notes the lookalike domain and the urgency pretext",
          "Control: independent verification of bank details",
          "Control: dual authorisation threshold",
          "Control: email authentication (DMARC, SPF, DKIM)",
          "Detection: master-file change review",
          "Employee action: do not reply, report, verify by phone",
        ],
        explanation:
          "A complete answer covers prevention, detection and the human response — the examiner is looking for all three.",
        ao: "AO3",
      },
    ],
  },
];