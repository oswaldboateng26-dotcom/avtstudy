import { UNIT_BADGES } from "@/lib/unitBadges";

/** Earned state comes from the student's own Achievement records. */
export default function UnitBadges({ earned }) {
  const count = UNIT_BADGES.filter((b) => earned.has(b.key)).length;

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[1.0625rem] font-semibold text-ink">Unit badges</h2>
        <span className="text-[11px] font-semibold text-slate-600">
          {count} of {UNIT_BADGES.length} earned
        </span>
      </div>

      <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
        {UNIT_BADGES.map((badge) => {
          const has = earned.has(badge.key);
          const Icon = badge.icon;
          return (
            <li key={badge.key} className="flex items-start gap-3 border-t border-border py-3">
              <span
                className={
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg " +
                  (has ? "bg-primary text-primary-foreground" : "bg-slate-200 text-slate-500")
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className={"text-[0.8125rem] font-semibold " + (has ? "text-ink" : "text-slate-700")}>{badge.title}</p>
                <p className="text-[11px] leading-relaxed text-slate-600">{badge.description}</p>
              </div>
              <span className="ml-auto shrink-0 text-[10.5px] font-semibold text-slate-600">
                {has ? "Earned" : `${badge.xp} XP`}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}