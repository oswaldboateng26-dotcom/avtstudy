import { Trash2 } from "lucide-react";
import { QualificationPill, SpecPill } from "@/components/app/Badges";
import { useCatalogue } from "@/hooks/useStudy";

const YEARS = ["2027", "2028", "2029", "2030"];

export default function SelectionList({ selections, onChange }) {
  const { data: catalogue } = useCatalogue();
  // A saved enrolment does not carry the course's specialisms, so they are read
  // from the catalogue. Without this the choice could never be changed later.
  const specialismsOf = (spec) =>
    catalogue?.specifications.find((s) => s.id === spec.id)?.occupational_specialisms || spec.occupational_specialisms || [];

  if (!selections.length) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-[0.8125rem] text-slate-600">
        No qualifications added yet. Pick your subject and specification above — you can add as many as you study.
      </p>
    );
  }

  const update = (specId, patch) => {
    onChange(selections.map((s) => (s.spec.id === specId ? { ...s, ...patch } : s)));
  };

  const remove = (specId) => {
    onChange(selections.filter((s) => s.spec.id !== specId));
  };

  return (
    <ul className="space-y-2">
      {selections.map(({ spec, examYear, specialism }) => (
        <li key={spec.id} className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[0.8125rem] font-semibold text-slate-900">{spec.subject_name}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <QualificationPill type={spec.qualification_type} />
                <SpecPill board={spec.awarding_body} code={spec.code} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => remove(spec.id)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
              aria-label={`Remove ${spec.subject_name}`}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <label className="block">
              <span className="label-meta">Expected exam year</span>
              <select
                value={examYear}
                onChange={(e) => update(spec.id, { examYear: e.target.value })}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem] text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>

            {specialismsOf(spec).length > 0 && (
              <label className="block">
                <span className="label-meta">Occupational specialism</span>
                <select
                  value={specialism}
                  onChange={(e) => update(spec.id, { specialism: e.target.value })}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.8125rem] text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Not chosen yet</option>
                  {specialismsOf(spec).map((sp) => (
                    <option key={sp} value={sp}>
                      {sp}
                    </option>
                  ))}
                </select>
                {!specialism && (
                  <span className="mt-1 block text-[0.75rem] text-slate-600">
                    Choose your specialism to continue. If you are not sure, ask your teacher.
                  </span>
                )}
              </label>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}