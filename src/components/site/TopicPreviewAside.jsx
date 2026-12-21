import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";

/**
 * The side rail of a free topic page: where else to go next. Sibling topics in
 * the same component keep the reader moving, and the course page and hub give a
 * route back up, so a topic page is never a dead end.
 */
export default function TopicPreviewAside({ course, topic, siblings, sharedWith }) {
  return (
    <aside className="space-y-6">
      <div className="rounded-xl border border-t-4 border-t-support bg-card p-6">
        <p className="label-meta">In this component</p>
        <p className="mt-1.5 text-[0.9375rem] font-semibold leading-snug text-ink">{topic.component}</p>
        {siblings.length > 0 ? (
          <ul className="mt-3 space-y-2 border-t border-border pt-3">
            {siblings.map((sibling) => (
              <li key={sibling.slug}>
                <Link
                  to="/topics/$courseSlug/$topicSlug"
                  params={{ courseSlug: course.slug, topicSlug: sibling.slug }}
                  className="group flex items-start gap-2 text-[0.8125rem] leading-relaxed text-slate-700 hover:text-ink"
                >
                  <ArrowRight className="mt-1 h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-primary">
                    {sibling.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-600">
            This is the only free preview in this component.
          </p>
        )}
      </div>

      {sharedWith?.length > 0 && (
        <div className="border border-border bg-secondary/60 p-5">
          <p className="label-meta">Shared core content</p>
          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-700">
            This topic is shared with {sharedWith.join(" and ")}. AVT Study provides one set of notes for this shared core content.
          </p>
        </div>
      )}

      <div className="rounded-xl border border-t-4 border-t-support bg-card p-6">
        <div className="flex items-start gap-3">
          <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <div>
            <p className="text-[0.875rem] font-semibold text-ink">The full {course.name} course</p>
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
              {course.open
                ? `Explore ${course.topicCount} topics and study with guided lessons, flashcards and marked practice.`
                : `All ${course.topicCount} previewed topics, with the rest of the course being written before enrolment opens.`}
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <Link
            to="/qualifications/t-level"
            className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
          >
            See the course in the catalogue
          </Link>
          <Link
            to="/topics"
            className="inline-flex h-10 items-center justify-center rounded-md px-4 text-[0.8125rem] font-semibold text-slate-600 hover:text-ink"
          >
            All free topic previews
          </Link>
        </div>
      </div>
    </aside>
  );
}