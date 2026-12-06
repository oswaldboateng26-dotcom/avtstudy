import { Link } from "@tanstack/react-router";

export default function EmptyState({ icon: Icon, title, body, actionLabel, actionTo, onAction }) {
  return (
    <div className="border border-dashed border-slate-300 bg-card px-8 py-10 text-center">
      {Icon && (
        <span className="mx-auto flex h-10 w-10 items-center justify-center border border-border bg-surface text-slate-500">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
      <h3 className="mt-4 font-display text-[1rem] font-semibold text-ink">{title}</h3>
      {body && <p className="mx-auto mt-1.5 max-w-sm text-[0.8125rem] leading-relaxed text-slate-600">{body}</p>}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-5 inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink transition-opacity hover:opacity-90"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink transition-opacity hover:opacity-90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}