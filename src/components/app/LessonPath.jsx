import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { continueLesson, lessonList, rowFor } from "@/lib/lessons";

/**
 * The learning path for one topic: its lessons in order, with the student's
 * position, and one obvious next step.
 */
export default function LessonPath({ topic, rows }) {
  const lessons = lessonList(topic);
  if (!lessons.length) return null;

  const next = continueLesson(topic, rows);
  const done = lessons.filter((l) => rowFor(rows, l.key)?.status === "completed").length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Lessons</h2>
          <p className="mt-0.5 text-[0.8125rem] text-slate-600">
            {done} of {lessons.length} complete · Learn the idea, see it worked, then apply it
          </p>
        </div>
        {next && (
          <Link
            to="/lesson/$topicId/$lessonKey"
            params={{ topicId: topic.id, lessonKey: next.key }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[0.8125rem] font-semibold text-primary-foreground hover:opacity-90"
          >
            {done ? "Continue" : "Start"} lesson {lessons.findIndex((l) => l.key === next.key) + 1}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>

      <ol className="mt-4 divide-y divide-slate-100">
        {lessons.map((lesson, i) => {
          const row = rowFor(rows, lesson.key);
          const complete = row?.status === "completed";
          const started = row?.status === "in_progress";
          return (
            <li key={lesson.key}>
              <Link
                to="/lesson/$topicId/$lessonKey"
                params={{ topicId: topic.id, lessonKey: lesson.key }}
                className="flex items-start gap-3 py-3 transition-colors hover:text-primary"
              >
                <span className="mt-0.5 shrink-0">
                  {complete ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  ) : started ? (
                    <PlayCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-300" aria-hidden="true" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.875rem] font-semibold text-slate-900">
                    {i + 1}. {lesson.title}
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-slate-600">{lesson.objective}</span>
                  <span className="mt-1 block text-[0.75rem] text-slate-400">
                    {lesson.minutes || 15} min
                    {complete && row?.check_total ? ` · knowledge check ${row.check_score}/${row.check_total}` : ""}
                    {started ? " · in progress" : ""}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}