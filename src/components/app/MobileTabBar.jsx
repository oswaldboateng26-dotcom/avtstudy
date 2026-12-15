import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarClock,
  CalendarDays,
  LayoutDashboard,
  Layers,
  LogOut,
  MessageSquare,
  MoreHorizontal,
  Settings,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useAuth } from "@/lib/AuthContext";

/*
 * The phone navigation.
 *
 * Seven destinations do not fit across a 320px screen without the labels
 * colliding, so the bar keeps the four a student opens every day and gathers
 * the rest into a "More" sheet. Every destination stays reachable, each row in
 * the sheet is a full 44px target with its whole label visible, and the active
 * tab is marked three ways at once — gold bar, charcoal text and heavier weight
 * — so it reads at a glance rather than relying on colour alone.
 */

const TABS = [
  { label: "Home", to: "/dashboard", icon: LayoutDashboard },
  { label: "Subjects", to: "/my-qualifications", icon: BookOpen },
  { label: "Cards", to: "/flashcards", icon: Layers },
  { label: "Planner", to: "/planner", icon: CalendarDays },
];

const MORE = [
  { label: "Practice questions", to: "/practice", icon: Sparkles },
  { label: "Exams and timetable", to: "/exams", icon: CalendarClock },
  { label: "Study assistant", to: "/assistant", icon: MessageSquare },
  { label: "Leaderboard", to: "/leaderboard/$scope", params: { scope: "global" }, icon: Trophy },
  { label: "Progress", to: "/progress", icon: TrendingUp },
  { label: "Account settings", to: "/settings", icon: Settings },
];

function isActive(pathname, to) {
  if (to === "/dashboard") return pathname === "/dashboard" || pathname === "/";
  if (to === "/leaderboard/$scope") return pathname.startsWith("/leaderboard");
  return pathname === to || pathname.startsWith(`${to}/`);
}

function TabBody({ icon: Icon, label, active }) {
  return (
    <>
      <span
        className={
          "absolute inset-x-2 top-0 h-0.5 rounded-full transition-colors " +
          (active ? "bg-primary" : "bg-transparent")
        }
        aria-hidden="true"
      />
      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className={"w-full truncate text-center " + (active ? "font-semibold text-ink" : "text-slate-600")}>
        {label}
      </span>
    </>
  );
}

export default function MobileTabBar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const moreActive = MORE.some((item) => isActive(pathname, item.to));

  const itemClass =
    "relative flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-1.5 text-[11px] font-medium leading-none transition-colors active:bg-secondary";

  return (
    <>
      <nav
        aria-label="Primary"
        className="bottom-nav-height pb-safe fixed inset-x-0 bottom-0 z-30 flex items-stretch border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden"
      >
        {TABS.map((item) => {
          const active = isActive(pathname, item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={itemClass}
              aria-current={active ? "page" : undefined}
            >
              <TabBody icon={item.icon} label={item.label} active={active} />
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className={itemClass}
        >
          <TabBody icon={MoreHorizontal} label="More" active={moreActive} />
        </button>
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl pb-safe">
          <SheetHeader className="text-left">
            <SheetTitle>More</SheetTitle>
          </SheetHeader>

          <ul className="mt-3 space-y-0.5">
            {MORE.map((item) => {
              const Icon = item.icon;
              const active = isActive(pathname, item.to);
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    params={item.params}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={
                      "flex min-h-[48px] items-center gap-3 rounded-lg px-3 text-[0.9375rem] font-medium transition-colors " +
                      (active ? "bg-primary/25 text-ink" : "text-slate-700 hover:bg-secondary hover:text-ink")
                    }
                  >
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="mt-2 flex min-h-[48px] w-full items-center gap-3 rounded-lg border-t border-border px-3 pt-2 text-left text-[0.9375rem] font-medium text-slate-700 hover:bg-secondary hover:text-ink"
          >
            <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
            Sign out
          </button>
        </SheetContent>
      </Sheet>
    </>
  );
}