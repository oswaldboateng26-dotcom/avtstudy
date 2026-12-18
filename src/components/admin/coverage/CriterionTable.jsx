const TONE = {
  complete: "bg-emerald-100 text-emerald-800",
  partial: "bg-amber-100 text-amber-800",
  missing: "bg-red-100 text-red-800",
  inconsistent: "bg-purple-100 text-purple-800",
};

function Location({ location }) {
  const label = [location.topic_title || location.topic_ref, location.lesson_title || location.lesson_key]
    .filter(Boolean)
    .join(" › ");

  return (
    <li className="rounded-lg border border-border bg-surface px-3 py-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-slate-900">{label || "Topic level"}</span>
        <span className="rounded-full bg-card px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground ring-1 ring-slate-200">
          {location.scope}
        </span>
        <span className="rounded-full bg-card px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground ring-1 ring-slate-200">
          {location.origin}
        </span>
        {location.contributes ? null : (
          <span className="text-[0.65rem] font-semibold uppercase tracking-wide text-red-700">
            does not count towards core
          </span>
        )}
      </div>
      {location.evidence ? (
        <p className="mt-1 text-sm leading-relaxed text-slate-700">
          <span className="font-medium">{location.evidence_section}:</span> {location.evidence}
        </p>
      ) : null}
      <p className="mt-1 text-xs text-muted-foreground">
        Activity: {location.activity || "none"}
        {location.last_verified ? ` · verified ${location.last_verified}` : " · not verified"}
      </p>
      {location.range_covered?.length ? (
        <p className="mt-1 text-xs text-emerald-700">Covers: {location.range_covered.join(", ")}</p>
      ) : null}
      {location.range_missing?.length ? (
        <p className="mt-1 text-xs text-red-700">Gaps here: {location.range_missing.join(", ")}</p>
      ) : null}
      {location.shortfalls?.length ? (
        <p className="mt-1 text-xs text-amber-800">Shortfalls: {location.shortfalls.join("; ")}</p>
      ) : null}
    </li>
  );
}

/** One expandable row per criterion: status, teaching locations, evidence and gaps. */
export default function CriterionTable({ criteria = [] }) {
  if (!criteria.length) return null;

  return (
    <div className="space-y-2">
      {criteria.map((criterion) => {
        const total = criterion.covered.length + criterion.missing.length;
        // 3.3 and 5.1 print no Range, so their targets are learning requirements.
        const noun = criterion.has_explicit_range === false ? "requirement" : "range";
        return (
          <details key={criterion.ref} className="group rounded-xl border border-border bg-card">
            <summary className="flex cursor-pointer flex-wrap items-center gap-3 px-4 py-3">
              <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs font-semibold text-slate-800">
                {criterion.ref}
              </span>
              <span className="min-w-0 flex-1 text-sm font-medium text-slate-900">{criterion.title}</span>
              <span className="text-xs tabular-nums text-muted-foreground">
                {criterion.covered.length}/{total} {noun}
              </span>
              <span className={`rounded-full px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wide ${TONE[criterion.status] || TONE.missing}`}>
                {criterion.status}
              </span>
            </summary>

            <div className="space-y-3 border-t border-border px-4 py-3">
              {criterion.locations.length ? (
                <ul className="space-y-2">
                  {criterion.locations.map((location, index) => (
                    <Location key={`${location.topic_ref}-${location.lesson_key}-${location.origin}-${index}`} location={location} />
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No teaching location records this criterion.</p>
              )}

              {criterion.missing.length ? (
                <p className="text-sm text-red-700">
                  <span className="font-semibold">Outstanding {noun}: </span>
                  {criterion.missing.join(", ")}
                </p>
              ) : null}

              {criterion.reasons.length ? (
                <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                  {criterion.reasons.map((reason, index) => (
                    <li key={index}>{reason}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </details>
        );
      })}
    </div>
  );
}