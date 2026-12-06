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
} from "lucide-react";
import { Wordmark } from "@/components/site/SiteHeader";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";

const PRIMARY = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "My subjects", to: "/my-qualifications", icon: BookOpen },
  { label: "Flashcards", to: "/flashcards", icon: Layers },
  { label: "Practice", to: "/practice", icon: Sparkles },
  { label: "Planner", to: "/planner", icon: CalendarDays },
  { label: "Exams", to: "/exams", icon: CalendarClock },
  { label: "Assistant", to: "/assistant", icon: MessageSquare },
  { label: "Progress", to: "/progress", icon: TrendingUp },
];

const MOBILE = [
  { label: "Home", to: "/dashboard", icon: LayoutDashboard },
  { label: "Subjects", to: "/my-qualifications", icon: BookOpen },
  { label: "Cards", to: "/flashcards", icon: Layers },
  { label: "Planner", to: "/planner", icon: CalendarDays },
  { label: "Exams", to: "/exams", icon: CalendarClock },
  { label: "Ask", to: "/assistant", icon: MessageSquare },
];

const ACTIVE = "bg-secondary text-ink font-semibold shadow-[inset_2px_0_0_hsl(var(--primary))]";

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
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[15.5rem] flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center border-b border-border px-5">
          <Wordmark />
        </div>

        <div className="border-b border-border px-4 py-3.5">
          <div className="flex items-baseline gap-1.5">
            <Flame className="h-3.5 w-3.5 self-center text-deadline" aria-hidden="true" />
            <p className="font-display text-[1.0625rem] font-semibold leading-none text-ink">{profile?.streak_count || 0}</p>
            <p className="text-[11px] text-slate-500">day streak</p>
          </div>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">
            {profile?.xp || 0} XP earned
          </p>
        </div>

        <nav aria-label="Study" className="flex-1 space-y-px overflow-y-auto p-2.5">
          {PRIMARY.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[0.8125rem] font-medium text-slate-600 transition-colors hover:bg-surface hover:text-ink"
                activeProps={{ className: ACTIVE }}
                activeOptions={{ exact: item.to === "/dashboard" }}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-2.5">
          <Link
            to="/settings"
            className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[0.8125rem] font-medium text-slate-600 hover:bg-surface hover:text-ink"
            activeProps={{ className: ACTIVE }}
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
            Account settings
          </Link>
          <button
            type="button"
            onClick={() => logout()}
            className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[0.8125rem] font-medium text-slate-600 hover:bg-surface hover:text-ink"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-[15.5rem]">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur lg:h-16 lg:px-8">
          <div className="lg:hidden">
            <Wordmark />
          </div>
          <div className="hidden lg:block">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" })}
            </p>
            <p className="text-[0.875rem] font-semibold text-ink">
              {profile?.first_name ? `Hi, ${profile.first_name}` : user?.full_name || "Student"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 border border-border bg-card px-2 py-1 text-[11px] font-semibold text-ink lg:hidden">
              <Flame className="h-3 w-3 text-deadline" aria-hidden="true" />
              {profile?.streak_count || 0}
            </span>
            <Link
              to="/settings"
              className="flex h-9 w-9 items-center justify-center rounded-md bg-ink text-[13px] font-semibold text-white"
              aria-label="Account settings"
            >
              {(profile?.first_name || user?.full_name || "S").slice(0, 1).toUpperCase()}
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-14">
          <Outlet />
        </main>
      </div>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-stretch border-t border-border bg-card lg:hidden"
      >
        {MOBILE.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="flex flex-1 flex-col items-center justify-center gap-1 border-t-2 border-transparent text-[10px] font-medium text-slate-500"
              activeProps={{ className: "border-primary text-ink" }}
              activeOptions={{ exact: item.to === "/dashboard" }}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}