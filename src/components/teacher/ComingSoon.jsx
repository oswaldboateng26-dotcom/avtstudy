import { Construction } from "lucide-react";

/**
 * A section that is planned but not built yet. It states that plainly and shows
 * no numbers at all, so nothing here can be mistaken for real class data.
 */
export default function ComingSoon({ title, body }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-card p-8 text-center">
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-ink">
        <Construction className="h-5 w-5" aria-hidden="true" />
      </span>
      <h2 className="mt-3 text-[1.0625rem] font-semibold text-ink">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-md text-[0.875rem] leading-relaxed text-slate-600">
        {body}
      </p>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Not available yet
      </p>
    </div>
  );
}