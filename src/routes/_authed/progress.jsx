import { useEffect, useMemo, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Award, Flame, Layers, Sparkles, Target, Timer } from "lucide-react";
import { ProgressSkeleton } from "@/components/app/Skeletons";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems, currentStreak, formatDate, progressPercent } from "@/lib/study";
import { filterBySpecialism } from "@/lib/specialisms";
import ProgressBar from "@/components/app/ProgressBar";
import UnitBadges from "@/components/app/UnitBadges";
import { UNIT_BADGES, completedUnits } from "@/lib/unitBadges";

export const Route = createFileRoute("/_authed/progress")({
  component: ProgressPage,
});

const ACHIEVEMENTS = [
  { key: "first_session", title: "First session", description: "Log your first study session.", xp: 10, check: (s) => s.minutes > 0 },
  { key: "ten_topics", title: "Ten topics in", description: "Study ten topics across your subjects.", xp: 50, check: (s) => s.studied >= 10 },
  { key: "fifty_cards", title: "Fifty cards", description: "Review fifty flashcards.", xp: 50, check: (s) => s.cards >= 50 },
  { key: "hundred_questions", title: "Hundred questions", description: "Answer one hundred practice questions.", xp: 100, check: (s) => s.attempted >= 100 },
  { key: "streak_7", title: "Seven day streak", description: "Revise on seven consecutive days.", xp: 70, check: (s) => s.streak >= 7 },
  { key: "accuracy_80", title: "Eighty percent", description: "Reach 80% accuracy over at least 20 questions.", xp: 80, check: (s) => s.attempted >= 20 && s.accuracy >= 80 },
];

function ProgressPage() {
  const { user, profile, enrolments } = useStudy();
  const awarded = useRef(false);

  const specIds = enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["progress", user?.id, specKey],
    enabled: !!user && enrolments.length > 0,
    queryFn: async () => {
      const [specPage, topicPage, progressPage, sessionPage, achievementPage, lessonPage] = await Promise.all([
        base44.entities.Specification.filter({ id: { $in: specIds } }, { limit: 50 }),
        base44.entities.Topic.filter({ specification_id: { $in: specIds }, status: "published" }, { limit: 400 }),
        base44.entities.TopicProgress.filter({ user_id: user.id }, { limit: 500 }),
        base44.entities.StudySession.filter({ user_id: user.id }, { sort: "-created_date", limit: 300 }),
        base44.entities.Achievement.filter({ user_id: user.id }, { limit: 50 }),
        base44.entities.LessonProgress.filter({ user_id: user.id }, { limit: 500 }),
      ]);
      return {
        topics: filterBySpecialism(asItems(topicPage), asItems(specPage), enrolments),
        progress: asItems(progressPage),
        sessions: asItems(sessionPage),
        achievements: asItems(achievementPage),
        lessons: asItems(lessonPage),
      };
    },
  });

  const stats = useMemo(() => {
    const progress = data?.progress || [];
    const topics = data?.topics || [];
    const sessions = data?.sessions || [];
    const byTopic = {};
    progress.forEach((p) => {
      byTopic[p.topic_id] = p;
    });
    const studied = progress.filter((p) => p.status && p.status !== "not_started").length;
    const attempted = progress.reduce((s, p) => s + (p.questions_attempted || 0), 0);
    const correct = progress.reduce((s, p) => s + (p.questions_correct || 0), 0);
    const bySubject = enrolments.map((e) => {
      const list = topics.filter((t) => t.specification_id === e.specification_id);
      const done = list.filter((t) => byTopic[t.id] && byTopic[t.id].status !== "not_started").length;
      return { enrolment: e, total: list.length, done, percent: progressPercent(done, list.length) };
    });

    return {
      minutes: sessions.reduce((s, x) => s + (x.minutes || 0), 0),
      sessions: sessions.length,
      studied,
      cards: progress.reduce((s, p) => s + (p.cards_reviewed || 0), 0),
      attempted,
      accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
      streak: currentStreak(profile),
      // Seasonal badges read these two figures. Both are counted from the same
      // records the page already shows, so a badge cannot claim more than the data.
      units: completedUnits({ topics, lessonRows: data?.lessons || [] }),
      courseComplete: bySubject.some((s) => s.total > 0 && s.done === s.total),
      bySubject,
      week: Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const key = d.toISOString().slice(0, 10);
        return {
          date: key,
          label: d.toLocaleDateString("en-GB", { weekday: "short", timeZone: "Europe/London" }),
          minutes: sessions.filter((s) => s.session_date === key).reduce((sum, s) => sum + (s.minutes || 0), 0),
        };
      }),
    };
  }, [data, enrolments, profile]);

  useEffect(() => {
    if (!data || awarded.current || !user) return;
    awarded.current = true;
    const existing = new Set(data.achievements.map((a) => a.key));
    const toCreate = [...ACHIEVEMENTS, ...UNIT_BADGES].filter((a) => !existing.has(a.key) && a.check(stats)).map((a) => ({
      user_id: user.id,
      key: a.key,
      title: a.title,
      description: a.description,
      xp: a.xp,
      unlocked_date: new Date().toISOString().slice(0, 10),
    }));
    if (toCreate.length) {
      base44.entities.Achievement.bulkCreate(toCreate).then(() => refetch());
    }
  }, [data, stats, user, refetch]);

  if (!enrolments.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <Target className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">Nothing to show yet</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">Add your subjects and start studying to build your progress record.</p>
      </div>
    );
  }

  if (isLoading) {
    return <ProgressSkeleton />;
  }

  const unlocked = new Set((data?.achievements || []).map((a) => a.key));
  const maxMinutes = Math.max(1, ...stats.week.map((d) => d.minutes));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[1.5rem] font-semibold text-slate-900">Progress and achievements</h1>
        <p className="mt-1 text-[0.875rem] text-slate-600">
          Coverage of your specifications and the activity behind it. None of this predicts a grade.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Revision time", value: `${stats.minutes} min`, icon: Timer },
          { label: "Topics studied", value: stats.studied, icon: Target },
          { label: "Cards reviewed", value: stats.cards, icon: Layers },
          { label: "Question accuracy", value: stats.attempted ? `${stats.accuracy}%` : "—", icon: Sparkles },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <p className="mt-2 font-display text-2xl font-semibold text-slate-900">{s.value}</p>
              <p className="text-[12px] text-slate-500">{s.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <h2 className="text-[1.0625rem] font-semibold text-slate-900">Subject coverage</h2>
          <div className="mt-4 space-y-4">
            {stats.bySubject.map((s) => (
              <div key={s.enrolment.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-[0.8125rem] font-medium text-slate-800">
                    {s.enrolment.subject_name}
                    <span className="ml-1.5 text-[12px] text-slate-500">
                      {s.enrolment.awarding_body}
                      {s.enrolment.spec_code ? ` ${s.enrolment.spec_code}` : ""}
                    </span>
                  </p>
                  <p className="shrink-0 text-[12px] font-semibold text-slate-600">{s.percent}%</p>
                </div>
                <ProgressBar
                  value={s.percent}
                  tone="bg-action"
                  className="mt-1.5"
                  label={`${s.enrolment.subject_name}: ${s.percent}% of topics started`}
                />
                <p className="mt-1 text-[12px] text-slate-500">
                  {s.done} of {s.total} topics started
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="label-meta">This week</p>
            {/* One spoken summary for the whole week rather than seven bare bars. */}
            <div
              className="mt-2 flex items-end gap-2"
              role="img"
              aria-label={`Study minutes this week: ${stats.week.map((d) => `${d.label} ${d.minutes}`).join(", ")}`}
            >
              {stats.week.map((d) => (
                <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                  <div className="flex h-20 w-full items-end rounded-md bg-slate-100">
                    <div
                      className="w-full rounded-md bg-primary/80"
                      style={{ height: `${Math.round((d.minutes / maxMinutes) * 100)}%` }}
                      title={`${d.minutes} minutes`}
                    />
                  </div>
                  <span className="text-[12px] text-slate-500">{d.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[1.0625rem] font-semibold text-slate-900">Achievements</h2>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-700">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              {stats.streak} day streak
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {ACHIEVEMENTS.map((a) => {
              const has = unlocked.has(a.key);
              return (
                <li
                  key={a.key}
                  className={
                    "flex items-start gap-3 rounded-xl border p-3 " +
                    (has ? "border-amber-200 bg-amber-50/60" : "border-slate-200 bg-slate-50/60")
                  }
                >
                  <span
                    className={
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg " +
                      (has ? "bg-amber-100 text-amber-700" : "bg-slate-200 text-slate-400")
                    }
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className={"text-[0.8125rem] font-semibold " + (has ? "text-amber-900" : "text-slate-700")}>{a.title}</p>
                    <p className="text-[12px] leading-relaxed text-slate-500">{a.description}</p>
                  </div>
                  <span className="ml-auto shrink-0 text-[11.5px] font-semibold text-slate-500">
                    {has ? "Earned" : `Worth ${a.xp} XP`}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[11.5px] leading-relaxed text-slate-500">
            Achievements are for activity you actually completed. You can hide them on your profile in account settings.
          </p>
        </section>
      </div>

      <UnitBadges earned={unlocked} />

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-[1.0625rem] font-semibold text-slate-900">Recent activity</h2>
        {(data?.sessions || []).length ? (
          <ul className="mt-3 divide-y divide-slate-100">
            {data.sessions.slice(0, 12).map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[0.8125rem] font-medium text-slate-800">
                    {s.subject_name || "Study session"}
                    <span className="ml-1.5 text-[12px] font-normal capitalize text-slate-500">{s.activity}</span>
                  </p>
                  <p className="text-[12px] text-slate-500">{formatDate(s.session_date)}</p>
                </div>
                <span className="shrink-0 text-[12px] font-semibold text-slate-600">{s.minutes} min</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-[0.8125rem] text-slate-500">No study sessions logged yet.</p>
        )}
      </section>
    </div>
  );
}