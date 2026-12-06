import { ArrowRight } from "lucide-react";

const EXAMS = [
  { subject: "Mathematics", paper: "Paper 1 — Pure", board: "AQA 7357" },
  { subject: "Economics", paper: "Paper 1 — Markets", board: "AQA 7136" },
];

const PLAN = [
  { title: "Active recall — Differentiation", meta: "12 flashcards due", tag: "Maths" },
  { title: "Practice questions — Price elasticity", meta: "8 questions", tag: "Econ" },
  { title: "Review — Core knowledge: projects", meta: "T Level core", tag: "T Level" },
];

function DashboardPreview() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/20 via-vlevel/10 to-transparent blur-2xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_70px_-30px_rgba(15,23,42,0.45)]">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
          </span>
          <p className="ml-1 text-[11px] font-medium text-slate-500">Student dashboard</p>
          <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 ring-1 ring-slate-200">
            Preview
          </span>
        </div>

        <div className="space-y-3.5 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Sunday, 6 December</p>
              <p className="font-display text-lg font-semibold text-slate-900">Good afternoon, Amara</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
              <span aria-hidden="true">🔥</span> 12 day streak
            </span>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {EXAMS.map((exam) => (
              <div key={exam.paper} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-amber-500" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
                  </span>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Date not yet confirmed</p>
                </div>
                <p className="mt-1.5 text-[13px] font-semibold text-slate-900">{exam.subject}</p>
                <p className="text-[11px] text-slate-500">{exam.paper}</p>
                <span className="mt-2 inline-block rounded-md bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">
                  {exam.board}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 p-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Continue revising</p>
              <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                AQA 7357
              </span>
            </div>
            <p className="mt-1 text-[13px] font-semibold text-slate-900">Differentiation — chain rule</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-primary" style={{ width: "62%" }} />
            </div>
            <p className="mt-1.5 text-[10px] text-slate-500">62% of Pure Mathematics topics studied</p>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Today&apos;s plan · 30 min</p>
            {PLAN.map((task) => (
              <div key={task.title} className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2">
                <span className="h-3.5 w-3.5 shrink-0 rounded-[4px] border border-slate-300 bg-white" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-medium text-slate-800">{task.title}</p>
                  <p className="text-[10px] text-slate-500">{task.meta}</p>
                </div>
                <span className="ml-auto shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-slate-200">
                  {task.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-2.5">
          <p className="flex items-center gap-1.5 text-[10.5px] text-slate-500">
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
            Exam dates show as confirmed only once the awarding organisation publishes them.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DashboardPreview;