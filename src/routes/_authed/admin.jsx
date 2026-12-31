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
  { to: "/admin/diagrams", label: "Visual library" },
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
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Administration</p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-slate-900">Content management</h1>
      </div>

      <div className="flex gap-1 overflow-x-auto border-b border-slate-200 pb-px">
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
      </div>

      <Outlet />
    </div>
  );
}