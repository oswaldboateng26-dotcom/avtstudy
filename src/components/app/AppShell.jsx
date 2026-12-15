import { useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarClock,
  CalendarDays,
  Flame,
  LayoutDashboard,
  Layers,
  LogOut,
  MessageSquare,
  Settings,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { Wordmark } from "@/components/site/SiteHeader";
import ThemeToggle from "@/components/site/ThemeToggle";
import { AmbientBackdrop } from "@/components/motion/Ambient";
import SkipLink from "@/components/site/SkipLink";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { currentStreak } from "@/lib/study";

const PRIMARY = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "My subjects", to: "/my-qualifications", icon: BookOpen },
  { label: "Flashcards", to: "/flashcards", icon: Layers },
  { label: "Practice", to: "/practice", icon: Sparkles },
  { label: "Planner", to: "/planner", icon: CalendarDays },
  { label: "Exams", to: "/exams", icon: CalendarClock },
  { label: "Assistant", to: "/assistant", icon: MessageSquare },
  { label: "Leaderboard", to: "/leaderboard/$scope", params: { scope: "global" }, icon: Trophy },
  { label: "Progress", to: "/progress", icon: TrendingUp },
];

const MOBILE = [
  { label: "Home", to: "/dashboard", icon: LayoutDashboard },
  { label: "Subjects", to: "/my-qualifications", icon: BookOpen },
  { label: "Cards", to: "/flashcards", icon: Layers },
  { label: "Planner", to: "/planner", icon: CalendarDays },
  { label: "Exams", to: "/exams", icon: CalendarClock },
  { label: "Ask", to: "/assistant", icon: MessageSquare },
  { label: "Ranks", to: "/leaderboard/$scope", params: { scope: "global" }, icon: Trophy },
];

export default function AppShell() {
  const { user, profile, isLoading, data } = useStudy();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const needsOnboarding = !isLoading && data && !profile?.onboarding_complete;

  useEffect(() => {
    if (needsOnboarding && pathname !== "/onboarding") {
      navigate({ to: "/onboarding", replace: true });
    }
  }, [needsOnboarding, pathname, navigate]);

  useEffect(() => {
    document.documentElement.classList.toggle("text-scale-large", profile?.text_scale === "large");
  }, [profile?.text_scale]);

  return (
    <div className="relative isolate min-h-screen bg-background">
      <AmbientBackdrop />
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-16 items-center px-5">
          <Wordmark />
        </div>

        <div className="mx-3 mb-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-900">{currentStreak(profile)} day streak</p>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500">{profile?.xp || 0} XP earned</p>
        </div>

        <nav aria-label="Study" className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
          {PRIMARY.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.to}
                params={item.params}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[0.8125rem] font-medium text-slate-700 transition-colors hover:bg-secondary hover:text-ink"
                activeProps={{ className: "bg-primary/25 text-ink hover:bg-primary/25 hover:text-ink" }}
                activeOptions={{ exact: item.to === "/dashboard" }}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}

        </nav>

        <div className="border-t border-slate-200 p-3">
          <Link
            to="/settings"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[0.8125rem] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            activeProps={{ className: "bg-primary/10 text-primary" }}
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
            Account settings
          </Link>
          <button
            type="button"
            onClick={() => logout()}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[0.8125rem] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-60">
        <SkipLink />
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur lg:h-16 lg:px-8">
          <div className="lg:hidden">
            <Wordmark />
          </div>
          <div className="hidden lg:block">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" })}
            </p>
            <p className="text-[0.9375rem] font-semibold text-slate-900">
              {profile?.first_name ? `Hi, ${profile.first_name}` : user?.full_name || "Student"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:inline-flex" />
            <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-300 lg:hidden">
              <Flame className="h-3 w-3" aria-hidden="true" />
              {currentStreak(profile)}
            </span>
            <Link
              to="/leaderboard/$scope"
              params={{ scope: "global" }}
              className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-ink ring-1 ring-border lg:hidden"
            >
              {profile?.xp || 0} XP
            </Link>
            <Link
              to="/settings"
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-ink text-[13px] font-semibold text-white"
              aria-label="Account settings"
            >
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
              ) : (
                (profile?.first_name || user?.full_name || "S").slice(0, 1).toUpperCase()
              )}
            </Link>
          </div>
        </header>

        <main
          id="main"
          tabIndex={-1}
          className="bottom-nav-space mx-auto w-full max-w-[1440px] px-4 pt-6 outline-none sm:px-6 lg:px-8 lg:pb-14"
        >
          <Outlet />
        </main>
      </div>

      <nav
        aria-label="Primary"
        className="bottom-nav-height pb-safe fixed inset-x-0 bottom-0 z-30 flex items-stretch border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden"
      >
        {/*
         * Seven tabs share one bar, so each takes an equal share and keeps its
         * label on a single line: min-w-0 lets the flex item shrink, truncate
         * stops a label colliding with its neighbour, and the 44px floor keeps
         * the target comfortable on the shortest bar. The label steps up in size
         * as the bar widens (10px at 320px, 11px from 380px, 12px from 768px),
         * so it is never clipped. The gold bar marks the active tab.
         */}
        {MOBILE.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              params={item.params}
              className="relative flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-1 px-0.5 py-1.5 text-[10px] font-medium leading-none text-slate-700 transition-colors active:bg-secondary min-[380px]:text-[11px] md:text-[12px]"
              activeProps={{ className: "text-ink font-semibold [&>span:first-child]:bg-primary" }}
              activeOptions={{ exact: item.to === "/dashboard" }}
            >
              <span
                className="absolute inset-x-1.5 top-0 h-0.5 rounded-full bg-transparent transition-colors"
                aria-hidden="true"
              />
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="w-full truncate text-center">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}