import { AlertTriangle, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
 * Loading and failure placeholders.
 *
 * One module, not one per page: every screen below is a small composition of
 * the same block, so a single primitive covers the dashboard, progress, a topic,
 * the card runner and the exam list without five near-identical components.
 *
 * The block is drawn with `bg-foreground/10`, which resolves against the
 * current theme — light, dark and high contrast all stay visible without a
 * token per mode. `.skeleton-delay` holds the whole group invisible for a
 * quarter of a second first, so a fast response never flashes a placeholder,
 * and it drops out entirely under reduced motion.
 *
 * Screen readers get one announcement per loading region (`role="status"` plus
 * a single hidden sentence) rather than a stream of empty boxes, because the
 * visual scaffolding is `aria-hidden`.
 */

export function SkeletonBlock({ className }) {
  return <div aria-hidden="true" className={cn("rounded-md bg-foreground/10", className)} />;
}

function Shell({ label, children }) {
  return (
    <div role="status" aria-busy="true" className="skeleton-delay">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="space-y-6">
        {children}
      </div>
    </div>
  );
}

/** Mirrors the dashboard: greeting panel, three starters, then two cards. */
export function DashboardSkeleton() {
  return (
    <Shell label="Loading your dashboard">
      <div className="rounded-2xl border border-slate-200 bg-ink p-6 sm:px-8">
        <SkeletonBlock className="h-3 w-32 bg-white/20" />
        <SkeletonBlock className="mt-3 h-7 w-2/3 max-w-xs bg-white/25" />
        <SkeletonBlock className="mt-2.5 h-4 w-1/2 max-w-sm bg-white/15" />
        <div className="mt-6 flex flex-wrap gap-2">
          <SkeletonBlock className="h-16 w-40 rounded-xl bg-white/15" />
          <SkeletonBlock className="h-16 w-20 rounded-xl bg-white/15" />
          <SkeletonBlock className="h-16 w-24 rounded-xl bg-white/15" />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-md border border-border bg-card p-3">
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="mt-2 h-4 w-4/5" />
            <SkeletonBlock className="mt-1.5 h-3 w-1/2" />
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-2xl border border-slate-200 bg-card p-5">
            <SkeletonBlock className="h-4 w-40" />
            <SkeletonBlock className="mt-4 h-5 w-3/4" />
            <SkeletonBlock className="mt-2 h-3.5 w-full" />
            <SkeletonBlock className="mt-1.5 h-3.5 w-2/3" />
            <div className="mt-5 flex flex-wrap gap-2">
              <SkeletonBlock className="h-10 w-32 rounded-full" />
              <SkeletonBlock className="h-10 w-28 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** Mirrors progress: heading, the five counters, the week chart, achievements. */
export function ProgressSkeleton() {
  return (
    <Shell label="Loading your progress">
      <div>
        <SkeletonBlock className="h-7 w-72 max-w-full" />
        <SkeletonBlock className="mt-2 h-4 w-96 max-w-full" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-card p-4">
            <SkeletonBlock className="h-4 w-4" />
            <SkeletonBlock className="mt-3 h-6 w-16" />
            <SkeletonBlock className="mt-1.5 h-3 w-20" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-card p-5">
        <SkeletonBlock className="h-4 w-32" />
        <div className="mt-4 flex items-end gap-2">
          {["h-12", "h-20", "h-16", "h-24", "h-10", "h-16", "h-20"].map((height, i) => (
            <SkeletonBlock key={i} className={cn("flex-1 rounded-t-md", height)} />
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-card p-4">
            <SkeletonBlock className="h-5 w-5 rounded-full" />
            <SkeletonBlock className="mt-2.5 h-4 w-2/3" />
            <SkeletonBlock className="mt-1.5 h-3 w-full" />
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** Mirrors a topic hub: heading, lesson list, progress aside. */
export function TopicSkeleton() {
  return (
    <Shell label="Loading this topic">
      <div className="flex items-center justify-between gap-2">
        <SkeletonBlock className="h-4 w-40" />
        <SkeletonBlock className="h-6 w-24 rounded-full" />
      </div>

      <div>
        <SkeletonBlock className="h-8 w-3/4 max-w-lg" />
        <SkeletonBlock className="mt-2 h-4 w-1/2 max-w-sm" />
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-card p-5">
            <SkeletonBlock className="h-4 w-28" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="mt-4 rounded-xl border border-slate-200 p-4">
                <SkeletonBlock className="h-4 w-2/3" />
                <SkeletonBlock className="mt-2 h-3.5 w-full" />
                <SkeletonBlock className="mt-1.5 h-3.5 w-4/5" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-card p-4">
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="mt-3 h-8 w-16" />
            <SkeletonBlock className="mt-2 h-2 w-full rounded-full" />
          </div>
          <SkeletonBlock className="h-24 w-full rounded-2xl" />
        </div>
      </div>
    </Shell>
  );
}

/** Mirrors the card runner: header, the card itself, the reveal control. */
export function CardsSkeleton() {
  return (
    <Shell label="Loading your cards">
      <div className="flex items-center justify-between gap-2">
        <SkeletonBlock className="h-3 w-24" />
        <SkeletonBlock className="h-5 w-16 rounded-full" />
      </div>
      <div className="rounded-2xl border border-slate-200 bg-card p-6">
        <SkeletonBlock className="h-3 w-20" />
        <SkeletonBlock className="mt-3 h-5 w-4/5" />
        <SkeletonBlock className="mt-2 h-5 w-2/3" />
        <SkeletonBlock className="mt-6 h-11 w-full rounded-full" />
      </div>
    </Shell>
  );
}

/** Mirrors the two exam panels, three rows each. */
export function ExamListSkeleton() {
  return (
    <Shell label="Loading your exam timetable">
      <div className="grid gap-5 lg:grid-cols-2">
        {[0, 1].map((panel) => (
          <div key={panel} className="rounded-lg border border-border bg-card p-5">
            <SkeletonBlock className="h-4 w-36" />
            <div className="mt-3 space-y-2">
              {[0, 1, 2].map((row) => (
                <div key={row} className="rounded-xl border border-slate-200 p-4">
                  <SkeletonBlock className="h-4 w-1/2" />
                  <SkeletonBlock className="mt-2 h-3.5 w-2/3" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** Mirrors the planner: seven day columns, two per row on a phone. */
export function PlannerSkeleton() {
  return (
    <Shell label="Loading your planner">
      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-7">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="min-h-[160px] bg-card p-3">
            <SkeletonBlock className="h-3 w-16" />
            <SkeletonBlock className="mt-3 h-14 w-full rounded-lg" />
            <SkeletonBlock className="mt-2 h-14 w-full rounded-lg" />
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** A generic list screen: heading, optional stat row, then rows. */
export function ListSkeleton({ label = "Loading", rows = 4, stats = false }) {
  return (
    <Shell label={label}>
      <div>
        <SkeletonBlock className="h-7 w-64 max-w-full" />
        <SkeletonBlock className="mt-2 h-4 w-80 max-w-full" />
      </div>

      {stats && (
        <div className="grid gap-3 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-4">
              <SkeletonBlock className="h-3 w-20" />
              <SkeletonBlock className="mt-2 h-7 w-16" />
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-card p-4">
            <SkeletonBlock className="h-4 w-2/5" />
            <SkeletonBlock className="mt-2 h-3.5 w-3/5" />
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** Mirrors a practice question: prompt, answer options, submit. */
export function PracticeSkeleton() {
  return (
    <Shell label="Loading questions">
      <div className="rounded-2xl border border-slate-200 bg-card p-6">
        <SkeletonBlock className="h-3 w-24" />
        <SkeletonBlock className="mt-3 h-5 w-full" />
        <SkeletonBlock className="mt-2 h-5 w-3/4" />
        <div className="mt-5 space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <SkeletonBlock key={i} className="h-11 w-full rounded-lg" />
          ))}
        </div>
        <SkeletonBlock className="mt-5 h-11 w-40 rounded-full" />
      </div>
    </Shell>
  );
}

/** Mirrors a lesson: heading, taught body, previous/next footer. */
export function LessonSkeleton() {
  return (
    <Shell label="Loading this lesson">
      <div className="flex items-center justify-between gap-2">
        <SkeletonBlock className="h-4 w-36" />
        <SkeletonBlock className="h-6 w-20 rounded-full" />
      </div>

      <div>
        <SkeletonBlock className="h-8 w-2/3 max-w-lg" />
        <SkeletonBlock className="mt-2 h-4 w-1/3 max-w-xs" />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-card p-5">
        <SkeletonBlock className="h-4 w-1/3" />
        {[0, 1, 2, 3].map((i) => (
          <SkeletonBlock key={i} className="mt-2 h-3.5 w-full" />
        ))}
        <SkeletonBlock className="mt-4 h-3.5 w-4/5" />
      </div>

      <div className="flex items-center justify-between gap-2">
        <SkeletonBlock className="h-10 w-28 rounded-full" />
        <SkeletonBlock className="h-10 w-28 rounded-full" />
      </div>
    </Shell>
  );
}

/**
 * A failed request is never shown as an empty state: it says what could not be
 * loaded and offers the retry the query already supports.
 */
export function LoadErrorState({ title = "We could not load this", message, onRetry }) {
  return (
    <div role="alert" className="rounded-2xl border border-slate-300 bg-card p-6 text-center">
      <AlertTriangle className="mx-auto h-6 w-6 text-deadline" aria-hidden="true" />
      <p className="mt-2 text-[0.9375rem] font-semibold text-ink">{title}</p>
      {message && <p className="mx-auto mt-1 max-w-md text-[0.875rem] leading-relaxed text-slate-600">{message}</p>}
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="mt-4 h-11 rounded-md">
          <RotateCw className="mr-1.5 h-4 w-4" aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  );
}