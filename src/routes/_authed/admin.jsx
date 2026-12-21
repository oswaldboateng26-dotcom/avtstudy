import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_authed/admin")({
  component: AdminLayout,
});

const TABS = [
  { to: "/admin", label: "Overview" },
  { to: "/admin/catalogue", label: "Qualifications" },
  { to: "/admin/content", label: "Content" },
  { to: "/admin/ai-studio", label: "AI Teaching Studio" },
  { to: "/admin/course-drafts", label: "Course staging" },
  { to: "/admin/exams", label: "Exam timetable" },
  { to: "/admin/teachers", label: "Teachers" },
  { to: "/admin/ai-access", label: "AI access" },
];

function AdminLayout() {
  const { user } = useAuth();

  if (user?.role !== "admin") {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <Shield className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">Administrators only</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">
          This area manages the qualification catalogue and revision content. Ask a platform administrator for access.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header className="border-y border-l-4 border-l-primary bg-card px-5 py-6 sm:px-8">
        <p className="label-meta">Administration</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Content management</h1>
      </header>

      <nav aria-label="Administration" className="flex flex-wrap gap-x-3 border-b bg-card px-3 pt-2">
        {TABS.map((t) => (
          <Link
            key={t.to}
            to={t.to}
            className="shrink-0 rounded-t-lg px-3.5 py-2.5 text-[0.8125rem] font-semibold text-slate-500 hover:text-slate-800"
            activeProps={{ className: "border-b-2 border-primary text-primary hover:text-primary" }}
            activeOptions={{ exact: t.to === "/admin" }}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      <Outlet />
    </div>
  );
}