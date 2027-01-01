/**
 * Quality and compliance, policies and procedures, and business behaviours:
 * nine lessons, including the PDSA cycle, the inspection ladder and the
 * documents administrators actually work from.
 */
export const qualityVisuals = {
  "Quality Compliance 1|l1": [
    {
      type: "cycle",
      title: "The PDSA improvement cycle",
      caption: "Plan, Do, Study, Act — and then the next cycle begins from what Act decided.",
      howToRead: "Follow the stages in order. Stage 4 decides whether to adopt, adapt or abandon, which sets up the next Plan.",
      steps: [
        { label: "Plan", detail: "Define the problem and predict what the change will do." },
        { label: "Do", detail: "Run the change on a small scale and record what happened." },
        { label: "Study", detail: "Compare the result with the prediction and explain the difference." },
        { label: "Act", detail: "Adopt, adapt or abandon, then start again with what you learned." },
      ],
    },
    {
      type: "process-stepper",
      interactive: true,
      title: "Walk through one PDSA cycle",
      instructions: "Move through the stages of a single improvement cycle on a real problem: invoices taking twelve days.",
      steps: [
        { label: "Plan", detail: "Baseline is twelve days from receipt to payment.", why: "Without a baseline there is nothing to compare the result with." },
        { label: "Do", detail: "Email invoices straight to a shared inbox for two weeks.", why: "A small trial limits the damage if the change is wrong." },
        { label: "Study", detail: "Average falls to nine days; two invoices were still misrouted.", why: "The prediction is compared with what actually happened, including what went wrong." },
        { label: "Act", detail: "Adopt the inbox, add a routing rule, and plan the next cycle.", why: "Act decides adopt, adapt or abandon — and starts the next cycle." },
      ],
    },
  ],
  "Quality Compliance 2|l1": [
    {
      type: "swimlane",
      title: "A subject access request, stage by stage",
      caption: "A data request has a lawful deadline, so the process has to be owned at every step.",
      howToRead: "Each row is a role and each column a step. The steps in one lane are the ones that role controls.",
      lanes: ["Requester", "Administrator", "Data protection lead", "Records owner"],
      steps: [
        { label: "Makes the request", lane: "Requester", detail: "Verbally or in writing, including on social media, and it does not have to use the words 'subject access'." },
        { label: "Logs and acknowledges", lane: "Administrator", detail: "Dated on receipt, which starts the one-month clock." },
        { label: "Checks identity and scope", lane: "Data protection lead", detail: "Only the requester's own data, and any exemptions recorded." },
        { label: "Gathers the records", lane: "Records owner", detail: "A reasonable and proportionate search of every place the data may be held, and the search recorded." },
        { label: "Reviews and responds", lane: "Data protection lead", detail: "Third-party data redacted, the response sent and the file kept." },
      ],
    },
    {
      type: "artefact",
      title: "An audit trail that stands up",
      caption: "An audit trail is evidence that something happened, by whom, and when — not a summary written afterwards.",
      howToRead: "The numbered marks show what an auditor looks for in the record itself.",
      documentTitle: "Access and change log — extract",
      documentMeta: "Illustrative",
      fields: [
        { label: "Record", value: "Supplier record 4471 — bank details", callout: 1 },
        { label: "Changed by", value: "A. Patel (finance administrator)", callout: 2 },
        { label: "When", value: "14 March, 09:42", callout: 3 },
        { label: "Approved by", value: "Finance manager, 14 March, 10:15", callout: 4 },
        { label: "Reason", value: "Supplier notified a change of account; verified by call-back" },
      ],
      callouts: [
        { number: 1, label: "What changed", detail: "Named precisely enough to find the record again." },
        { number: 2, label: "Who", detail: "A named individual account, never a shared login." },
        { number: 3, label: "When", detail: "A timestamp from the system, not a date typed later." },
        { number: 4, label: "Second approval", detail: "A sensitive change is checked by someone else, and that check is recorded." },
      ],
    },
  ],
  "Quality Compliance 2|l2": [
    {
      type: "comparison-grid",
      title: "Standard, certification, accreditation and assurance",
      caption: "A standard sets the requirements, certification checks an organisation against them, and accreditation checks the checker.",
      howToRead: "Read across a row to keep the four ideas separate. Some sector schemes also use the word accreditation for approving an organisation directly.",
      columns: ["Standard (e.g. ISO 9001)", "Certification", "Accreditation", "Continuous assurance"],
      rows: [
        { criterion: "What it is", values: ["A published set of requirements", "An independent assessment that an organisation meets the standard", "Formal recognition that a certification or inspection body is competent", "The organisation's own ongoing checking"] },
        { criterion: "Who does it", values: ["A standards body such as ISO or BSI", "A certification body", "A national accreditation body: UKAS in the UK", "The organisation itself"] },
        { criterion: "How long it lasts", values: ["Until the standard is revised", "For a set cycle, with surveillance audits", "While the body keeps passing its assessments", "Continuous"] },
        { criterion: "What it shows", values: ["What is required", "The system met the standard when audited", "The certificate comes from a competent body", "Performance is being watched now"] },
      ],
    },
  ],
  "Quality Compliance 2|l3": [
    {
      type: "ladder",
      title: "Regulatory enforcement powers",
      caption: "Enforcement often starts with support, but a regulator can act at a higher level straight away when the harm or risk is serious.",
      howToRead: "Read upwards. Each rung is a stronger intervention than the one below it. Powers differ between regulators, and not every regulator has every power shown.",
      startLabel: "Earliest intervention",
      steps: [
        { label: "Advice and guidance", detail: "The regulator explains the duty and what compliance looks like." },
        { label: "Improvement notice", detail: "A formal requirement to put something right within a stated period." },
        { label: "Financial penalty", detail: "A monetary sanction, usually with the reasoning published." },
        { label: "Restriction or suspension", detail: "A regulated activity is limited or stopped until the problem is fixed." },
        { label: "Prosecution", detail: "Reserved for serious or persistent breaches; decided by a court." },
      ],
    },
    {
      type: "artefact",
      title: "The evidence file an inspector asks for",
      caption: "Readiness is a file that exists before the inspector arrives.",
      howToRead: "The numbered marks show the four things that are most often missing.",
      documentTitle: "Inspection evidence — contents",
      documentMeta: "Illustrative",
      fields: [
        { label: "Policy and procedure", value: "Current version, with the review date and the approver", callout: 1 },
        { label: "Records of checks", value: "Completed check sheets for the last 12 months", callout: 2 },
        { label: "Training evidence", value: "Who was trained, when, and by whom", callout: 3 },
        { label: "Actions from the last inspection", value: "Each action, its owner and its completion", callout: 4 },
        { label: "Complaints and incidents", value: "Logged, investigated and reviewed for patterns" },
      ],
      callouts: [
        { number: 1, label: "Controlled version", detail: "An out-of-date policy on the shelf is a finding in itself." },
        { number: 2, label: "Evidence of practice", detail: "The policy says what should happen; the checks show what did." },
        { number: 3, label: "Competence", detail: "Training records prove the staff could meet the standard." },
        { number: 4, label: "Closed loop", detail: "The last inspection's actions are the first thing checked again." },
      ],
    },
  ],
  "Core — Policies and procedures|l1": [
    {
      type: "stage-flow",
      title: "From policy to form",
      caption: "Read in order: each level is more specific, and each must be consistent with the one before it.",
      howToRead:
        "A policy states the position; a procedure says who does what; a work instruction says how one task is done; a form records that it happened.",
      stages: [
        { label: "Policy", detail: "The organisation's position and the principles it will follow, approved by the board." },
        { label: "Procedure", detail: "The steps, responsibilities and timescales that put the policy into practice." },
        { label: "Work instruction", detail: "How one task is carried out, in enough detail for a new starter to follow." },
        { label: "Form or record", detail: "The evidence that the procedure was followed, with a date and a name." },
      ],
    },
    {
      type: "artefact",
      title: "The parts of a usable policy",
      caption: "A policy without an owner and a review date is a document nobody is accountable for.",
      howToRead: "The numbered marks show the parts an auditor or inspector checks first.",
      documentTitle: "Records management policy — extract",
      documentMeta: "Illustrative",
      fields: [
        { label: "Purpose and scope", value: "Applies to every record the organisation creates or holds", callout: 1 },
        { label: "Owner", value: "Information governance lead", callout: 2 },
        { label: "Version and approval", value: "v3.1, approved by the board on 2 September", callout: 3 },
        { label: "Review date", value: "Annually, or sooner if the law changes", callout: 4 },
        { label: "Related procedures", value: "Retention schedule; subject access; data breach" },
      ],
      callouts: [
        { number: 1, label: "Scope", detail: "Who and what it applies to, so nobody has to guess." },
        { number: 2, label: "Owner", detail: "A named role responsible for keeping it current." },
        { number: 3, label: "Controlled version", detail: "Version and approval show which copy is authoritative." },
        { number: 4, label: "Review date", detail: "A policy that is never reviewed drifts out of date silently." },
      ],
    },
  ],
  "Business Behaviours|l1": [
    {
      type: "comparison-grid",
      title: "Adapting your style without changing your message",
      caption: "The message stays the same; the register, pace and detail change with the audience.",
      howToRead: "Read across a row to compare the same feature of communication against each audience.",
      columns: ["Senior manager", "New starter", "External customer", "Colleague in another team"],
      rows: [
        { criterion: "What they need first", values: ["The decision and its cost or risk", "What to do, and where to find things", "The outcome and the next step", "What you need from them, and by when"] },
        { criterion: "Level of detail", values: ["Summary, with the detail available", "Step by step", "Only what affects them", "Enough to act correctly"] },
        { criterion: "Tone", values: ["Concise and evidence-led", "Encouraging and clear", "Courteous and plain", "Direct and collaborative"] },
        { criterion: "Common mistake", values: ["Burying the decision in background", "Assuming knowledge they cannot have", "Using internal jargon", "Assuming they know the context"] },
      ],
    },
  ],
  "Business Behaviours|l2": [
    {
      type: "ladder",
      title: "Pressure, and what to do about it",
      caption: "Read upwards. The earlier rung you act on, the less the pressure costs.",
      howToRead: "Each rung is a stronger response. Acting only at the top rung is how a manageable workload becomes an absence.",
      startLabel: "Earliest signal",
      steps: [
        { label: "Notice the signal", detail: "Working longer, skipping breaks, snapping at people, or tasks taking longer than they should." },
        { label: "Name it", detail: "Say what is happening and what is causing it, to yourself and to your manager." },
        { label: "Reprioritise", detail: "Agree what will not be done this week. A list that cannot be finished is a plan that has failed." },
        { label: "Ask for help", detail: "Support, training, a deadline moved, or work shared — asking early is a professional act." },
        { label: "Recover deliberately", detail: "Take the break and the leave, and protect the time that rebuilds capacity." },
      ],
    },
  ],
  "Business Behaviours|l3": [
    {
      type: "artefact",
      title: "What a code of conduct actually says",
      caption: "A code is only useful if it tells you what to do in a situation you might really face.",
      howToRead: "The numbered marks show the parts that make a code usable rather than decorative.",
      documentTitle: "Code of conduct — extract",
      documentMeta: "Illustrative",
      fields: [
        { label: "Scope", value: "Everyone working for or on behalf of the organisation", callout: 1 },
        { label: "Expected behaviour", value: "Honesty in records; respect for colleagues and customers; no conflicts of interest undeclared", callout: 2 },
        { label: "Gifts and hospitality", value: "Declare anything over £25; never accept cash", callout: 3 },
        { label: "Speaking up", value: "Raise a concern with your manager, or with the nominated officer if the concern involves them", callout: 4 },
        { label: "Consequences", value: "Breach may lead to disciplinary action, and to referral where the law requires it" },
      ],
      callouts: [
        { number: 1, label: "Who it binds", detail: "Including contractors and agency staff, or it does not cover the real risks." },
        { number: 2, label: "Behaviour, not values", detail: "Stated as what you do, not as an adjective." },
        { number: 3, label: "A workable threshold", detail: "A specific limit means people do not have to judge it themselves." },
        { number: 4, label: "A route that works", detail: "An alternative to the line manager, for when the concern involves them." },
      ],
    },
    {
      type: "ladder",
      title: "Testing an ethical decision",
      caption: "Read upwards. If the answer at any rung is uncomfortable, the decision needs rethinking.",
      howToRead: "These are tests, not stages: apply all four to the same decision before acting.",
      startLabel: "First test",
      steps: [
        { label: "Is it lawful?", detail: "The minimum bar. Lawful is not the same as right." },
        { label: "Is it consistent with our policy and code?", detail: "A decision that needs the policy ignored is a decision to escalate." },
        { label: "Would I be content to explain it publicly?", detail: "The transparency test: if it only works because nobody knows, it does not work." },
        { label: "Who is affected, and have I weighed their interest?", detail: "The stakeholder test, including the people with least power." },
      ],
    },
  ],
  "Business Behaviours|l4": [
    {
      type: "comparison-grid",
      title: "Building trust: behaviour and its effect",
      caption: "Trust is built from observable behaviour, not from intent.",
      howToRead: "Read across a row: the behaviour on the left is what the other person actually experiences.",
      columns: ["What you do", "What the other person concludes"],
      rows: [
        { criterion: "Reliability", values: ["You do what you said, by the date you said", "This person can be planned around"] },
        { criterion: "Competence", values: ["You know the process and check your own work", "The work can be handed over safely"] },
        { criterion: "Candour", values: ["You say when something has gone wrong, early", "Problems will reach me before they become crises"] },
        { criterion: "Confidentiality", values: ["You do not repeat what was said in confidence", "It is safe to tell you the difficult thing"] },
        { criterion: "Consistency", values: ["You treat people the same way when it is inconvenient", "I am not guessing which version of you I will get"] },
      ],
    },
  ],
};