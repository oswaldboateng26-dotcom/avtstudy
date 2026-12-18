import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, Loader2, ShieldAlert } from "lucide-react";
import { getCoverageAudit } from "@/lib/coverageFns";
import { useAuth } from "@/lib/AuthContext";
import { readServerError } from "@/lib/serverError";
import CoverageSummaryCards from "@/components/admin/coverage/CoverageSummaryCards";
import SectionTotalsTable from "@/components/admin/coverage/SectionTotalsTable";
import CriterionTable from "@/components/admin/coverage/CriterionTable";
import SourcePendingNotice from "@/components/admin/coverage/SourcePendingNotice";

export const Route = createFileRoute("/_authed/admin/coverage")({
  component: CoverageAuditPage,
});

/**
 * Read-only criterion audit. Administrator only, and the records never leave the
 * admin area: the entities are admin-only on every operation and no student
 * screen reads them.
 */
function CoverageAuditPage() {
  const { user, isLoadingAuth } = useAuth();
  const isAdmin = user?.role === "admin";
  const audit = useServerFn(getCoverageAudit);

  const { data, isLoading, error } = useQuery({
    queryKey: ["coverage-audit"],
    queryFn: () => audit(),
    enabled: isAdmin,
  });

  if (isLoadingAuth) {
    return (
      <Shell>
        <Loading />
      </Shell>
    );
  }

  if (!isAdmin) {
    return (
      <Shell>
        <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
          <ShieldAlert className="mt-0.5 h-5 w-5 text-red-700" aria-hidden="true" />
          <p className="text-sm text-slate-700">
            This page is for administrators. Criterion coverage records are restricted to them.
          </p>
        </div>
      </Shell>
    );
  }

  if (isLoading) {
    return (
      <Shell>
        <Loading />
      </Shell>
    );
  }

  if (error) {
    const { message } = readServerError(error);
    return (
      <Shell>
        <div className="rounded-xl border border-red-300 bg-red-50 p-5 text-sm text-red-900">
          {message || "The coverage audit could not be loaded."}
        </div>
      </Shell>
    );
  }

  const summary = data?.summary;
  const criteria = data?.criteria || [];

  return (
    <Shell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full bg-secondary px-3 py-1 font-medium text-slate-800">
            {data?.specification ? `${data.specification.code} · ${data.specification.version}` : "No specification"}
          </span>
          <span className="text-muted-foreground">
            Active run: {data?.activeRunId || "none"}
          </span>
          <span className="text-muted-foreground">
            Rows: {data?.rowCount ?? 0}
          </span>
          {data?.pointer?.promoted_at ? (
            <span className="text-muted-foreground">Promoted: {data.pointer.promoted_at}</span>
          ) : null}
        </div>

        {data?.pendingSource ? <SourcePendingNotice criteriaCount={38} /> : null}

        <CoverageSummaryCards summary={summary} />

        {summary?.bySection?.length ? (
          <section className="space-y-2">
            <h2 className="font-heading text-base font-semibold text-slate-900">Coverage by section</h2>
            <SectionTotalsTable sections={summary.bySection} />
          </section>
        ) : null}

        {criteria.length ? (
          <section className="space-y-2">
            <h2 className="font-heading text-base font-semibold text-slate-900">Core criteria</h2>
            <p className="text-sm text-muted-foreground">
              Status is computed from the active run's evidence. Open a criterion to see its teaching
              locations, the evidence relied on and any outstanding range requirements.
            </p>
            <CriterionTable criteria={criteria} />
          </section>
        ) : null}

        {summary?.specialism?.total ? (
          <section className="space-y-2">
            <h2 className="font-heading text-base font-semibold text-slate-900">Occupational specialisms</h2>
            <p className="text-sm text-muted-foreground">
              Counted separately and never combined with core coverage: {summary.specialism.complete} of{" "}
              {summary.specialism.total} complete.
            </p>
          </section>
        ) : null}
      </div>
    </Shell>
  );
}

function Shell({ children }) {
  return (
    <div className="stage max-w-5xl py-8">
      <Link
        to="/admin"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Administration
      </Link>
      <header className="mb-6">
        <h1 className="font-heading text-2xl font-semibold text-slate-900">Criterion coverage</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Measurement only. Nothing here is shown to students, and no status is published to any
          student-facing screen.
        </p>
      </header>
      {children}
    </div>
  );
}

function Loading() {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      Loading the coverage audit…
    </div>
  );
}