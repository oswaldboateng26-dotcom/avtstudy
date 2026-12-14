import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AvailabilityBadge } from "@/components/app/Badges";
import { specAvailability } from "@/lib/catalogue";

/**
 * One qualification in a catalogue. The open course is visually the anchor:
 * a full-strength card with a real next action. Everything not yet open stays
 * quieter, states its status plainly and offers no enrolment button.
 */
export default function CourseCard({ name, spec, summary, note, specialisms = [], preview = null }) {
  const availability = specAvailability(spec);
  const open = availability === "available";

  return (
    <article
      className={cn(
        "flex h-full flex-col border p-5",
        open ? "border-ink/15 bg-card shadow-[0_1px_0_0_rgba(33,31,24,0.04)]" : "border-border bg-card/60",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3
          className={cn(
            "font-semibold leading-snug text-ink",
            open ? "text-[1.0625rem]" : "text-[0.9375rem]",
          )}
        >
          {name}
        </h3>
        <AvailabilityBadge spec={spec} />
      </div>

      {spec && (
        <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-slate-500">
          {spec.awarding_body}
          {spec.code ? ` · ${spec.code}` : ""}
        </p>
      )}

      {summary && <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">{summary}</p>}

      {specialisms.length > 0 && (
        <div className="mt-3.5">
          <p className="label-meta">Occupational specialisms</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {specialisms.map((sp) => (
              <li key={sp} className="rounded bg-secondary px-2 py-0.5 text-[10.5px] font-medium text-slate-700">
                {sp}
              </li>
            ))}
          </ul>
        </div>
      )}

      {note && (
        <p className="mt-3.5 border-l-2 border-border pl-3 text-[11px] leading-relaxed text-slate-600">{note}</p>
      )}

      <div className="mt-auto space-y-2 pt-4">
        {open ? (
          <>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ink underline decoration-primary decoration-2 underline-offset-4 hover:decoration-ink"
            >
              Start this course
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            {preview && (
              <Link to="/topics" className="block text-[0.75rem] font-medium text-slate-600 hover:text-ink">
                Or read {preview.count} free topic previews first
              </Link>
            )}
          </>
        ) : preview ? (
          <>
            <Link
              to="/topics"
              className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ink underline decoration-primary decoration-2 underline-offset-4 hover:decoration-ink"
            >
              Read {preview.count} free topic previews
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
              Enrolment not open yet
            </p>
          </>
        ) : (
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
            Not open for enrolment
          </span>
        )}
      </div>
    </article>
  );
}