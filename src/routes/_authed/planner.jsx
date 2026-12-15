import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { addDays, format } from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useStudy } from "@/hooks/useStudy";
import { asItems, todayISO } from "@/lib/study";
import { buildWeekPlan } from "@/lib/plan";
import { logStudy } from "@/lib/session";
import WeekColumn from "@/components/app/planner/WeekColumn";
import PlanItemDialog from "@/components/app/planner/PlanItemDialog";

export const Route = createFileRoute("/_authed/planner")({
  component: PlannerPage,
});

function PlannerPage() {
  const { user, profile, enrolments } = useStudy();
  const queryClient = useQueryClient();
  const [weekOffset, setWeekOffset] = useState(0);
  const [dialog, setDialog] = useState(null);

  const specIds = enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");

  const days = useMemo(() => {
    const start = addDays(new Date(), weekOffset * 7);
    const monday = addDays(start, -((start.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, i) => {
      const date = addDays(monday, i);
      return {
        date,
        iso: format(date, "yyyy-MM-dd"),
        label: format(date, "EEE"),
        dayNumber: format(date, "d"),
        short: format(date, "EEE d"),
        isToday: format(date, "yyyy-MM-dd") === todayISO(),
      };
    });
  }, [weekOffset]);

  const from = days[0].iso;
  const to = days[6].iso;

  const { data, isLoading } = useQuery({
    queryKey: ["planner", user && user.id, specKey, from],
    enabled: Boolean(user) && enrolments.length > 0,
    queryFn: async () => {
      const [planPage, topicPage, progressPage, sessionPage] = await Promise.all([
        base44.entities.PlanItem.filter({ user_id: user.id }, { limit: 200 }),
        base44.entities.Topic.filter({ specification_id: { $in: specIds } }, { limit: 400 }),
        base44.entities.TopicProgress.filter({ user_id: user.id }, { limit: 500 }),
        base44.entities.StudySession.filter({ user_id: user.id }, { sort: "-created_date", limit: 20 }),
      ]);
      return {
        items: asItems(planPage),
        topics: asItems(topicPage),
        progress: asItems(progressPage),
        sessions: asItems(sessionPage),
      };
    },
  });

  const items = ((data && data.items) || []).filter((item) => item.plan_date >= from && item.plan_date <= to);
  const topics = (data && data.topics) || [];
  const sessions = (data && data.sessions) || [];

  const byDay = {};
  days.forEach((d) => {
    byDay[d.iso] = [];
  });
  items.forEach((item) => {
    if (byDay[item.plan_date]) byDay[item.plan_date].push(item);
  });

  const planned = items.reduce((sum, i) => sum + (i.minutes || 0), 0);
  const completed = items.filter((i) => i.done).reduce((sum, i) => sum + (i.minutes || 0), 0);

  // Suggestions are woven into the days of this week: the student adds the ones
  // they want and then edits or deletes them like any other block.
  const suggestionsByDay = useMemo(() => {
    const map = {};
    days.forEach((d) => {
      map[d.iso] = [];
    });
    if (!data) return map;
    const built = buildWeekPlan({
      enrolments,
      topics: data.topics,
      progress: data.progress,
      dailyMinutes: profile?.daily_minutes || 30,
      weekStart: days[0].iso,
    });
    const taken = new Set(items.map((i) => i.topic_id + "|" + i.activity));
    built
      .filter((s) => !taken.has(s.topic_id + "|" + s.activity))
      .forEach((s) => {
        if (map[s.plan_date]) map[s.plan_date].push(s);
      });
    return map;
  }, [data, enrolments, items, days, profile?.daily_minutes]);

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["planner"] });

  async function saveBlock(payload) {
    if (dialog && dialog.id) {
      await base44.entities.PlanItem.update(dialog.id, payload);
    } else {
      await base44.entities.PlanItem.create({ ...payload, user_id: user.id, done: false, reason: "" });
    }
    setDialog(null);
    refresh();
  }

  async function removeBlock(id) {
    await base44.entities.PlanItem.delete(id);
    setDialog(null);
    refresh();
  }

  async function toggle(item) {
    const next = !item.done;
    await base44.entities.PlanItem.update(item.id, { done: next });
    refresh();
    if (next) {
      await logStudy({
        userId: user.id,
        profile,
        enrolment: enrolments.find((e) => e.id === item.enrolment_id),
        topic: { id: item.topic_id },
        activity: item.activity,
        minutes: 0,
        xp: 10,
      });
      queryClient.invalidateQueries({ queryKey: ["study"] });
    }
  }

  async function acceptSuggestion(suggestion, dayIso) {
    await base44.entities.PlanItem.create({
      ...suggestion,
      plan_date: dayIso || days[0].iso,
      title: suggestion.topic_title,
      user_id: user.id,
      done: false,
    });
    refresh();
  }

  if (!enrolments.length) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-8 text-center">
        <CalendarDays className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-ink">Add a subject first</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">Your week is planned across the subjects you are studying.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold text-ink">Your week</h1>
          <p className="mt-1 text-[0.875rem] text-slate-600">
            Plan any subject on any day. Add, move, edit or delete anything — suggestions are only ever suggestions.
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setWeekOffset((w) => w - 1)}
            aria-label="Previous week"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-slate-600 hover:text-ink sm:h-9 sm:w-9"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-[8.5rem] text-center text-[0.8125rem] font-semibold text-ink">
            {format(days[0].date, "d MMM")} – {format(days[6].date, "d MMM")}
          </span>
          <button
            type="button"
            onClick={() => setWeekOffset((v) => v + 1)}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-border text-slate-600 hover:text-ink sm:h-9 sm:w-9"
            aria-label="Next week"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setWeekOffset(0)}
            className="ml-1 h-11 rounded-md border border-border px-3 text-[0.8125rem] font-semibold text-slate-700 hover:border-slate-400 sm:h-9"
          >
            This week
          </button>
        </div>
        <p className="text-[11.5px] text-slate-500">
          {planned ? planned + " min planned" : "Nothing planned yet"}
          {completed ? " · " + completed + " min done" : ""}
        </p>
      </div>

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-7">
            {days.map((day) => (
              <WeekColumn
                key={day.iso}
                label={day.label}
                dayNumber={day.dayNumber}
                monthShort={format(day.date, "MMM")}
                isToday={day.isToday}
                items={byDay[day.iso] || []}
                suggestions={suggestionsByDay[day.iso] || []}
                onToggle={toggle}
                onEdit={(item) => setDialog(item)}
                onAdd={() => setDialog({ plan_date: day.iso })}
                onAccept={(suggestion) => acceptSuggestion(suggestion, day.iso)}
              />
            ))}
          </div>
        </div>
      )}

      {sessions.length > 0 && (
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <h2 className="text-[0.8125rem] font-semibold text-ink">Recently logged</h2>
          <ul className="mt-2 space-y-1.5">
            {sessions.slice(0, 5).map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 text-[11.5px]">
                <span className="truncate text-slate-700">
                  {s.subject_name || "Study session"} · {s.activity} · {s.session_date}
                </span>
                <span className="shrink-0 font-semibold text-slate-600">{s.minutes} min</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <PlanItemDialog
        open={dialog !== null}
        onClose={() => setDialog(null)}
        draft={dialog}
        enrolments={enrolments}
        topics={topics}
        onSave={saveBlock}
        onDelete={removeBlock}
      />
    </div>
  );
}