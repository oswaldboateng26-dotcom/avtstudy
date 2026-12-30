import { Link } from "@tanstack/react-router";

export default function EmptyState({ icon: Icon, title, body, actionLabel, actionTo, onAction }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
      {Icon && (
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <h3 className="mt-3 text-[1rem] font-semibold text-slate-900">{title}</h3>
      {body && <p className="mx-auto mt-1.5 max-w-sm text-[0.8125rem] leading-relaxed text-slate-600">{body}</p>}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-action px-5 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-action px-5 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}