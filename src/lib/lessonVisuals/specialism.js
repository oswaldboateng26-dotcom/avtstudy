/**
 * The three occupational specialisms, one topic each, plus their two lessons
 * per specialism. These are specialism lessons: nothing here repeats core
 * teaching, and nothing core is taught as if it were specialism content.
 */
export const specialismVisuals = {
  "BS 1.1|l1": [
    {
      type: "stage-flow",
      title: "The record lifecycle",
      caption: "A record is only useful, and only lawful, if every stage is handled deliberately.",
      howToRead:
        "Read left to right. The disposal decision is a stage, not an afterthought: it decides whether the record is destroyed, archived or kept.",
      stages: [
        { label: "Capture", detail: "The record is created or received, and its purpose and owner are identified." },
        { label: "Classify", detail: "It is named and filed against the classification scheme, so it can be found and its retention applied." },
        { label: "Use and share", detail: "Access is on a need-to-know basis; sharing is logged where the information is sensitive." },
        { label: "Retain", detail: "It is kept for the retention period the law and the organisation require, and no longer." },
        { label: "Dispose", detail: "Destroyed securely, or transferred to archive, with the disposal recorded." },
      ],
    },
    {
      type: "stage-order",
      interactive: true,
      title: "Put the record lifecycle in order",
      instructions: "Use the arrows to order the stages, then check. Think about what has to happen before a record can be found again.",
      stages: [
        { id: "capture", label: "Capture", detail: "Create or receive the record." },
        { id: "classify", label: "Classify and file", detail: "Name it against the scheme." },
        { id: "use", label: "Use and share", detail: "Access on a need-to-know basis." },
        { id: "retain", label: "Retain", detail: "Keep for the required period." },
        { id: "dispose", label: "Dispose", detail: "Destroy securely or archive, and record it." },
      ],
    },
  ],
  "BS 1.2|l1": [
    {
      type: "quadrant",
      title: "Eisenhower: sorting competing priorities",
      caption: "Urgency and importance are different things, and only one of them should decide your day.",
      howToRead: "Place each task by importance (bottom to top) and urgency (left to right), then use the action named in that cell.",
      xLabel: "urgency",
      yLabel: "importance",
      xEnds: ["low", "high"],
      yEnds: ["low", "high"],
      cells: [
        { label: "Schedule", detail: "Important, not urgent: plan a time for it, or it becomes a crisis." },
        { label: "Do now", detail: "Important and urgent: handle it yourself, today." },
        { label: "Drop", detail: "Neither important nor urgent: it is the busywork that fills the day." },
        { label: "Delegate", detail: "Urgent, not important to you: someone else can act, with a clear instruction." },
      ],
    },
    {
      type: "swimlane",
      title: "Where a meeting's time actually goes",
      caption: "Most of the delay sits between the lanes, where the item waits for someone to act.",
      howToRead: "Each row is a role and each column is a step. Each step sits in the row of the role that owns it; waiting builds up where the next step moves to a different row.",
      lanes: ["Chair", "Administrator", "Attendees"],
      steps: [
        { label: "Sets the agenda", lane: "Chair", detail: "Circulated with the papers, with a time against each item." },
        { label: "Issues papers", lane: "Administrator", detail: "Three clear days before the meeting." },
        { label: "Reads papers", lane: "Attendees", detail: "Skipped by half the room, which is where the meeting overruns." },
        { label: "Takes minutes", lane: "Administrator", detail: "Decisions and actions recorded, with owners." },
        { label: "Chases actions", lane: "Administrator", detail: "Chased between meetings, not at the next one." },
      ],
    },
  ],
  "BI 1.1|l1": [
    {
      type: "swimlane",
      title: "Mapping the process before fixing it",
      caption: "You cannot improve a process you have not drawn.",
      howToRead: "Each row is a role and each column a step. The steps that sit in one lane are the ones that role controls.",
      lanes: ["Customer", "Administrator", "Supervisor", "Finance"],
      steps: [
        { label: "Reports a problem", lane: "Customer", detail: "By phone, in the middle of the day." },
        { label: "Logs the case", lane: "Administrator", detail: "Written on a paper form, then typed later." },
        { label: "Approves a refund", lane: "Supervisor", detail: "Approval waits until the supervisor is on site." },
        { label: "Processes the refund", lane: "Finance", detail: "Next payment run, which may be a week away." },
        { label: "Confirms to the customer", lane: "Administrator", detail: "Only after finance confirms, so the customer hears nothing for days." },
      ],
    },
    {
      type: "process-stepper",
      interactive: true,
      title: "Five whys from a symptom to a cause",
      instructions:
        "Move one step at a time. Each answer must be checked against evidence, or the chain is a guess. Five is a guide: stop when you reach a cause you can fix, which here takes three whys.",
      steps: [
        { label: "Symptom", detail: "Refunds take an average of eleven days.", why: "State the measurable symptom first: 'slow' cannot be tested." },
        { label: "Why 1", detail: "Because approval waits for the supervisor.", why: "The first answer is usually true but not yet the cause." },
        { label: "Why 2", detail: "Because approval is only given on site.", why: "Keep asking why the condition exists." },
        { label: "Why 3", detail: "Because the approval limit was never delegated.", why: "This is where a policy, not a person, is usually at fault." },
        { label: "Root cause", detail: "No delegated limit exists, so every refund waits for one person.", why: "The fix is a delegated limit with a control, not 'be faster'." },
      ],
    },
  ],
  "BI 1.2|l1": [
    {
      type: "chart",
      title: "Baseline, target and result",
      caption: "Without the baseline line, the improvement cannot be proved.",
      howToRead:
        "The first bar is measured before the change. The target is what the project promised. The third bar is what happened, measured the same way.",
      kind: "bar",
      labels: ["Baseline", "Target", "After change"],
      values: [11, 5, 6.5],
      yLabel: "Days to refund",
      format: (value) => `${value} days`,
      highlightIndex: 2,
    },
    {
      type: "ladder",
      title: "Embedding a change: how improvements are lost",
      caption: "Read upwards. The higher the rung, the more likely the improvement is to last.",
      howToRead: "Each rung is a stronger form of embedding. At the first two rungs the old way is still available, so people can easily drift back to it.",
      startLabel: "Weakest embedding",
      steps: [
        { label: "Announced", detail: "People have been told. Nothing in the process has changed." },
        { label: "Trained", detail: "People know how, but the old route is still available and easier." },
        { label: "Built into the process", detail: "The system, form or checklist makes the new way the default." },
        { label: "Measured and reviewed", detail: "The measure is on a dashboard with an owner, so drift is noticed." },
        { label: "Owned by the team", detail: "The team defends the new way because they built it and can see the benefit." },
      ],
    },
  ],
  "TL 1.1|l1": [
    {
      type: "comparison-grid",
      title: "How far to delegate",
      caption: "Delegation is a scale from instruction to full authority, and the task decides the level.",
      howToRead: "Read across a row to compare what each level means for the manager, the person and the risk.",
      columns: ["Tell", "Check", "Consult", "Hand over"],
      rows: [
        { criterion: "What you give", values: ["A precise instruction and a deadline", "The task, with a checkpoint before it goes out", "A request for their view before you decide", "The outcome and the authority to decide how"] },
        { criterion: "Use when", values: ["Risk is high, time is short, the person is new", "The person is capable but inexperienced at this task", "You need their knowledge before deciding", "The person is experienced and the risk is recoverable"] },
        { criterion: "Your responsibility", values: ["The work and the checking", "The standard and the review", "The decision, which stays yours", "The brief, the support and the review point"] },
      ],
    },
    {
      type: "sorter",
      interactive: true,
      title: "Delegate, or keep?",
      instructions: "Sort each task. Delegation fails when the task needs authority the person does not have, or when it is really your judgement to make.",
      buckets: [
        { id: "delegate", label: "Delegate", detail: "Someone else can do it, with a clear brief." },
        { id: "keep", label: "Keep", detail: "It needs your authority, judgement or confidentiality." },
      ],
      items: [
        { id: "rota", label: "Building next month's staff rota from the agreed rules", bucket: "delegate", why: "The rules are set; the work is time-consuming and checkable." },
        { id: "appraisal", label: "Appraising a member of your own team", bucket: "keep", why: "Appraisal needs the line manager's evidence and authority." },
        { id: "data", label: "Cleaning the customer contact list", bucket: "delegate", why: "Low risk, easily checked, and it teaches the data standard." },
        { id: "grievance", label: "Hearing a formal grievance", bucket: "keep", why: "Confidential and procedurally binding: it must be handled by the authorised manager." },
        { id: "brief", label: "Drafting the brief for a supplier quotation", bucket: "delegate", why: "Drafting is delegable; approving the supplier is not." },
      ],
    },
  ],
  "TL 1.2|l1": [
    {
      type: "cycle",
      title: "The performance cycle",
      caption: "Performance management is a cycle, not an annual event.",
      howToRead: "Follow the stages in order. Stage 4 sets the objectives for the next cycle, so the loop closes.",
      steps: [
        { label: "Set objectives", detail: "Specific, measurable and agreed, linked to the team's targets." },
        { label: "Support", detail: "Coaching, training and resources — the things the person needs to succeed." },
        { label: "Review", detail: "Evidence against the objectives, with the person's own view first." },
        { label: "Develop", detail: "Agree what changes: new objectives, a development action, or a formal step." },
      ],
    },
    {
      type: "dashboard-reader",
      interactive: true,
      title: "Read a team performance dashboard",
      instructions: "Read the measures against their targets, then answer before you decide what the manager should do.",
      period: "Month 6 · Illustrative figures",
      metrics: [
        { label: "Objectives met on time", value: 72, target: 90, unit: "%", direction: "higher", note: "Down from 88% two months ago." },
        { label: "One-to-ones held", value: 45, target: 100, unit: "%", direction: "higher", note: "Cancelled whenever the team is busy." },
        { label: "Training days completed", value: 8, target: 12, unit: "", direction: "higher", note: "Two people account for six of the eight." },
      ],
      questions: [
        {
          prompt: "What do these three measures suggest together?",
          options: [
            "The team is underperforming and needs a formal capability process",
            "Supervision and development have been dropped, so delivery is slipping",
            "Training is the problem, because only eight days were completed",
          ],
          correctIndex: 1,
          why: "One-to-ones at 45% and uneven training point to the manager's own practice, and delivery has fallen since. A capability process would treat a management cause as an individual one.",
        },
      ],
    },
  ],
};