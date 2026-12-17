const STATUS_LABELS = { active: "Active", archived: "Archived" };

/**
 * The class's own facts. Only what the server projected is shown — no student
 * names, no progress, nothing that has not been released yet.
 */
export default function ClassDetail({ klass }) {
  const count = klass.member_count || 0;

  const facts = [
    { label: "Qualification", value: klass.subject_name || "Not set" },
    { label: "Year group", value: klass.year_group || "Not set" },
    { label: "Status", value: STATUS_LABELS[klass.status] || "Active" },
    {
      label: "Students",
      value: count === 0 ? "None yet" : `${count} student${count === 1 ? "" : "s"}`,
    },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-card p-5">
      <h2 className="text-[0.9375rem] font-semibold text-ink">Class details</h2>
      <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {fact.label}
            </dt>
            <dd className="mt-1 text-[0.9375rem] text-slate-800">{fact.value}</dd>
          </div>
        ))}
      </dl>
      {count === 0 && (
        <p className="mt-4 border-t border-slate-100 pt-3 text-[11.5px] leading-relaxed text-slate-500">
          Students appear here once joining a class with a code is available.
        </p>
      )}
    </section>
  );
}