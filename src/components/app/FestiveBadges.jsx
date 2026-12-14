import { TreePine } from "lucide-react";
import { FESTIVE_BADGES } from "@/lib/festiveBadges";

/**
 * The five seasonal badges, earned or still to earn. Earned state comes from the
 * student's own Achievement records, so this list never invents an award.
 */
export default function FestiveBadges({ earned }) {
  const unlocked = earned instanceof Set ? earned : new Set(earned || []);
  const count = FESTIVE_BADGES.filter((b) => unlocked.has(b.key)).length;

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="flex items-center gap-2 text-[1.0625rem] font-semibold text-ink">
          <TreePine className="h-4 w-4 text-mastery" aria-hidden="true" />
          Christmas badges
        </h2>
        <span className="text-[11px] font-semibold text-slate-600">
          {count} of {FESTIVE_BADGES.length} earned
        </span>
      </div>

      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {FESTIVE_BADGES.map((badge) => {
          const has = unlocked.has(badge.key);
          const Icon = badge.icon;
          return (
            <li
              key={badge.key}
              className={
                "flex items-start gap-3 rounded-xl border p-3 " +
                (has ? "border-gold/50 bg-primary/10" : "border-border bg-surface/60")
              }
            >
              <span
                className={
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg " +
                  (has ? "bg-holly text-white" : "bg-slate-200 text-slate-500")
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