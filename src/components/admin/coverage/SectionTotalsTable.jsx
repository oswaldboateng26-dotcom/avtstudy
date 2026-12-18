/** Per-section totals, so a whole official section's gaps are visible at once. */
export default function SectionTotalsTable({ sections = [] }) {
  if (!sections.length) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-secondary text-left">
            <th className="px-4 py-2.5 font-semibold text-slate-900">Section</th>
            <th className="px-3 py-2.5 font-semibold text-slate-900">Criteria</th>
            <th className="px-3 py-2.5 font-semibold text-slate-900">Complete</th>
            <th className="px-3 py-2.5 font-semibold text-slate-900">Partial</th>
            <th className="px-3 py-2.5 font-semibold text-slate-900">Missing</th>
            <th className="px-3 py-2.5 font-semibold text-slate-900">Inconsistent</th>
          </tr>
        </thead>
        <tbody>
          {sections.map((section) => (
            <tr key={section.section} className="border-b border-border last:border-0">
              <td className="px-4 py-2.5 text-slate-800">
                <span className="font-medium">{section.section}</span>
                {section.section_name ? <span className="text-muted-foreground"> · {section.section_name}</span> : null}
              </td>
              <td className="px-3 py-2.5 tabular-nums text-slate-700">{section.total}</td>
              <td className="px-3 py-2.5 tabular-nums text-emerald-700">{section.complete}</td>
              <td className="px-3 py-2.5 tabular-nums text-amber-700">{section.partial}</td>
              <td className="px-3 py-2.5 tabular-nums text-red-700">{section.missing}</td>
              <td className="px-3 py-2.5 tabular-nums text-purple-700">{section.inconsistent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}