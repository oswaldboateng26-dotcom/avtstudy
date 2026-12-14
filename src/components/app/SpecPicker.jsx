import { useMemo, useState } from "react";
import { ArrowLeft, Check, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { AvailabilityBadge, Pill } from "@/components/app/Badges";
import { AVAILABILITY, isSpecSelectable, specAvailability } from "@/lib/catalogue";

export default function SpecPicker({ qualificationType, catalogue, addedIds, onPick }) {
  const [search, setSearch] = useState("");
  const [subjectId, setSubjectId] = useState(null);

  const subjects = useMemo(() => {
    // Only courses a student can actually start. A subject with no published
    // specification is left out of the picker entirely rather than shown disabled.
    const list = catalogue.subjects.filter(
      (s) =>
        s.qualification_type === qualificationType &&
        (catalogue.specsBySubject[s.id] || []).some((spec) => isSpecSelectable(spec)),
    );
    const q = search.trim().toLowerCase();
    const filtered = q ? list.filter((s) => s.name.toLowerCase().includes(q) || (s.route_area || "").toLowerCase().includes(q)) : list;
    return filtered;
  }, [catalogue.subjects, qualificationType, search]);

  const subject = subjectId ? catalogue.subjects.find((s) => s.id === subjectId) : null;
  const specs = subject ? catalogue.specsBySubject[subject.id] || [] : [];

  if (subject) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setSubjectId(null)}
          className="mb-3 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All subjects
        </button>
        <h3 className="text-[1.0625rem] font-semibold text-slate-900">{subject.name}</h3>
        <p className="mt-0.5 text-[0.8125rem] text-slate-500">
          {subject.route_area ? `${subject.route_area} · ` : ""}
          Choose the exact specification you are studying.
        </p>

        {specs.length === 0 && (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
            <p className="text-[0.8125rem] font-medium text-slate-700">No specification has been recorded for this subject yet.</p>
            <p className="mt-1 text-[11.5px] text-slate-500">
              We only list specifications we have recorded from an awarding organisation. This subject is in the catalogue but its
              specifications are still being added.
            </p>
          </div>
        )}

        {specs.length > 0 && !specs.some((sp) => isSpecSelectable(sp)) && (
          <p className="mt-3 rounded-xl bg-amber-50 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-amber-900">
            These specifications are recorded, but the revision content is still being written. You can add this course once it
            is available.
          </p>
        )}

        <div className="mt-3 space-y-2">
          {specs.map((spec) => {
            const added = addedIds.includes(spec.id);
            const availability = AVAILABILITY[specAvailability(spec)];
            const disabled = added || !availability.selectable;
            return (
              <button
                key={spec.id}
                type="button"
                disabled={disabled}
                onClick={() => onPick(spec)}
                className={
                  "flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors " +
                  (disabled
                    ? "cursor-not-allowed border-slate-200 bg-slate-50 opacity-70"
                    : "border-slate-200 bg-white hover:border-primary/40 hover:bg-primary/[0.03]")
                }
              >
                <div className="min-w-0">
                  <p className="truncate text-[0.8125rem] font-semibold text-slate-900">
                    {spec.awarding_body}
                    {spec.code ? ` ${spec.code}` : ""}
                  </p>
                  <p className="truncate text-[11.5px] text-slate-500">{spec.title}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <AvailabilityBadge spec={spec} />
                    {spec.lifecycle === "final_enrolment" && (
                      <Pill className="bg-amber-50 text-amber-800 ring-amber-200">Final enrolment</Pill>
                    )}
                  </div>
                </div>
                {added ? (
                  <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-mastery">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" /> Added
                  </span>
                ) : (
                  <span
                    className={
                      "shrink-0 text-[11px] font-semibold " + (availability.selectable ? "text-primary" : "text-slate-500")
                    }
                  >
                    {availability.selectable ? "Select" : availability.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={qualificationType === "t_level" ? "Search T Level courses or routes" : "Search subjects"}
          className="h-11 pl-9"
          aria-label="Search subjects"
        />
      </div>

      {subjects.length === 0 && (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
          {search.trim() ? (
            <p className="text-[0.8125rem] text-slate-600">No subjects match “{search}”.</p>
          ) : (
            <>
              <p className="text-[0.8125rem] font-medium text-slate-700">No course is open in this qualification yet.</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">
                {qualificationType === "t_level"
                  ? "The T Level courses in the catalogue are still being written. Each one appears here as soon as it opens."
                  : "During the controlled beta only T Level Management and Administration is open. Switch to the T Levels tab to add it."}
              </p>
            </>
          )}
        </div>
      )}

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {subjects.map((s) => {
          const specs = catalogue.specsBySubject[s.id] || [];
          const count = specs.length;
          const openCount = specs.filter((sp) => isSpecSelectable(sp)).length;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubjectId(s.id)}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-left transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
            >
              <div className="min-w-0">
                <p className="truncate text-[0.8125rem] font-semibold text-slate-900">{s.name}</p>
                <p className="truncate text-[11px] text-slate-500">
                  {s.route_area || "A Level"} · {count} {count === 1 ? "specification" : "specifications"} ·{" "}
                  {openCount ? `${openCount} available` : s.status === "coming_soon" ? "coming soon" : "in development"}
                </p>
              </div>
              {s.status === "coming_soon" && (
                <Pill className="shrink-0 bg-vlevel/10 text-vlevel ring-vlevel/20">2027</Pill>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}