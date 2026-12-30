import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const STEPS = [
  { title: "Choose your course", body: "Pick your qualification, awarding organisation and specialism." },
  { title: "Start your first lesson", body: "Your dashboard always shows the next one to open." },
  { title: "Build your record", body: "Completed topics, streaks and study time appear as you work." },
];

export default function NoCourse({ name }) {
  return (
    <section className="grid gap-10 py-4 md:grid-cols-2 md:gap-14 lg:py-10">
      <div>
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
          Welcome, {name}. Add your course to begin.
        </h1>
        <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-slate-600">
          T Level Management and Administration (City &amp; Guilds 8715) is open now. Other T Levels, A Levels and V Levels
          are coming soon.
        </p>
        <Button asChild className="mt-7 h-11 px-6 text-[0.9375rem] font-semibold">
          <Link to="/my-qualifications">
            Add my course
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <ol className="self-start border-t border-border">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-5 border-b border-border py-5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-primary text-[0.875rem] font-semibold text-primary-foreground">
              {i + 1}
            </span>
            <div>
              <h2 className="text-[1rem] font-semibold text-ink">{step.title}</h2>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-slate-600">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}