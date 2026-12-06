import { digitalCore } from "./core";

/**
 * T Level Digital Software Development — Pearson, QN 610/5801/4.
 *
 * Specification Version 1.1 (August 2026), first teaching September 2025.
 * Core: 50% of the qualification (Core Paper 1 30% of the core, Core Paper 2
 * 30% of the core, employer-set project 40% of the core). Occupational
 * specialism: Digital Software Development, 50% of the qualification, 630 GLH,
 * with the eight content areas listed in section 4 of the specification.
 */
const specialismTopics = [
  {
    component: "Digital Software Development",
    ref: "DSD 1 — Requirements and acceptance criteria",
    title: "Analysing a problem to define requirements",
    summary:
      "Turning a client's description into requirements a developer can build and a tester can prove: elicitation techniques, user stories, acceptance criteria and prioritisation.",
    minutes: 50,
    objectives: [
      "Select appropriate elicitation techniques for a client and justify the choice",
      "Write user stories with acceptance criteria in a testable form",
      "Distinguish functional from non-functional requirements",
      "Prioritise requirements using MoSCoW",
      "Identify conflicting requirements and negotiate a resolution",
    ],
    keyTerms: [
      "Stakeholder",
      "Elicitation",
      "Interview",
      "Questionnaire",
      "Observation",
      "User story",
      "Acceptance criteria",
      "Definition of done",
      "MoSCoW",
      "Non-functional requirement",
      "Ambiguity",
    ],
    notes: `## Why analysis decides the project

A defect found in requirements costs a conversation; the same defect found in production costs a release. Most failed software fails because it solved the wrong problem precisely.

## Eliciting requirements

- **Interviews** — depth and follow-up questions, good for complex or political requirements, expensive in time.
- **Questionnaires** — reach many users cheaply, but no follow-up and poor for discovering unknown needs.
- **Observation** — watch the work being done. Users describe the process they think they follow; observation shows the workarounds, which are where the real requirements live.
- **Document analysis** — existing forms, spreadsheets, reports and procedures.
- **Workshops** — resolve conflicts face to face with all parties present.
- **Prototyping** — show something early; people react more accurately to a screen than to an abstract description.

Use more than one. An interview plus observation will contradict each other, and that contradiction is the finding.

## Writing requirements

A **user story** takes the form: as a [role] I want [capability] so that [benefit]. The benefit clause is not decoration — it tells you whether the feature is worth building.

**Acceptance criteria** make the story testable. Given-when-then works well:
- Given a registered student, when they enter a valid email and password, then they are taken to their dashboard.
- Given an invalid password, when they submit three times, then the account is locked for 15 minutes.

If a criterion cannot be tested, rewrite it until it can.

**Non-functional requirements** are easy to forget and expensive to retrofit: response time, concurrent users, availability, accessibility (WCAG 2.2 AA), security, browser support, data retention, and localisation.

## Ambiguity and conflict

Words such as fast, secure, user-friendly, flexible and soon are not requirements. Replace each with a measurement: under 2 seconds for 95% of requests, AES-256 at rest, WCAG 2.2 AA.

Conflicts are normal: marketing wants every field optional, finance wants validation. Do not silently choose — record the conflict, state the cost of each option, and escalate to the person who owns the decision.

## Prioritisation

**MoSCoW**: Must have (without it the release fails), Should have (important but there is a workaround), Could have (nice, dropped if time runs out), Won't have this time (recorded so it is not lost).

Aim for Must-haves that are genuinely achievable — if everything is a Must, nothing is prioritised.

## Sign-off

Get written agreement to the requirements and their priority before building. That document is what protects both sides when the scope conversation happens later.`,
    misconceptions: [
      "Believing users know what they need — they know what frustrates them, which is why observation matters.",
      "Writing acceptance criteria that restate the feature rather than testing it.",
      "Treating non-functional requirements as a later concern; retrofitting accessibility or security is far more expensive.",
      "Marking everything as a Must-have, which removes the ability to make a trade-off.",
    ],
    examTips: [
      "For an elicitation question, name the technique, its strength, its weakness and why it suits this client.",
      "Write acceptance criteria in a testable form — examiners look for a measurable outcome.",
      "When requirements conflict, describe the trade-off and who should decide.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Write the standard form of a user story.",
        back: "As a [role] I want [capability] so that [benefit].",
        difficulty: "easy",
      },
      {
        front: "What is the main weakness of a questionnaire for requirements gathering?",
        back: "There is no follow-up, so you cannot explore an unexpected answer or discover a need the respondent did not think to mention.",
        difficulty: "medium",
      },
      {
        front: "What does MoSCoW stand for?",
        back: "Must have, Should have, Could have, Won't have this time.",
        difficulty: "easy",
      },
      {
        front: "Rewrite 'the system must be fast' as a testable requirement.",
        back: "95% of search requests must return results in under two seconds for 500 concurrent users.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A dental practice wants an online appointment system. Write one user story for a patient and one for the receptionist, each with a testable acceptance criterion, and identify one non-functional requirement that matters and why.",
        answer:
          "Patient: as a patient I want to book an appointment online so that I do not have to telephone during working hours. Acceptance criterion: given a patient with a valid account and at least one available slot, when they select a slot and confirm, then the booking appears in the reception diary within 10 seconds and a confirmation email is sent. Receptionist: as a receptionist I want to see the day's bookings in time order so that I can manage the clinic. Acceptance criterion: given bookings exist for today, when the diary opens, then all bookings are listed by start time with patient name and appointment type. Non-functional: availability — the booking service must be reachable during advertised hours with no more than 30 minutes of unplanned downtime a month, because a patient who cannot book goes elsewhere.",
        markPoints: [
          "Patient user story with role, capability and benefit",
          "Testable acceptance criterion for the patient story",
          "Receptionist user story",
          "Testable acceptance criterion for the receptionist story",
          "Relevant non-functional requirement named",
          "Justification linked to the business",
        ],
        explanation: "The acceptance criterion must describe an observable outcome, not a feature.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Digital Software Development",
    ref: "DSD 2 — Ethical principles and software risk",
    title: "Ethical principles and managing risk in software",
    summary:
      "Applying legal and ethical judgement to software decisions: data minimisation, bias, accessibility, licensing, security by design and professional responsibility.",
    minutes: 45,
    objectives: [
      "Apply data protection principles to a software design",
      "Explain how bias enters a software system and how to reduce it",
      "Explain accessibility as a design requirement rather than an addition",
      "Identify licensing obligations when using third-party code",
      "Describe how security is built in through design and review",
    ],
    keyTerms: [
      "Data minimisation",
      "Privacy by design",
      "Informed consent",
      "Algorithmic bias",
      "Accessibility",
      "Licence compatibility",
      "Security by design",
      "Threat modelling",
      "Professional code of conduct",
      "Whistleblowing",
    ],
    notes: `## Privacy by design

Collect the minimum data that does the job, keep it only as long as needed, and make the default the safest option. A sign-up form that asks for a date of birth because it might be useful later is collecting a liability.

Practical techniques: separate identifiers from behaviour, pseudonymise analytics, encrypt at rest and in transit, set retention periods that the system enforces rather than documents, and provide export and deletion because the individual has a right to them.

## Bias in software

Bias enters through the data (history that reflects past discrimination), the labels (what a human decided was correct), the features (a postcode standing in for ethnicity), the objective (optimising profit may systematically disadvantage a group) and the evaluation (testing only on the majority case).

Reducing it: ask who is missing from the training data, measure outcomes by group, keep a human in the loop for consequential decisions, document the model's intended use and limits, and provide a route to challenge a decision.

## Accessibility as a requirement

Accessibility is cheaper designed in than retrofitted. Practical rules: semantic HTML before ARIA, keyboard operability for everything, visible focus, contrast of at least 4.5:1 for body text, alternative text for meaningful images, captions for video, labels tied to inputs, error messages that say what to do, and no reliance on colour alone. Test with a keyboard and a screen reader, not only with a checklist.

## Licensing and intellectual property

Before adding a dependency, check the licence: permissive (MIT, Apache 2.0) allows commercial reuse with attribution; copyleft (GPL) can oblige you to release your own source; some licences forbid commercial use. Keep a dependency list with versions and licences — it is also your route to knowing what to patch.

## Security by design

- Validate on the server, never trust the client.
- Parameterise queries; escape output.
- Authenticate and authorise on every request, not only at login.
- Store secrets outside the codebase.
- Fail securely: deny by default.
- **Threat model** early: what are we building, what can go wrong, what are we doing about it, did we do a good job?

## Professional responsibility

A developer is accountable for what they build, not only for following instructions. If asked to ship something that breaks the law or harms users — collecting data without a basis, hiding a known security flaw, shipping a model that discriminates — the professional response is to raise it in writing, escalate, and if necessary refuse. Records matter: keep the concern, the response and the decision.`,
    misconceptions: [
      "Thinking anonymisation is achieved by deleting a name column; combinations of fields often re-identify people.",
      "Believing accessibility slows delivery; retrofitting it slows delivery far more.",
      "Assuming a permissively licensed library is free of obligations — attribution is usually required.",
      "Treating security as a testing phase rather than a set of design decisions.",
    ],
    examTips: [
      "Name the principle, apply it to the scenario, then state the practical control.",
      "For an ethical dilemma, state the harm, the duty, the action and the escalation route.",
    ],
    assessmentObjectives: ["AO1", "AO4"],
    cards: [
      {
        front: "What does data minimisation require?",
        back: "Collecting only the personal data needed for the stated purpose, and keeping it no longer than necessary.",
        difficulty: "easy",
      },
      {
        front: "Give three places bias can enter a software system.",
        back: "Any three of: training data, labels, chosen features, the optimisation objective, evaluation limited to the majority case.",
        difficulty: "medium",
      },
      {
        front: "What is the minimum contrast ratio for normal body text under WCAG AA?",
        back: "4.5:1.",
        difficulty: "medium",
      },
      {
        front: "Why does the licence of a dependency matter?",
        back: "It sets the obligations for reuse — copyleft licences can require you to release your own source, and some forbid commercial use.",
        difficulty: "medium",
      },
      {
        front: "What is threat modelling?",
        back: "Structured analysis, early in design, of what is being built, what could go wrong, what controls apply, and whether they are adequate.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 6,
        prompt:
          "A team is building a school attendance app that will use facial recognition to mark students present. Identify three ethical or legal concerns and recommend how the design should change.",
        answer:
          "Concern one: biometric data is special category personal data under the UK GDPR, requiring an explicit lawful basis and a data protection impact assessment; consent from children raises additional issues of capacity and pressure. Concern two: accuracy varies by demographic, so some students will be wrongly marked absent, and a false absence can trigger safeguarding action against a family. Concern three: continuous biometric surveillance in a school changes the relationship between institution and child, and function creep to tracking movement is likely. The design should default to a non-biometric method (card, teacher register, or student self check-in), store no facial templates, provide a manual override and an appeal for any absence, and publish a DPIA with the retention period.",
        markPoints: [
          "Biometric data is special category data needing explicit basis and DPIA",
          "Accuracy and demographic variation causing false absences",
          "Safeguarding consequences of a wrong record",
          "Surveillance and function creep concern",
          "Recommend a non-biometric default",
          "Recommend override, appeal and transparency",
        ],
        explanation: "The strongest answers propose a design change, not just a concern.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Digital Software Development",
    ref: "DSD 3 — Reliable sources of knowledge",
    title: "Discovering, evaluating and applying knowledge",
    summary:
      "Finding technical information efficiently, judging whether it is trustworthy, and applying it without copying errors or licence breaches.",
    minutes: 35,
    objectives: [
      "Use official documentation and primary sources before secondary ones",
      "Evaluate a technical source for currency, authority and applicability",
      "Adapt an example to your own context rather than copying it",
      "Record sources and licences for code you reuse",
      "Troubleshoot methodically using error messages and documentation",
    ],
    keyTerms: [
      "Primary source",
      "Official documentation",
      "Release notes",
      "Version compatibility",
      "Stack Overflow",
      "Licence",
      "Attribution",
      "Deprecation",
      "Reproducible example",
    ],
    notes: `## Where to look, in order

1. **Official documentation** for the language, framework or service, at the version you are using.
2. **Release notes and changelogs** — most mysterious breakage is a version change.
3. **The error message itself**, read carefully, including the file, line and the first error rather than the fiftieth.
4. **Standards and specifications** (W3C, IETF RFCs) when behaviour must be exact.
5. **Community answers** — useful, but often out of date, version-specific or subtly wrong.
6. **General blog posts and tutorials** — good for orientation, weakest for accuracy.

## Evaluating a source

- **Authority** — who wrote it, and do they have standing?
- **Currency** — does it match your version? A 2019 answer to a 2026 problem is a trap.
- **Applicability** — does their environment match yours (language version, framework, platform)?
- **Evidence** — is there a working example, a test, or a reference to the standard?
- **Bias** — is it selling something?

Triangulate: if the documentation and two independent sources agree, you can act.

## Using an example responsibly

Copying a snippet without understanding it is how vulnerabilities arrive — an unsanitised query from a forum answer, an authentication routine with a flaw, a dependency that is abandoned.

The professional approach: understand each line, adapt it to your naming and error handling, add a test that proves it behaves as you expect, and record where it came from. If you cannot explain it, you cannot maintain it or defend it in review.

## Licences and attribution

Code has a licence. Copying without checking is a legal risk and, in assessed work, can be malpractice. Record the source, the licence and any attribution required, and keep it with the project so the record survives you.

## Troubleshooting methodically

1. Read the whole error, not the last line.
2. Reproduce it in the smallest possible case.
3. Check the version of everything involved.
4. Search using the exact error text plus the version.
5. Change one thing at a time.
6. If you ask for help, include what you expected, what happened, the exact error and a minimal reproducible example.

The last point is not politeness — building a minimal example usually reveals the fault before anyone answers.`,
    misconceptions: [
      "Trusting the highest-voted answer without checking the date and version.",
      "Believing code from a public repository is free to use; the licence governs it.",
      "Searching a paraphrase of the error instead of the exact text.",
      "Assuming the first error in the log is the cause — it usually is, which is why later errors mislead.",
    ],
    examTips: [
      "Justify a source by naming its authority and currency, not by saying it is popular.",
      "In a debugging question, describe the method as a sequence of narrowing steps.",
    ],
    assessmentObjectives: ["AO2", "AO4"],
    cards: [
      {
        front: "Why should official documentation be the first source consulted?",
        back: "It is authoritative and version-specific, whereas community answers may be outdated or apply to a different version.",
        difficulty: "easy",
      },
      {
        front: "Give three tests for the reliability of a technical source.",
        back: "Any three of: authority of the author, currency against your version, applicability to your environment, presence of evidence, absence of commercial bias.",
        difficulty: "medium",
      },
      {
        front: "What is a minimal reproducible example and why does it help?",
        back: "The smallest code that still shows the fault; isolating it often reveals the cause and makes help possible.",
        difficulty: "medium",
      },
      {
        front: "Why record the licence of reused code?",
        back: "To meet its conditions (such as attribution or copyleft) and to avoid legal or assessment malpractice risk.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "explain",
        difficulty: "medium",
        marks: 4,
        prompt:
          "A student fixes a bug by copying a highly rated online answer that works, but the code fails in review. Explain two reasons the answer may have been unsuitable and what the student should have done.",
        answer:
          "The answer may have been written for a different version of the library, where the API has since changed or been deprecated, so it happens to work in this narrow case but is unsupported. It may also solve a different problem — for example handling input validation in the view rather than the model — so it passes the immediate test while leaving a security gap. The student should have checked the answer against the official documentation for their version, understood what each line does, adapted it to the project's patterns, added a test proving the behaviour, and recorded the source and licence.",
        markPoints: [
          "Version or API mismatch",
          "Solves a different problem or leaves a gap",
          "Check against official documentation",
          "Understand, adapt, test and record the source",
        ],
        explanation: "Name the failure mode, then the professional process.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Digital Software Development",
    ref: "DSD 4 — Design",
    title: "Software design",
    summary:
      "From requirements to a buildable design: architecture, data modelling, interface design, algorithms and the documentation that makes a design reviewable.",
    minutes: 55,
    objectives: [
      "Produce a data model with entities, attributes, keys and relationships",
      "Choose an architectural approach and justify it",
      "Design a user interface that follows recognised usability principles",
      "Express an algorithm in pseudocode before coding it",
      "Produce design documentation another developer could build from",
    ],
    keyTerms: [
      "Architecture",
      "Client-server",
      "Three-tier",
      "Microservices",
      "Entity relationship diagram",
      "Primary key",
      "Foreign key",
      "Normalisation",
      "Wireframe",
      "Usability",
      "Separation of concerns",
      "Design pattern",
    ],
    notes: `## Architecture

- **Monolith** — one deployable unit. Simple to build, test and deploy at small scale; harder to scale a single component and riskier to change as it grows.
- **Client-server / three-tier** — presentation, logic and data separated, which allows independent change and clearer security boundaries.
- **Microservices** — independently deployable services communicating over a network. Scales teams and components well; adds network failure, latency, and operational complexity. Do not choose it for a small application.

**Separation of concerns** is the principle underneath all of them: each part should have one reason to change.

## Data modelling

An **entity relationship diagram** shows entities (Student, Course, Enrolment), their attributes, the **primary key** that uniquely identifies each record, **foreign keys** that link them, and the cardinality (one-to-many, many-to-many).

A many-to-many relationship needs a linking entity: a student takes many courses, a course has many students, so Enrolment holds student_id and course_id.

**Normalisation** reduces duplication: first normal form removes repeating groups, second removes partial dependencies, third removes dependencies between non-key attributes. Duplicating a customer's address in every order is how two versions of the truth appear.

Worked example — an order system: Customer(customer_id, name, email), Order(order_id, customer_id, order_date), OrderLine(order_id, product_id, quantity, unit_price). Unit price is stored on the line because it can change later and the historical price must survive.

## Interface design

- One primary action per screen; make the next step obvious.
- Consistency: same control does the same thing everywhere.
- Feedback within 100ms for a click, and a visible busy state for anything slower.
- Prevent errors rather than reporting them: constrain input, confirm destructive actions, keep the user's data on a failed submission.
- Accessibility is part of the design, not a later audit.
- Test with a **wireframe** before building — moving a box in a wireframe costs minutes.

## Algorithms and logic

Write the algorithm in pseudocode, check it against edge cases by hand, then translate. Design the data structures with the algorithm: a lookup by email needs an index, not a loop.

## Design documentation

A design a colleague can act on contains: context and scope, architecture diagram, data model, interface wireframes with behaviour described, key algorithms, error handling, security and access rules, and the trade-offs considered and rejected. The last section is what a reviewer needs most.`,
    misconceptions: [
      "Choosing microservices because they are modern; they multiply operational cost.",
      "Storing a price only on the product record, so historical orders change when prices change.",
      "Believing normalisation is always right — deliberate denormalisation for reporting performance is legitimate when documented.",
      "Designing the interface last, when it is the part every user actually experiences.",
    ],
    examTips: [
      "In an ERD question, mark primary and foreign keys explicitly and label cardinality.",
      "Justify an architecture by the requirement it serves, and name one trade-off.",
      "For a design question, show the structure and say why, not only what.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "What is a foreign key?",
        back: "An attribute in one table that references the primary key of another, creating a relationship between records.",
        difficulty: "easy",
      },
      {
        front: "How is a many-to-many relationship implemented?",
        back: "With a linking table holding the keys of both entities — for example Enrolment holding student_id and course_id.",
        difficulty: "medium",
      },
      {
        front: "Give one advantage and one disadvantage of a microservices architecture.",
        back: "Advantage: components scale and deploy independently. Disadvantage: network latency, partial failure and much greater operational complexity.",
        difficulty: "medium",
      },
      {
        front: "What does separation of concerns mean?",
        back: "Each module has one responsibility and one reason to change, so changes stay local and the system stays testable.",
        difficulty: "easy",
      },
      {
        front: "Why store the unit price on an order line?",
        back: "So the historical price of that order survives later changes to the product price.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A gym needs to record members, the classes it runs and which members attend which classes. Draw the data model in words: name the entities, their keys and the relationships, and explain one design decision.",
        answer:
          "Member(member_id primary key, name, email, join_date). Class(class_id primary key, title, day, start_time, capacity, instructor). Attendance(member_id foreign key, class_id foreign key, attendance_date) — a linking entity because a member attends many classes and a class has many members. Design decision: the primary key of Attendance is the combination of member_id, class_id and attendance_date, which prevents the same member being recorded twice for the same class on the same day. Capacity belongs to Class rather than Attendance because it describes the class, and a booking entity would be needed if members reserve places in advance.",
        markPoints: [
          "Member entity with primary key",
          "Class entity with primary key",
          "Attendance linking entity with both foreign keys",
          "Cardinality described correctly",
          "Composite key preventing duplicates",
          "Justified design decision",
        ],
        explanation: "Naming the linking entity and its keys is where most marks sit.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Digital Software Development",
    ref: "DSD 5 — Collaborative development",
    title: "Creating solutions in a social and collaborative environment",
    summary:
      "Working as a team on code: version control, branching, code review, agile ceremonies and the communication that keeps a project coherent.",
    minutes: 45,
    objectives: [
      "Explain the purpose of version control and the main operations",
      "Describe a branching strategy and the purpose of a pull request",
      "Explain what a code review should look for",
      "Describe the roles and ceremonies of an agile team",
      "Explain how documentation and standards keep a team consistent",
    ],
    keyTerms: [
      "Version control",
      "Repository",
      "Commit",
      "Branch",
      "Merge",
      "Pull request",
      "Code review",
      "Merge conflict",
      "Agile",
      "Scrum",
      "Sprint",
      "Stand-up",
      "Retrospective",
      "Continuous integration",
    ],
    notes: `## Version control

A **repository** records every change with who made it, when and why. **Commits** are small, described units of change. **Branches** let work happen without breaking the main line. **Merging** combines branches, and a **merge conflict** occurs when two people changed the same lines — resolved by a person deciding the intended result, never by accepting one side blindly.

Good practice: commit often with meaningful messages (what and why), keep commits focused on one change, pull before you push, never commit secrets or credentials, and use .gitignore for build output and local configuration.

## Branching and review

A common strategy: short-lived feature branches off main, merged through a **pull request**. Short-lived matters — a branch open for three weeks becomes an integration problem.

A **pull request** is a request to merge plus a conversation. The **code review** checks: does it meet the requirement, is it correct on edge cases, is it readable, are errors handled, is input validated, are there tests, does it leak secrets, does it duplicate existing code, and is it consistent with the team's standards.

Review the code, not the person. Small pull requests get better reviews than large ones.

## Agile working

**Scrum** structures work in **sprints** (typically two weeks) with defined roles: product owner (what and why, prioritisation), scrum master (removes obstacles, protects the process), and the team (how).

Ceremonies: sprint planning, daily **stand-up** (what I did, what I will do, what is blocking me — not a status report to a manager), sprint review (show working software to stakeholders), and **retrospective** (what worked, what did not, one change to try).

**Kanban** suits continuous flow: visualise the work, limit work in progress, measure cycle time. Both are ways of making work visible; neither is a substitute for engineering discipline.

## Automation

**Continuous integration** builds and tests every commit so integration problems surface in minutes. Continuous delivery keeps the software releasable at all times. Automated tests are what make either safe.

## Documentation and standards

A shared coding standard (naming, formatting, error handling, folder structure) removes a whole category of review comments. A README that explains how to run the project, a short architecture note, and decision records for significant choices let a new team member become productive without interrogating anyone.

## Communication

The expensive failures are social: an unstated assumption, a dependency nobody flagged, a review comment read as an insult. Write requirements and decisions down, say what you are working on, raise blockers early, and criticise the code rather than the author.`,
    misconceptions: [
      "Thinking version control is only a backup; its real value is history, branching and review.",
      "Keeping a branch open for weeks and then blaming the merge conflict.",
      "Treating a stand-up as a progress report to management rather than a coordination tool.",
      "Believing code review is about style preferences instead of correctness, security and clarity.",
    ],
    examTips: [
      "For a review question, list what the reviewer checks — requirement, correctness, security, tests, readability.",
      "Name the ceremony and its purpose; do not simply list agile vocabulary.",
    ],
    assessmentObjectives: ["AO2", "AO4"],
    cards: [
      {
        front: "What causes a merge conflict?",
        back: "Two branches changed the same lines of the same file, so the tool cannot decide which version is correct.",
        difficulty: "easy",
      },
      {
        front: "Why should feature branches be short-lived?",
        back: "Long-lived branches diverge from main, producing large, risky merges and delayed integration problems.",
        difficulty: "medium",
      },
      {
        front: "Give four things a code review should check.",
        back: "Any four of: requirement met, correctness on edge cases, input validation and error handling, tests present, readability, no secrets, no duplication, consistency with standards.",
        difficulty: "medium",
      },
      {
        front: "What is the purpose of continuous integration?",
        back: "To build and test every commit automatically so integration problems are found in minutes rather than at the end of the project.",
        difficulty: "easy",
      },
      {
        front: "What are the three questions answered in a daily stand-up?",
        back: "What I did, what I will do next, and what is blocking me.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "medium",
        marks: 5,
        prompt:
          "Two developers have been working on separate branches for four weeks. When they merge, there are 60 conflicts and the tests fail. Explain what should have been done differently and how the team should work next time.",
        answer:
          "The branches were too long-lived, so both changed the same areas and integration was deferred until it became expensive. Next time: keep branches small and short, merge to main at least daily or every few days behind a feature flag, rebase or merge from main regularly so divergence is small, and require the build and test suite to pass on every pull request. The 60 conflicts also suggest no shared coding standard or ownership boundaries, so agreeing module boundaries and reviewing earlier would have prevented overlapping edits.",
        markPoints: [
          "Branches too long-lived",
          "Integration deferred until it became expensive",
          "Small, frequent merges or feature flags",
          "Automated build and tests on every pull request",
          "Shared standards or clear module boundaries",
        ],
        explanation: "Diagnose the process failure, then prescribe a practice.",
        ao: "AO4",
      },
    ],
  },
  {
    component: "Digital Software Development",
    ref: "DSD 6 — Implementation in two languages",
    title: "Implementing a solution using at least two languages",
    summary:
      "Building the solution: choosing languages for the job, connecting a front end to a back end, handling data safely, and using libraries without losing control.",
    minutes: 55,
    objectives: [
      "Justify the choice of language for a given part of a solution",
      "Explain how a front end communicates with a back end",
      "Validate and sanitise data at the correct boundary",
      "Use functions, classes and modules to structure a program",
      "Explain how to handle errors and log them usefully",
    ],
    keyTerms: [
      "Client-side",
      "Server-side",
      "API",
      "JSON",
      "HTTP method",
      "Status code",
      "Validation",
      "Sanitisation",
      "Class",
      "Module",
      "Exception handling",
      "Logging",
    ],
    notes: `## Choosing a language

Languages suit jobs. JavaScript or TypeScript runs in the browser and is the only real option for interactive client-side behaviour. Python suits data processing, scripting and rapid backend development. SQL is the language of the database and is not optional if you are storing relational data. C# or Java suit large structured applications.

The specification expects at least two languages used together — typically a client-side language, a server-side language and SQL. Justify the choice by the requirement, not by preference.

## How the parts talk

The browser sends an **HTTP request** (GET to read, POST to create, PUT or PATCH to update, DELETE to remove) to an **API** endpoint. The server authenticates the request, validates the input, does the work, and returns a **status code** with a body — commonly **JSON**.

Status codes carry meaning: 200 success, 201 created, 400 bad request, 401 unauthenticated, 403 forbidden, 404 not found, 409 conflict, 500 server error. Returning 200 with an error message inside is a common and unhelpful mistake.

Worked example — a request to create a booking:
POST /api/bookings with JSON containing room_id and date
Server checks the session, validates the date is in the future and the room exists, inserts the row, returns 201 with the booking id.
If the room is already booked, it returns 409 and the client shows a clear message.

## Validation at the boundary

Validate on the client for a good experience, and **again on the server** because the client can be bypassed. Validation rules: type, range, length, format, required fields, and business rules (the date cannot be in the past).

**Sanitise** output and parameterise queries so that user text can never become code — this is the defence against SQL injection and cross-site scripting.

## Structuring the code

- **Functions** do one thing and are named for it.
- **Classes** group data with the behaviour that belongs to it (a Booking knows how to check for a clash).
- **Modules** group related functions and keep the namespace clean.
- Configuration and secrets come from environment settings, never from source code.

## Errors and logging

Handle the errors you can act on — a failed network call, invalid input, a missing record — and let genuinely unexpected errors surface rather than swallowing them in an empty catch block.

Log usefully: what was attempted, the identifiers involved, the error, and a correlation id. Never log passwords, tokens or full personal records. A log line that says "error occurred" is worth nothing at 2am.

## Testing as you implement

Write the function, test it immediately with the normal case, a boundary and an invalid input. Keep the loop short — implementation and verification together.`,
    misconceptions: [
      "Validating only in the browser, which anyone can bypass.",
      "Returning HTTP 200 for a failed operation, so the client cannot distinguish success.",
      "Believing two languages means two unrelated projects; they must exchange data coherently.",
      "Swallowing every exception so the program appears to work while silently corrupting data.",
    ],
    examTips: [
      "Justify each language by the part of the system it serves.",
      "In an API question, name the method, the endpoint, the request body and the expected status code.",
      "Always validate on the server — say it explicitly, it is a common mark.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Which HTTP methods create, read, update and delete?",
        back: "POST creates, GET reads, PUT or PATCH updates, DELETE removes.",
        difficulty: "easy",
      },
      {
        front: "What does status code 409 mean and when would you use it?",
        back: "Conflict — the request clashes with the current state, for example booking a slot that is already taken.",
        difficulty: "medium",
      },
      {
        front: "Why must validation be repeated on the server?",
        back: "Client-side checks can be bypassed, so the server must never trust data it receives.",
        difficulty: "easy",
      },
      {
        front: "How do you prevent user input becoming executable SQL?",
        back: "Use parameterised queries or prepared statements, and never concatenate user input into a query string.",
        difficulty: "medium",
      },
      {
        front: "What should never appear in a log line?",
        back: "Passwords, tokens, and full personal or payment data.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "hard",
        marks: 6,
        prompt:
          "A booking form in the browser checks that a date is in the future. Describe what the server must additionally do when it receives the booking, and the response it should return for each outcome.",
        answer:
          "The server must authenticate the session, validate that the date is present, correctly formatted and in the future (never trusting the browser), confirm the room exists, and check for a clash with an existing booking inside a transaction so two requests cannot both succeed. Outcomes: valid booking created — 201 with the booking id; missing or malformed field — 400 with which field failed; not signed in — 401; signed in but not permitted for that room — 403; room does not exist — 404; slot already booked — 409 with the conflicting booking. Unexpected failure — 500, logged with a correlation id, without exposing internals to the client.",
        markPoints: [
          "Server-side validation of the date",
          "Check the room exists",
          "Clash check inside a transaction",
          "201 for success",
          "400, 401, 403, 404, 409 mapped correctly",
          "500 logged without exposing internals",
        ],
        explanation: "The status code mapping is the core of the answer; the transaction detail shows real understanding.",
        ao: "AO3",
      },
    ],
  },
  {
    component: "Digital Software Development",
    ref: "DSD 7 — Testing a software solution",
    title: "Testing a software solution",
    summary:
      "Planning tests that find real defects: levels of testing, black-box and white-box techniques, test data, automation and the defect lifecycle.",
    minutes: 50,
    objectives: [
      "Distinguish unit, integration, system and acceptance testing",
      "Design test cases using normal, boundary and invalid data",
      "Explain black-box and white-box approaches",
      "Describe the defect lifecycle and a useful defect report",
      "Explain the value and limits of automated testing",
    ],
    keyTerms: [
      "Unit test",
      "Integration test",
      "System test",
      "Acceptance test",
      "Regression test",
      "Black-box",
      "White-box",
      "Boundary value",
      "Test plan",
      "Test data",
      "Defect lifecycle",
      "Test-driven development",
    ],
    notes: `## Levels of testing

- **Unit** — one function or class in isolation, with dependencies stubbed. Fast, precise, and the majority of your tests.
- **Integration** — do the parts work together, including the database and external services.
- **System** — the whole system against the requirements, including performance and security.
- **Acceptance** — does it do what the user needed? Often performed by the client against the acceptance criteria.

**Regression** testing proves that a change has not broken something that used to work. It is the reason to automate: nobody re-runs 400 manual checks by hand every release.

## Designing test cases

Test with:
- **Normal data** — a typical valid input.
- **Boundary data** — the edges: 0, 1, the maximum, the maximum plus one, an empty string, a single character.
- **Invalid data** — wrong type, missing, too long, malicious (a script tag, a quote in a name).
- **Extremes and volume** — very large input, many concurrent users.

Worked example — a function accepting an age between 16 and 19 inclusive. Test 16, 19 (valid boundaries), 15 and 20 (invalid boundaries), 17 (normal), -1, 0, 200, "sixteen" and empty. Nine cases find more defects than one happy path.

## Black-box and white-box

**Black-box** tests behaviour without looking at the code: give input, assert output. It catches missing requirements but cannot see untested branches.

**White-box** uses knowledge of the code to cover every path and branch. It catches unreachable or untested logic but can miss a requirement the code never implemented.

Use both. Coverage tells you what has been executed, not whether it is correct — 100% coverage of wrong logic is still wrong.

## Test-driven development

Write the failing test, write the simplest code that passes, then refactor. The benefit is not ceremony: the test exists before the code, so the design is testable and the requirement is unambiguous.

## The defect lifecycle

Reported, triaged (severity and priority), assigned, fixed, retested, closed — or reopened. Severity is impact; priority is urgency. A crash on a rarely used screen may be high severity and low priority; a typo on the checkout page may be low severity and high priority.

A useful defect report has: a title stating the fault, the environment and version, the exact steps, expected result, actual result, evidence (screenshot or log) and severity. "It doesn't work" costs more to investigate than it saves.

## What automation cannot do

Automated tests check what you thought to assert. They do not judge whether the design is usable, whether the requirement was the right one, or whether the output reads well. Exploratory testing by a person still finds the defects that scripts miss.`,
    misconceptions: [
      "Believing high code coverage means the software is correct.",
      "Testing only the happy path and calling it done.",
      "Treating severity and priority as the same thing.",
      "Assuming automated tests replace human exploratory testing.",
    ],
    examTips: [
      "For a test-data question, give a normal, two boundary and one invalid value, and say what each proves.",
      "Describe a defect report with its headings — it is a quick set of marks.",
      "When asked about automation, give one strength and one limit.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Distinguish unit from integration testing.",
        back: "A unit test checks one function or class in isolation with dependencies stubbed; an integration test checks that components work together, including databases and services.",
        difficulty: "easy",
      },
      {
        front: "For a valid range of 16 to 19, which boundary values would you test?",
        back: "15, 16, 19 and 20 — the two valid edges and the two values just outside.",
        difficulty: "medium",
      },
      {
        front: "Distinguish severity from priority.",
        back: "Severity is the impact of the defect; priority is how urgently it should be fixed.",
        difficulty: "easy",
      },
      {
        front: "What does code coverage tell you, and what does it not tell you?",
        back: "It shows which lines or branches were executed; it does not show whether the logic is correct or the requirement met.",
        difficulty: "medium",
      },
      {
        front: "Why is regression testing a strong argument for automation?",
        back: "It must be repeated after every change, which is impractical by hand and reliable when scripted.",
        difficulty: "medium",
      },
    ],
    questions: [
      {
        type: "apply",
        difficulty: "medium",
        marks: 6,
        prompt:
          "A function calculates a discount: 10% off orders over £50, 20% off orders over £100, nothing otherwise. List the test cases you would use and state what each proves.",
        answer:
          "£50 exactly — no discount, proving the boundary is not included; £50.01 — 10%, proving the first band starts above 50; £100 exactly — 10%, proving the second boundary is exclusive; £100.01 — 20%; £30 — no discount, a normal low value; £0 — no discount, the minimum; a negative value — rejected, invalid input; a non-numeric value — rejected; a very large order — still 20% and no overflow. These cover both boundaries, the normal path, invalid input and the upper extreme.",
        markPoints: [
          "Both boundaries tested on both sides (£50, £50.01, £100, £100.01)",
          "Normal value with no discount",
          "Zero tested",
          "Negative or non-numeric input tested",
          "Large value tested",
          "Each case linked to what it proves",
        ],
        explanation: "Boundary analysis is where the marks are; a list without the just-outside values is incomplete.",
        ao: "AO2",
      },
    ],
  },
  {
    component: "Digital Software Development",
    ref: "DSD 8 — Change, maintenance and support",
    title: "Changing, maintaining and supporting software",
    summary:
      "What happens after release: corrective, adaptive and perfective change, refactoring safely, deployment, support and deprecation.",
    minutes: 45,
    objectives: [
      "Distinguish corrective, adaptive, perfective and preventive maintenance",
      "Explain how to refactor safely with tests",
      "Describe a deployment process with a rollback route",
      "Explain how a support team triages and resolves incidents",
      "Explain how to deprecate and retire a feature or system",
    ],
    keyTerms: [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance",
      "Refactoring",
      "Technical debt",
      "Deployment",
      "Rollback",
      "Blue-green deployment",
      "Feature flag",
      "Service desk",
      "Deprecation",
    ],
    notes: `## Four kinds of maintenance

- **Corrective** — fixing defects found in use.
- **Adaptive** — changing the software because the environment changed: a new browser, an API version, a tax rule.
- **Perfective** — improving performance, usability or maintainability without fixing a fault.
- **Preventive** — reducing future risk: patching, adding tests, updating dependencies.

Most of the lifetime cost of software is here, not in the first build. A system that is hard to change becomes expensive the moment it is released.

## Technical debt

Shortcuts taken to ship quickly — no tests, duplicated logic, a hard-coded value — are **technical debt**: they borrow time now and charge interest on every future change. Some debt is a sensible decision; the problem is undocumented debt that nobody plans to repay. Record it, size it, and schedule it, or it becomes the reason nothing can be changed safely.

## Refactoring

**Refactoring** improves structure without changing behaviour. It is only safe with tests that would fail if behaviour changed.

The discipline: make a small change, run the tests, commit. Never mix a refactor with a functional change in the same commit, or a failure cannot be attributed. Rename for clarity, extract functions, remove duplication, delete dead code.

## Deployment

- **Automated build and test** on every change.
- **Staged environments** — development, test, staging, production — with production data never copied into test.
- **Rollback route** — the previous version must be restorable in minutes.
- **Blue-green or canary** — run the new version alongside the old and switch or ramp traffic, so a fault affects a fraction of users.
- **Feature flags** — deploy the code dark, enable it deliberately, disable it instantly.
- **Database changes** — migrate forwards and backwards, and never drop a column in the same release that stops using it.

## Support

A **service desk** records every incident with a reference, the affected user, the symptom and the time. Triage assigns severity by impact and urgency: a whole service down for everyone outranks a single user's formatting issue, regardless of who is shouting.

Good support practice: reproduce before fixing, check recent changes first (most incidents follow a change), communicate an ETA rather than going silent, record the cause in a knowledge base, and feed recurring incidents back into the backlog as defects or improvements.

## Deprecation

Retiring something needs a plan: announce it, give a date, provide the replacement, warn users of the feature directly, monitor remaining usage, then remove it. Deleting a feature without warning breaks trust and, in a commercial product, contracts.`,
    misconceptions: [
      "Thinking maintenance is only bug fixing; most of it is adaptation and improvement.",
      "Refactoring without tests, which is not refactoring but rewriting with risk.",
      "Believing a rollback plan exists because version control exists — the deployment must actually be reversible.",
      "Removing a feature without notice and calling it a cleanup.",
    ],
    examTips: [
      "Name the maintenance category and give an example from the scenario.",
      "For deployment questions, mention the rollback and the test gate.",
      "For support, use triage by impact and urgency.",
    ],
    assessmentObjectives: ["AO2", "AO3"],
    cards: [
      {
        front: "Name the four categories of software maintenance.",
        back: "Corrective, adaptive, perfective and preventive.",
        difficulty: "easy",
      },
      {
        front: "What is technical debt?",
        back: "The future cost created by a shortcut taken now — missing tests, duplication, hard-coded values — which charges interest on every later change.",
        difficulty: "medium",
      },
      {
        front: "Why must a refactor be separated from a functional change?",
        back: "So that a test failure can be attributed to one cause; mixing them makes the fault ambiguous.",
        difficulty: "medium",
      },
      {
        front: "What is a blue-green deployment?",
        back: "Running the new version alongside the old and switching traffic to it, so a fault can be reversed by switching back.",
        difficulty: "medium",
      },
      {
        front: "How is an incident triaged?",
        back: "By impact and urgency, so the greatest harm to the most users is addressed first.",
        difficulty: "easy",
      },
    ],
    questions: [
      {
        type: "scenario",
        difficulty: "hard",
        marks: 6,
        prompt:
          "A released payroll system has a bug that pays the wrong overtime rate for 40 staff. The team has no automated tests and the code is duplicated in three places. Explain how you would fix it safely and what you would change for the future.",
        answer:
          "First, contain: notify payroll so affected payments can be corrected before the run, and record the incident. Then reproduce the fault in a test environment with a known input, identify which of the three duplicated copies is live, and write a test that fails on the wrong rate before changing anything. Fix the calculation in one place, run the test, then remove the duplication so there is a single source of truth — treating that as a separate, tested refactor. Deploy with a rollback route and verify against a sample of real cases before the next pay run. For the future: add automated tests around the payroll calculations, remove the duplication, and add a release check that reconciles a sample of calculated pay against expected figures.",
        markPoints: [
          "Contain and communicate before fixing",
          "Reproduce the defect",
          "Write a failing test first",
          "Fix in one place and remove duplication",
          "Deploy with rollback and verify against samples",
          "Prevent recurrence with automated tests and a reconciliation check",
        ],
        explanation: "Order matters: contain, reproduce, test, fix, verify, prevent.",
        ao: "AO3",
      },
    ],
  },
];

export const digitalSoftwareDevelopment = {
  slug: "digital-software-development",
  subjectName: "Digital Software Development",
  title: "T Level Technical Qualification in Digital Software Development",
  awardingBody: "Pearson Edexcel",
  code: "610/5801/4",
  routeArea: "Digital",
  version: "Version 1.1 (August 2026) — Generation 2, first teaching September 2025",
  specUrl: "https://qualifications.pearson.com/en/qualifications/t-levels/digital-software-development.html",
  examSeries: "Summer 2027",
  sortOrder: 32,
  summary:
    "The Generation 2 Digital core — problem solving, programming, emerging issues, legislation, business context, environments and security — plus the Digital Software Development specialism: requirements, design, implementation in two languages, testing, collaboration and maintenance.",
  contentNote:
    "Written for revision by the Ascend team against the Pearson Generation 2 specification (v1.1, August 2026) and the qualification description. It is not specification wording and not official assessment material. This qualification replaces the earlier Digital Production, Design and Development T Level; content here follows the September 2025 specification only.",
  specialisms: ["Digital Software Development"],
  components: [
    {
      name: "Core component — examined content",
      kind: "core_exam",
      weight: "50% of the qualification",
      description:
        "The shared Digital core, assessed by Core Paper 1 (30% of the core), Core Paper 2 (30% of the core) and the employer-set project (40% of the core).",
    },
    {
      name: "Employer-set project",
      kind: "esp",
      description:
        "Employer-set project assessing the core skills synoptically, externally set and marked by Pearson.",
    },
    {
      name: "Digital Software Development",
      kind: "occupational_specialism",
      weight: "50% of the qualification",
      description:
        "The single occupational specialism, 630 GLH, assessed by a Pearson-set assignment marked externally: requirements, ethical and legal practice, research, design, collaborative creation, implementation in at least two languages, testing, and maintenance.",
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
      paper: "Digital Software Development — occupational specialism assignment",
      assessment_type: "other",
      note: "50% of the qualification. Pearson-set and externally marked. Duration and dates are set by Pearson.",
    },
  ],
  resources: [
    {
      title: "Pearson T Level Digital Software Development — specification (v1.1, August 2026)",
      kind: "specification",
      url: "https://qualifications.pearson.com/content/dam/pdf/TLevels/digital-software-development/2025/specification-and-sample-assessment-materials/digital-dsd-specification.pdf",
      note: "Generation 2 specification, first teaching September 2025. Core content, occupational specialism content areas and command words.",
    },
    {
      title: "Pearson qualification page — Digital Software Development (610/5801/4)",
      kind: "guidance",
      url: "https://qualifications.pearson.com/en/qualifications/t-levels/digital-software-development.html",
      note: "Current specification, sample assessment materials and teaching resources.",
    },
  ],
  topics: [...digitalCore, ...specialismTopics],
};