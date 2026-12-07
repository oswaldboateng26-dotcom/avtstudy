export default function LeaderboardTable({ rows, emptyMessage }) {
  if (!rows.length) {
    return (
      <p className="border border-dashed border-border bg-card p-6 text-center text-[0.8125rem] text-slate-600">{emptyMessage}</p>
    );
  }

  return (
    <ol className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <li
          key={row.id}
          className={"flex items-center gap-3 py-2.5 " + (row.isYou ? "bg-primary/[0.08] px-2" : "")}
        >
          <span className="w-6 shrink-0 text-right font-mono text-[11px] font-semibold text-slate-600">{row.rank}</span>

          {row.avatar_url ? (
            <img src={row.avatar_url} alt="" className="h-7 w-7 shrink-0 rounded-full object-cover" />
          ) : (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-ink">
              {(row.name || "S").slice(0, 1).toUpperCase()}
            </span>
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.8125rem] font-semibold text-ink">
              {row.name}
              {row.isYou ? <span className="ml-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">you</span> : null}
            </p>
            <p className="truncate text-[11px] text-slate-600">{[row.school, row.year].filter(Boolean).join(" · ") || "—"}</p>
          </div>

          <div className="shrink-0 text-right">
            <p className="font-display text-[0.9375rem] font-semibold text-ink">{row.xp.toLocaleString("en-GB")}</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-600">XP</p>
          </div>
        </li>
      ))}
    </ol>
  );
}