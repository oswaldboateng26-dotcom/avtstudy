import { Link, Outlet } from "@tanstack/react-router";
import {
  BookOpen,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from "lucide-react";
import { Wordmark } from "@/components/site/SiteHeader";
import ThemeToggle from "@/components/site/ThemeToggle";
import SkipLink from "@/components/site/SkipLink";
import TeacherStatusBadge from "@/components/teacher/TeacherStatusBadge";
import { useTeacher } from "@/components/teacher/TeacherContext";
import { useAuth } from "@/lib/AuthContext";

const NAV = [
  { label: "Overview", to: "/teacher", icon: LayoutDashboard, exact: true },
  { label: "My classes", to: "/teacher/classes", icon: BookOpen },
  { label: "Students", to: "/teacher/students", icon: Users },
  { label: "Assignments", to: "/teacher/assignments", icon: ClipboardList },
  { label: "Reports", to: "/teacher/reports", icon: GraduationCap },
  { label: "Settings", to: "/teacher/settings", icon: Settings },
];

/**
 * The teacher dashboard shell. Deliberately separate from the student shell so no
 * student navigation, streak panel or study route is reachable from here.
 */
export default function TeacherShell() {
  const { profile, institution } = useTeacher();
  const { logout } = useAuth();

  const navLink = (item) => {
    const Icon = item.icon;
    return (
      <Link
        key={item.to}
        to={item.to}
        className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-[0.8125rem] font-medium text-slate-700 transition-colors hover:bg-secondary hover:text-ink"
        activeProps={{ className: "border-l-2 border-primary bg-secondary font-semibold text-foreground" }}
        activeOptions={{ exact: item.exact }}
      >
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="relative min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-16 items-center px-5">
          <Wordmark />
        </div>

        <div className="mx-3 mb-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
          <p className="truncate text-[0.8125rem] font-semibold text-ink">
            {profile?.display_name || "Teacher"}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-slate-500">
            {institution?.name || "Institution not set"}
          </p>
          <TeacherStatusBadge status={profile?.status} className="mt-2" />
        </div>

        <nav aria-label="Teacher" className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
          {NAV.map(navLink)}
        </nav>

        <div className="border-t border-slate-200 p-3">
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

      <div className="lg:pl-64">
        <SkipLink />
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-slate-200 bg-card px-4 lg:h-16 lg:px-8">
          <div className="lg:hidden">
            <Wordmark />
          </div>
          <div className="hidden min-w-0 lg:block">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              School workspace
            </p>
            <p className="truncate text-[0.9375rem] font-semibold text-ink">
              {institution?.name || "No institution set"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <TeacherStatusBadge status={profile?.status} className="lg:hidden" />
            <ThemeToggle className="hidden sm:inline-flex" />
          </div>
        </header>

        {/* Below the desktop breakpoint the sidebar is gone, so the same
            navigation runs as a scrollable strip rather than a hidden menu. */}
        <nav
          aria-label="Teacher sections"
          className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2 lg:hidden"
        >
          {NAV.map(navLink)}
        </nav>

        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1280px] px-4 pb-14 pt-6 outline-none sm:px-6 lg:px-8"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}