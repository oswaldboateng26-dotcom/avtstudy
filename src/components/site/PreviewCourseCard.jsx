import { Link } from "@tanstack/react-router";
import { ArrowRight, Lock } from "lucide-react";
import { AVAILABILITY } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

/**
 * One course on the free previews hub. Every topic listed here is readable
 * without an account; the card says plainly what the account adds, so nobody
 * signs up expecting more free material than exists.
 */
export default function PreviewCourseCard({ course }) {
  const status = AVAILABILITY[course.availability] || AVAILABILITY.coming_soon;
  const components = [];
  for (const topic of course.topics) {
    const group = components.find((c) => c.name === topic.component);
    if (group) group.topics.push(topic);
    else components.push({ name: topic.component, topics: [topic] });
  }

  return (
    <article id={`course-${course.slug}`} className="flex min-w-0 flex-col rounded-2xl border border-t-4 border-t-primary bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold leading-snug text-ink">{course.name}</h2>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.08em] text-slate-500">
            {course.awardingBody}
            {course.code ? ` · ${course.code}` : ""}
          </p>
        </div>
        <span className={cn("shrink-0 rounded px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] ring-1", status.tone)}>
          {course.open ? "Enrolling now" : status.label}
        </span>
      </div>

      <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">
        {course.open
          ? `${course.topics.length} topics are readable free. An account adds guided lessons, flashcards and marked practice.`
          : `${course.topics.length} topics are readable free while this course is prepared for enrolment. Enrolment is not open yet.`}
      </p>

      <div className="mt-5 space-y-5">
        {components.map((group) => (
          <div key={group.name}>
            <p className="border-b border-border pb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slate-500">
              {group.name}
            </p>
            <ul className="mt-2 space-y-1.5">
              {group.topics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    to="/topics/$courseSlug/$topicSlug"
                    params={{ courseSlug: course.slug, topicSlug: topic.slug }}
                    className="group flex min-h-11 flex-wrap items-center justify-between gap-x-3 rounded-md px-2 py-2 text-sm leading-relaxed hover:bg-secondary"
                  >
                    <span className="underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-primary">
                      {topic.title}
                    </span>
                    {topic.specRef && (
                      <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.06em] text-slate-500">
                        {topic.specRef}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
        <Link
          to="/topics/$courseSlug/$topicSlug"
          params={{ courseSlug: course.slug, topicSlug: course.topics[0].slug }}
          className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ink underline decoration-primary decoration-2 underline-offset-4 hover:decoration-ink"
        >
          Start with {course.topics[0].title}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        {course.open ? (
          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-slate-600 hover:text-ink"
          >
            Create an account
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Enrolment closed for now
          </span>
        )}
      </div>
    </article>
  );
}