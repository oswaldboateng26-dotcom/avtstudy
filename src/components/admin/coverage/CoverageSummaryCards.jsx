const CARDS = [
  { key: "total", label: "Core criteria", tone: "text-slate-900" },
  { key: "complete", label: "Complete", tone: "text-emerald-700" },
  { key: "partial", label: "Partial", tone: "text-amber-700" },
  { key: "missing", label: "Missing", tone: "text-red-700" },
  { key: "inconsistent", label: "Inconsistent", tone: "text-purple-700" },
];

/** Totals for the core criteria only. Specialism outcomes are counted separately. */
export default function CoverageSummaryCards({ summary }) {
  const core = summary?.core || { total: 0, complete: 0, partial: 0, missing: 0, inconsistent: 0 };

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {CARDS.map((card) => (
        <div key={card.key} className="rounded-xl border border-border bg-card p-4">
          <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground">
            {card.label}
          </p>
          <p className={`mt-1 font-heading text-2xl font-semibold ${card.tone}`}>{core[card.key] ?? 0}</p>
        </div>
      ))}
    </div>
  );
}