import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import BrandMark from "@/components/site/BrandMark";

// Full-screen split layout shared by the auth pages: brand panel on the left,
// form on the right. Sets its own colour tokens so it stays readable in any theme.
export function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <div className="grid min-h-screen overflow-x-hidden bg-background text-foreground lg:grid-cols-[1.05fr_1fr]">
      <aside className="hidden flex-col justify-between bg-ink p-10 lg:flex xl:p-14">
        <BrandMark tone="light" />
        <div className="max-w-md">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Specification-aligned revision
          </p>
          <p className="mt-4 font-display text-[clamp(1.7rem,2.1vw,2.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
            Revision that follows the specification you are actually sitting.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Specification-level content for A Levels and T Levels",
              "Lessons, flashcards and questions that check recall",
              "Per-paper exam dates from official timetables",
            ].map((point) => (
              <li key={point} className="flex gap-3 text-[0.8125rem] leading-relaxed text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <p className="max-w-sm text-[11px] leading-relaxed text-slate-400">
          T Level Management and Administration is open in controlled beta. Every other
          qualification is coming soon.
        </p>
      </aside>

      <div className="flex min-h-screen flex-col justify-center bg-background px-4 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-6 lg:hidden">
            <BrandMark />
          </div>

          <h1 className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">{title}</h1>
          {subtitle && <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-600">{subtitle}</p>}

          <div className="mt-7">{children}</div>

          {footer && <p className="mt-6 text-center text-sm text-slate-600">{footer}</p>}

          <p className="mt-8 border-t border-border pt-4 text-[11px] leading-relaxed text-slate-500">
            By continuing you agree to the{" "}
            <Link to="/info/terms" className="font-medium text-ink underline underline-offset-2">
              terms of service
            </Link>{" "}
            and{" "}
            <Link to="/info/privacy" className="font-medium text-ink underline underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}