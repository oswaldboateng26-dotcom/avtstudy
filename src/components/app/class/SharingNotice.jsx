import { Eye, EyeOff, Users } from "lucide-react";

/**
 * The notice a student agrees to, rendered entirely from the copy the server
 * sends with the preview. The page never holds its own wording, so what is on
 * screen cannot drift from the version recorded against the consent.
 */
export default function SharingNotice({ notice }) {
  if (!notice) return null;

  const audience = notice.audience || [];
  const shared = notice.shared || [];
  const notShared = notice.not_shared || [];

  return (
    <section
      aria-labelledby="sharing-notice-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5"
    >
      <h2 id="sharing-notice-heading" className="text-[1rem] font-semibold text-ink">
        What joining shares
      </h2>

      {audience.length > 0 && (
        <div className="mt-3 rounded-xl bg-slate-50 p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Who can see it
          </p>
          <ul className="mt-1.5 space-y-1">
            {audience.map((line) => (
              <li key={line} className="text-[0.875rem] leading-relaxed text-slate-700">
                {line}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        Your teacher will be able to see
      </p>
      <ul className="mt-2 space-y-1.5">
        {shared.map((line) => (
          <li key={line} className="flex gap-2 text-[0.875rem] leading-relaxed text-slate-700">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mastery" />
            {line}
          </li>
        ))}
      </ul>

      <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
        They will never see
      </p>
      <ul className="mt-2 space-y-1.5">
        {notShared.map((line) => (
          <li key={line} className="flex gap-2 text-[0.875rem] leading-relaxed text-slate-600">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-deadline" />
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}