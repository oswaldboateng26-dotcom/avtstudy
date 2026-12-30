import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** The one thing to do next. The only navy panel on the page. */
export default function NextUp({ step, isNew, hasOpenCourse }) {
  const content = step
    ? {
        label: isNew ? "Start here" : "Study next",
        title: step.lesson?.title || step.topic.title,
        body: step.lesson?.objective || step.topic.summary,
        action: isNew ? "Start your first lesson" : step.action,
        link: step.link,
      }
    : hasOpenCourse
      ? {
          label: "Study next",
          title: "Mix up what you have learned",
          body: "Nothing is overdue. A short practice set across your topics keeps them fresh.",
          action: "Practise questions",
          link: { to: "/practice" },
        }
      : {
          label: "Not open yet",
          title: "Your course is not open for study yet",
          body: "Your account and saved progress are kept. T Level Management and Administration is the course open now.",
          action: "Manage my subjects",
          link: { to: "/my-qualifications" },
        };

  return (
    <section aria-labelledby="next-up" className="relative flex overflow-hidden rounded-xl bg-ink">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-y-0 right-0 h-full w-1/2 text-white/[0.06]"
        aria-hidden="true"
      >
        <path d="M0 100V78H25V54H50V30H75V6H100V100Z" fill="currentColor" />
      </svg>
      <div className="relative flex w-full flex-col items-start p-6 sm:p-8">
        <p className="text-[0.875rem] font-semibold text-sun">{content.label}</p>
        <h2
          id="next-up"
          className="mt-3 max-w-xl font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white"
        >
          {content.title}
        </h2>
        {content.body && (
          <p className="mt-3 line-clamp-3 max-w-lg text-[0.9375rem] leading-relaxed text-white/80">{content.body}</p>
        )}
        {step && (
          <p className="mt-4 text-[0.8125rem] leading-relaxed text-white/75">
            {step.enrolment.subject_name}
            {step.lesson && step.lesson.title !== step.topic.title && ` · ${step.topic.title}`}
            {step.lesson && ` · Lesson ${step.lessonNumber} of ${step.lessonTotal}`}
            {step.lesson?.minutes ? ` · About ${step.lesson.minutes} min` : ""}
            {!isNew && ` · ${step.reason}`}
          </p>
        )}
        <div className="mt-auto flex w-full flex-col gap-2.5 pt-7 sm:w-auto sm:flex-row">
          <Button asChild variant="gold" className="h-11 px-6 text-[0.9375rem] font-semibold">
            <Link {...content.link}>
              {content.action}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          {step?.lesson && (
            <Button
              asChild
              variant="outline"
              className="h-11 border-white/30 px-6 text-[0.9375rem] font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/topics/$topicId" params={{ topicId: step.topic.id }}>
                See the whole topic
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}