import { checkTotals, formatLastStudied } from "@/lib/progressDisplay";

/** Three approved aggregates, each with a plain label and its own explanation. */
export default function StudentProgressSummary({ summary, topics }) {
  const { attempted, correct, accuracy } = checkTotals(topics);

  const cards = [
    {
      label: "Topics studied",
      value: String(summary.topics_studied || 0),
      note: "topics with recorded progress",
    },
    {
      label: "Knowledge checks",
      value: String(attempted),
      note: attempted ? `${correct} correct · ${accuracy}% accuracy` : "none attempted yet",
    },
    {
      label: "Last studied",
      value: formatLastStudied(summary.last_studied),
      note: "most recent activity",
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {cards.map((card) => (
        <div key={card.label} className="rounded-xl border border-slate-200 bg-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {card.label}
          </p>
          <p className="mt-1.5 text-[1.25rem] font-semibold text-ink">{card.value}</p>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-500">{card.note}</p>
        </div>
      ))}
    </div>
  );
}