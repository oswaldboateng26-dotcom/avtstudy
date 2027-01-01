/**
 * People 1–3. Nine lessons on communication, teams and motivation, leadership,
 * employment law, recruitment, inclusion, wellbeing, development and teamwork.
 */
export const peopleVisuals = {
  "People 1|l1": [
    {
      type: "comparison-grid",
      title: "Channels compared by what they carry",
      caption: "A channel is chosen for the message, not for the sender's habit.",
      howToRead: "Read across a row. The richer the channel, the more it carries tone and meaning — and the more it interrupts.",
      columns: ["Face to face", "Video call", "Phone", "Email", "Written notice"],
      rows: [
        { criterion: "Carries tone and nuance", values: ["Fully: words, voice and expression", "Mostly, unless the connection is poor", "Voice only", "None: wording alone", "None, and no immediate reply"] },
        { criterion: "Speed of feedback", values: ["Immediate", "Immediate", "Immediate", "Delayed and easy to misread", "Slow, and cannot check understanding"] },
        { criterion: "Creates a record", values: ["Only if minuted", "Only if minuted or recorded", "No", "Yes, automatically", "Yes, and it can be displayed"] },
        { criterion: "Best for", values: ["Bad news, appraisal, sensitive conversations", "A team spread across sites", "Something urgent that needs an answer", "Instructions, confirmations, routine updates", "Formal notices and statutory information"] },
      ],
    },
  ],
  "People 2|l1": [
    {
      type: "quadrant",
      title: "Herzberg: two separate scales",
      caption: "Motivation and dissatisfaction are not opposite ends of one scale: they are two different scales.",
      howToRead:
        "The horizontal axis is hygiene (the conditions around the work); the vertical is motivation (the work itself). Removing dissatisfaction does not create motivation.",
      xLabel: "hygiene",
      yLabel: "motivation",
      xEnds: ["poor", "good"],
      yEnds: ["low", "high"],
      cells: [
        { label: "Frustrated but engaged", detail: "Good motivation, poor conditions: the work itself satisfies, but pay or policy is driving people out." },
        { label: "Motivated", detail: "Good conditions and good motivation: the aim, and it needs both scales held." },
        { label: "Disengaged", detail: "Poor conditions and low motivation: fix the hygiene first, then the work itself." },
        { label: "Comfortable but flat", detail: "Good conditions, low motivation: the classic result of fixing only pay and policy." },
      ],
    },
    {
      type: "sorter",
      interactive: true,
      title: "Motivators or hygiene factors?",
      instructions:
        "Sort each workplace factor into Herzberg's two groups. A hygiene factor can cause dissatisfaction but cannot motivate on its own.",
      buckets: [
        { id: "motivator", label: "Motivator", detail: "Comes from the work itself." },
        { id: "hygiene", label: "Hygiene factor", detail: "Comes from the conditions around the work." },
      ],
      items: [
        { id: "achievement", label: "A completed piece of work being recognised", bucket: "motivator", why: "Achievement and recognition come from the work, so they motivate." },
        { id: "pay", label: "A pay rise to the market rate", bucket: "hygiene", why: "Pay removes dissatisfaction when it is fair; raising it further does not sustain motivation." },
        { id: "responsibility", label: "Being trusted with a whole process", bucket: "motivator", why: "Responsibility and autonomy are motivators." },
        { id: "policy", label: "A clear, fairly applied leave policy", bucket: "hygiene", why: "Policy is a condition of work: unfairness demotivates, fairness only prevents dissatisfaction." },
        { id: "growth", label: "A route to a more senior role", bucket: "motivator", why: "Advancement and growth are motivators in Herzberg's model." },
      ],
    },
    {
      type: "comparison-grid",
      title: "Tuckman: what a team needs at each stage",
      caption: "The same leadership behaviour that helps a forming team will hold a storming team back.",
      howToRead: "Read down the first column for the stage, then across for what the team needs from its manager.",
      columns: ["What the team does", "What the manager does"],
      rows: [
        { criterion: "Forming", values: ["Polite, uncertain, waiting for direction", "Set purpose, roles and the ground rules clearly"] },
        { criterion: "Storming", values: ["Disagreement about roles, standards and influence", "Surface the conflict and agree how decisions are made"] },
        { criterion: "Norming", values: ["Working habits and trust establish", "Step back, and let the team's own norms hold"] },
        { criterion: "Performing", values: ["Delivers with little supervision", "Delegate real authority and remove obstacles"] },
        { criterion: "Adjourning", values: ["The task ends or the team breaks up", "Capture what was learned and recognise the work"] },
      ],
    },
  ],
  "People 3|l1": [
    {
      type: "comparison-grid",
      title: "Approaches to managing and leading people",
      caption: "A style is a choice about how much say the team has, and the situation should decide it.",
      howToRead: "Read across a row to compare the same question against each approach.",
      columns: ["Directive", "Coaching", "Supportive", "Delegating"],
      rows: [
        { criterion: "Who decides", values: ["The manager", "The manager, after the person's input", "The person, with the manager's support", "The person"] },
        { criterion: "Best when", values: ["Urgent, high risk, or the person is new", "The person is capable but building confidence", "The person is skilled but the work is stressful", "The person is experienced and trusted"] },
        { criterion: "Main risk", values: ["Compliance without commitment", "Slow when a decision is urgent", "Drift if standards are not kept", "The person feels abandoned if support disappears"] },
      ],
    },
  ],
  "People 3|l2": [
    {
      type: "stage-flow",
      title: "The employee lifecycle",
      caption: "Legal duties attach at every stage, and most claims arise from the stages managers treat as paperwork.",
      howToRead: "Read left to right. The duties at each stage carry into the next: a contract agreed at recruitment sets the terms for the whole employment.",
      stages: [
        { label: "Recruitment", detail: "A lawful advert, consistent shortlisting and no unlawful questions at interview." },
        { label: "Contract and induction", detail: "The principal written statement on day one and the wider statement within two months, plus the policies the person must follow." },
        { label: "Employment", detail: "Pay, hours, leave, health and safety, and fair treatment throughout." },
        { label: "Change or concern", detail: "Any change to terms needs agreement; a concern needs a fair process and a hearing." },
        { label: "Ending employment", detail: "Notice, a lawful reason, and the correct procedure, or the dismissal may be unfair." },
      ],
    },
    {
      type: "ladder",
      title: "Addressing conduct: the usual sequence",
      caption: "Read upwards. The formal stages are reached only when the earlier ones have not worked.",
      howToRead: "Each rung is a stronger step. Skipping the investigation and the hearing is what usually makes a dismissal unfair: gross misconduct can end employment without earlier warnings, but it still needs a fair procedure.",
      startLabel: "Earliest step",
      steps: [
        { label: "Informal conversation", detail: "Raise the concern, agree the standard expected, and record that it happened." },
        { label: "Investigation", detail: "Establish the facts before deciding anything, with the person told what is alleged." },
        { label: "Formal meeting with the right to be accompanied", detail: "The allegation is put, the person answers, and the outcome is confirmed in writing." },
        { label: "Warning or improvement period", detail: "A first warning is normally time-limited, with a clear standard and review date." },
        { label: "Dismissal, with a right of appeal", detail: "Only after a fair process, and only where the policy and the law allow it." },
      ],
    },
  ],
  "People 3|l3": [
    {
      type: "stage-flow",
      title: "Recruitment from need to offer",
      caption: "Each stage exists to make the next one fair and defensible.",
      howToRead: "Read in order. Skipping the job description makes shortlisting subjective, and the decision becomes hard to justify.",
      stages: [
        { label: "Define the role", detail: "A job description and person specification, with only the criteria the job needs." },
        { label: "Plan the workforce", detail: "Decide whether the need is permanent, fixed-term, part-time or an apprenticeship." },
        { label: "Advertise", detail: "Reach the widest lawful pool, and state the terms and the process honestly." },
        { label: "Shortlist and interview", detail: "Score every applicant against the same criteria, and keep the evidence." },
        { label: "Offer and contract", detail: "Conditional offer, checks, then written particulars and induction." },
      ],
    },
    {
      type: "comparison-grid",
      title: "Contract types and what each commits the employer to",
      caption: "The contract type decides how much work the employer must offer and how secure the person's hours are.",
      howToRead: "Read across a row to compare the same question against each contract type.",
      columns: ["Permanent", "Fixed-term", "Zero hours", "Apprenticeship"],
      rows: [
        { criterion: "Guaranteed work", values: ["Yes, with notice", "For the term of the contract", "No hours are guaranteed", "Yes, for the apprenticeship term"] },
        { criterion: "Ends when", values: ["Notice is given or the role ends lawfully", "The term ends, or earlier by notice", "There is no work to offer", "The apprenticeship is completed"] },
        { criterion: "Main legal point", values: ["Many rights from day one; some, such as ordinary unfair dismissal, need six months' service", "Must not be treated less favourably than a comparable permanent employee", "Exclusivity terms are unenforceable", "Must combine work with off-the-job training"] },
      ],
    },
  ],
  "People 3|l4": [
    {
      type: "comparison-grid",
      title: "Four kinds of unlawful treatment under the Equality Act 2010",
      caption: "These are different things, and naming the right one is what earns the mark.",
      howToRead: "Read across a row to compare the same question against each kind of treatment.",
      columns: ["Direct discrimination", "Indirect discrimination", "Harassment", "Victimisation"],
      rows: [
        { criterion: "What it is", values: ["Treating someone worse because of a protected characteristic", "A rule that applies to everyone but disadvantages one group", "Unwanted conduct that violates dignity or creates a hostile environment", "Treating someone badly because they complained or gave evidence"] },
        { criterion: "Example", values: ["Rejecting a candidate because of their age", "Requiring full-time hours for a role that could be done part-time", "Repeated 'jokes' about a colleague's religion", "Excluding a colleague because they complained about discrimination"] },
        { criterion: "Can it be justified?", values: ["Generally no, though age discrimination can be objectively justified and narrow occupational requirements exist", "Yes, if it is a proportionate means of achieving a legitimate aim", "No", "No"] },
      ],
    },
  ],
  "People 3|l5": [
    {
      type: "ladder",
      title: "Responding to pressure: from early signs to formal support",
      caption: "Read upwards. The higher rungs are for when the earlier ones have not been enough.",
      howToRead: "Each rung is a stronger response. Most pressure is resolved at the lower rungs if it is noticed early.",
      startLabel: "Earliest response",
      steps: [
        { label: "Notice the change", detail: "Altered hours, withdrawn behaviour or falling quality — the earliest and most useful signal." },
        { label: "A supportive conversation", detail: "Ask, listen, and agree one practical change. Do not diagnose." },
        { label: "Adjust the work", detail: "Temporary changes to workload, hours or deadlines, recorded so they are reviewed." },
        { label: "Signpost professional support", detail: "Employee assistance programme, GP or occupational health — with confidentiality respected." },
        { label: "Formal support or referral", detail: "Occupational health assessment, phased return or reasonable adjustments, documented and reviewed." },
      ],
    },
  ],
  "People 3|l6": [
    {
      type: "stage-flow",
      title: "Induction: the first weeks that decide retention",
      caption: "Induction is a planned sequence, not a morning of paperwork.",
      howToRead: "Read in order. Each stage answers a question a new starter actually has.",
      stages: [
        { label: "Before day one", detail: "Contract, equipment, access and a named contact, so the first day is not spent waiting." },
        { label: "First day", detail: "Welcome, the team, the practical basics and the health and safety essentials." },
        { label: "First weeks", detail: "Role training, the standards expected, and who to ask for what." },
        { label: "First review", detail: "A short, honest conversation at about six weeks: what is clear, what is not." },
        { label: "Onward development", detail: "Objectives, CPD plan and the next qualification or skill." },
      ],
    },
    {
      type: "cycle",
      title: "The CPD cycle",
      caption: "Continuous professional development is a cycle of evidence, not a certificate collection.",
      howToRead: "Follow the stages in order. Stage 4 feeds the next stage 1, so development is planned from evidence of need.",
      steps: [
        { label: "Identify the need", detail: "From the role, the objectives and the person's own ambition — not from what is on offer." },
        { label: "Plan the learning", detail: "Choose a method: course, coaching, shadowing, a stretch project." },
        { label: "Apply it in the work", detail: "Use it on a real task, which is where learning becomes capability." },
        { label: "Review the effect", detail: "Judge the change in performance, then set the next need." },
      ],
    },
  ],
  "People 3|l7": [
    {
      type: "swimlane",
      title: "Where team communication breaks down",
      caption: "Work can fail at the handover even when everyone is trying hard.",
      howToRead: "Each row is a role and each column a step. Wherever the next step sits in a different row, information has to be passed on, and that is where it can be lost.",
      lanes: ["Team lead", "Team member", "Colleague on leave", "Customer"],
      steps: [
        { label: "Sets the week's priorities", lane: "Team lead", detail: "Monday briefing, in writing as well as spoken." },
        { label: "Records progress", lane: "Team member", detail: "In the shared board, not in a private notebook." },
        { label: "Hands over open work", lane: "Colleague on leave", detail: "Written handover with the next action and the deadline." },
        { label: "Asks for an update", lane: "Customer", detail: "Only possible if the team's record is current." },
        { label: "Closes the loop", lane: "Team member", detail: "Confirms the outcome, so nobody has to chase." },
      ],
    },
  ],
};