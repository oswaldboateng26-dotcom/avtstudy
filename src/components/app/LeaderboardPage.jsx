import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Trophy } from "lucide-react";
import { getLeaderboards } from "@/lib/server-fns";
import { useStudy } from "@/hooks/useStudy";
import LeaderboardTable from "@/components/app/LeaderboardTable";

const INTRO = {
  global: "Every student on the platform, ranked by XP earned from completed revision.",
  school: "Students at your school or college.",
  year12: "Students in Year 12, across all subjects.",
  year13: "Students in Year 13, across all subjects.",
};

export default function LeaderboardPage({ scope = "global" }) {
  const { profile } = useStudy();

  // A student only ever sees the boards they actually belong to: their own year
  // group, never the other one, and their school only once they have added it.
  const scopes = useMemo(() => {
    const list = [{ key: "global", label: "Global" }];
    if ((profile?.school || "").trim()) list.push({ key: "school", label: "My school" });
    const year = (profile?.study_year || "").toLowerCase();
    if (year.startsWith("year 12")) list.push({ key: "year12", label: "Year 12" });
    else if (year.startsWith("year 13")) list.push({ key: "year13", label: "Year 13" });
    return list;
  }, [profile?.school, profile?.study_year]);

  const active = scopes.some((s) => s.key === scope) ? scope : "global";
  const fetchBoards = useServerFn(getLeaderboards);

  const { data, isLoading } = useQuery({
    queryKey: ["leaderboard", active],
    queryFn: () => fetchBoards({ data: { scope: active } }),
  });

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="flex items-center gap-2 text-[1.5rem] font-semibold text-ink">
          <Trophy className="h-5 w-5 text-slate-600" aria-hidden="true" />
          Leaderboards
        </h1>
        <p className="mt-1 text-[0.875rem] text-slate-600">{INTRO[active]}</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {scopes.map((s) => (
          <Link
            key={s.key}
            to="/leaderboard/$scope"
            params={{ scope: s.key }}
            className={
              "rounded-md border px-3 py-1.5 text-[0.8125rem] font-semibold transition-colors " +
              (active === s.key
                ? "border-ink bg-ink text-white"
                : "border-border bg-card text-slate-700 hover:border-slate-400 hover:text-ink")
            }
          >
            {s.label}
          </Link>
        ))}
      </div>

      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-slate-500" aria-hidden="true" />
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="label-meta">Your XP</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink">{(data?.you?.xp || 0).toLocaleString("en-GB")}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="label-meta">Your rank</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink">
                {data?.you?.rank ? `#${data.you.rank}` : "—"}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="label-meta">In this board</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink">{data?.total ?? 0}</p>
            </div>
          </div>

          {active === "school" && !data?.hasSchool ? (
            <p className="border border-dashed border-border bg-card p-6 text-center text-[0.8125rem] text-slate-600">
              You have not added a school yet.{" "}
              <Link to="/settings" className="font-semibold text-ink underline underline-offset-2">
                Add it in account settings
              </Link>{" "}
              and you join your school&apos;s leaderboard automatically.
            </p>
          ) : (
            <LeaderboardTable rows={data?.rows || []} emptyMessage="No one has earned XP on this board yet." />
          )}

          <p className="text-[11px] leading-relaxed text-slate-500">
            Ranked by XP from completed revision. You are included automatically; you can turn leaderboards off in account
            settings, and only your first name, school and year are ever shown.
          </p>
        </>
      )}
    </div>
  );
}