import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";

/**
 * The public syllabus view for the open course. Topic titles are AVT Study's own
 * wording, mapped to the specification's content areas and shown with the
 * reference each one maps to; everything written by AVT Study is described as
 * ours, so a visitor can tell official requirements from our revision material.
 */
export default function CourseOutline({ outline }) {
  if (!outline || !outline.components?.length) return null;

  const { spec, components } = outline;
  const topicCount = components.reduce((sum, c) => sum + c.topics.length, 0);

  return (
    <section className="mt-12 border-t border-border pt-10" aria-labelledby="course-outline-title">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="label-meta">Open now</p>
          <h2
            id="course-outline-title"
            className="mt-2 font-display text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold leading-tight tracking-[-0.02em] text-ink"
          >
            What you study in {spec.name}
          </h2>
        </div>
        <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
          {spec.awarding_body}
          {spec.code ? ` · ${spec.code}` : ""} · {topicCount} topics
        </p>
      </div>

      <p className="mt-3 max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">
        Our topics are mapped to the official specification for this course, grouped by the component they belong to. Each
        topic title is AVT Study&rsquo;s own wording, shown with the specification reference it maps to. Every topic carries
        a guided lesson, a set of flashcards and marked practice written by AVT Study — that revision material is ours,
        not the awarding organisation&rsquo;s, and it is labelled as such inside the platform.
      </p>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {components.map((component) => (
          <div key={component.id} className="border border-border bg-card p-5">
            <div className="flex items-start justify-between gap-3 border-b border-border pb-2.5">
              <h3 className="text-[0.9375rem] font-semibold leading-snug text-ink">{component.name}</h3>
              {component.weight && (
                <span className="shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                  {component.weight}
                </span>
              )}
            </div>
            <ol className="mt-3 space-y-1.5">
              {component.topics.map((topic) => (
                <li key={topic.id} className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-700">
                  <span className="mt-[3px] h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                  <span>
                    {topic.preview && spec.slug ? (
                      <Link
                        to="/topics/$courseSlug/$topicSlug"
                        params={{ courseSlug: spec.slug, topicSlug: topic.preview }}
                        className="underline decoration-primary decoration-2 underline-offset-4 hover:decoration-ink"
                      >
                        {topic.title}
                      </Link>
                    ) : (
                      topic.title
                    )}
                    {topic.spec_ref && (
                      <span className="ml-1.5 text-[10.5px] font-medium uppercase tracking-[0.06em] text-slate-500">
                        {topic.spec_ref}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-col items-start gap-3 border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <p className="max-w-xl text-[0.8125rem] leading-relaxed text-slate-600">
            Studying this course already? Create an account and the full course opens: lessons, flashcards, practice
            questions and a study plan built from these topics.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link
            to="/register"
            className="inline-flex h-10 items-center gap-1.5 rounded-md bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
          >
            Create an account
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/how-it-works"
            className="inline-flex h-10 items-center rounded-md border border-border bg-background px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
          >
            How it works
          </Link>
        </div>
      </div>
    </section>
  );
}