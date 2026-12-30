import { Link } from "@tanstack/react-router";
import { AvailabilityBadge } from "@/components/app/Badges";
import ProgressBar from "@/components/app/ProgressBar";
import { QUALIFICATION_LABELS } from "@/lib/study";

/** The student's own courses. A course that is not open keeps its record but is labelled. */
export default function CourseList({ courses }) {
  return (
    <section aria-labelledby="your-courses">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="your-courses" className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">
          Your courses
        </h2>
        <Link to="/my-qualifications" className="text-[0.8125rem] font-semibold text-ink underline-offset-4 hover:underline">
          Manage subjects
        </Link>
      </div>

      <ul className="mt-4 border-t border-border">
        {courses.map(({ enrolment, spec, open, total, started, completed, percent }) => (
          <li key={enrolment.id} className="border-b border-border">
            <Link to="/subjects/$enrolmentId" params={{ enrolmentId: enrolment.id }} className="group block py-5">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="text-[1.0625rem] font-semibold text-ink underline-offset-4 group-hover:underline">
                  {enrolment.subject_name}
                </span>
                <AvailabilityBadge spec={spec} />
              </span>
              <span className="mt-1.5 block text-[0.8125rem] leading-relaxed text-slate-600">
                {[
                  QUALIFICATION_LABELS[enrolment.qualification_type],
                  [enrolment.awarding_body, enrolment.spec_code].filter(Boolean).join(" "),
                  enrolment.occupational_specialism,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>

              {open ? (
                <>
                  <span className="mt-4 flex items-baseline justify-between gap-3 text-[0.8125rem]">
                    <span className="text-slate-600">
                      <strong className="font-semibold text-ink">
                        {completed} of {total}
                      </strong>{" "}
                      topics completed · {started} started
                    </span>
                    <span className="font-semibold text-ink">{percent}%</span>
                  </span>
                  <ProgressBar
                    value={percent}
                    tone="bg-action"
                    height="h-2"
                    className="mt-2"
                    label={`${enrolment.subject_name}: topics completed`}
                  />
                </>
              ) : (
                <span className="mt-2 block text-[0.8125rem] leading-relaxed text-slate-600">
                  Lessons are not open yet. Anything you have already done is saved.
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">
        A topic is complete when you finish every lesson in it. This is not a predicted grade.
      </p>
    </section>
  );
}