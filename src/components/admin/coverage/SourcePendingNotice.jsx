import { AlertTriangle } from "lucide-react";

/**
 * Shown while the 38 criteria are unseeded. The measurement foundation is in
 * place, but nothing can be measured until the official text is transcribed
 * verbatim, so this states the block rather than showing empty tables.
 */
export default function SourcePendingNotice({ criteriaCount = 38 }) {
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50 p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <div className="space-y-2">
          <h2 className="font-heading text-base font-semibold text-amber-900">
            No criteria are seeded yet
          </h2>
          <p className="text-sm leading-relaxed text-amber-900">
            The measurement foundation is built and ready. Seeding the {criteriaCount} official core
            criteria is blocked because the Range requirements could not be transcribed verbatim
            from the specification in this phase. Coverage is only ever measured against the
            official wording, so no criterion has been created from AVT lesson wording or from a
            paraphrase.
          </p>
          <p className="text-sm leading-relaxed text-amber-900">
            Until the source text is confirmed page by page, nothing can be staged or promoted, and
            no coverage status exists to report. No student-facing screen shows any of this.
          </p>
        </div>
      </div>
    </div>
  );
}