import { Link } from "@tanstack/react-router";
import { daysUntil, formatDate, formatTime } from "@/lib/study";

function countdown(days) {
  if (days === 0) return "Today";
  return days === 1 ? "1 day" : `${days} days`;
}

export default function ExamList({ exams }) {
  return (
    <section aria-labelledby="next-exams">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="next-exams" className="text-[1.0625rem] font-semibold text-ink">
          Next exams
        </h2>
        <Link to="/exams" className="text-[0.8125rem] font-semibold text-ink underline-offset-4 hover:underline">
          Timetable
        </Link>
      </div>
      {exams.length ? (
        <ul className="mt-3 border-t border-border">
          {exams.map((exam) => (
            <li key={exam.id} className="border-b border-border">
              <Link
                to="/exams/$examId"
                params={{ examId: exam.id }}
                className="group flex items-start justify-between gap-4 py-3.5"
              >
                <span className="min-w-0">
                  <span className="block text-[0.875rem] font-semibold leading-snug text-ink underline-offset-4 group-hover:underline">
                    {exam.paper}
                  </span>
                  <span className="mt-1 block text-[0.8125rem] leading-relaxed text-slate-600">
                    {exam.exam_date
                      ? [formatDate(exam.exam_date), formatTime(exam.start_time), exam.status !== "confirmed" && "Provisional"]
                          .filter(Boolean)
                          .join(" · ")
                      : `${exam.series} · Date not yet confirmed`}
                  </span>
                </span>
                {exam.exam_date && exam.status === "confirmed" && (
                  <span className="shrink-0 text-[0.875rem] font-semibold text-ink">{countdown(daysUntil(exam.exam_date))}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 border-t border-border pt-3 text-[0.8125rem] leading-relaxed text-slate-600">
          No upcoming papers are recorded for your courses. They appear here once an official timetable entry is added.
        </p>
      )}
    </section>
  );
}