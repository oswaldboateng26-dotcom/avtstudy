const EXAMS = [
  { subject: "Mathematics", paper: "Paper 1 — Pure", board: "AQA 7357", meta: "Date not yet published" },
  { subject: "Economics", paper: "Paper 1 — Markets", board: "AQA 7136", meta: "Date not yet published" },
];

const PLAN = [
  { title: "Active recall — Differentiation", meta: "12 flashcards due", tag: "Maths" },
  { title: "Practice questions — Price elasticity", meta: "8 questions", tag: "Econ" },
  { title: "Review — Core knowledge: projects", meta: "T Level core", tag: "T Level" },
];

/**
 * Illustrative only. Nothing inside it links into the signed-in app, so a
 * signed-out visitor can never land on a real student's dashboard from here.
 */
function DashboardPreview() {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Student dashboard</span>
        <span className="border border-border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          Preview
        </span>
      </div>

      <div className="border-b border-border px-4 py-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Sunday, 6 December</p>
        <p className="mt-1 font-display text-[1.0625rem] font-semibold leading-tight text-ink">Good evening, Amara</p>
      </div>

      <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
        {[
          { value: "12", label: "day streak" },
          { value: "25", label: "topics studied" },
          { value: "74%", label: "accuracy" },
        ].map((s) => (
          <div key={s.label} className="px-4 py-3">
            <p className="font-display text-[1.0625rem] font-semibold leading-none text-ink">{s.value}</p>
            <p className="mt-1 text-[9.5px] uppercase tracking-[0.1em] text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="divide-y divide-border">
        {EXAMS.map((exam) => (
          <div key={exam.paper} className="flex items-start justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold text-ink">{exam.subject}</p>
              <p className="truncate text-[11px] text-slate-500">{exam.paper}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[10px] font-semibold text-deadline">{exam.meta}</p>
              <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-slate-400">{exam.board}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border bg-surface px-4 py-3">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-slate-500">Today&apos;s plan · 30 min</p>
        <ul className="mt-2 space-y-1.5">
          {PLAN.map((task) => (
            <li key={task.title} className="flex items-center gap-2">
              <span className="h-3 w-3 shrink-0 border border-slate-300 bg-card" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium text-ink">{task.title}</p>
                <p className="text-[9.5px] text-slate-500">{task.meta}</p>
              </div>
              <span className="shrink-0 border border-border px-1 py-0.5 text-[9px] font-medium text-slate-500">
                {task.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DashboardPreview;