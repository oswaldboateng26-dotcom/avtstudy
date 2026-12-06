import { Link } from "@tanstack/react-router";

/**
 * AVT Study identity: a Solar Yellow tile carrying a charcoal "A" built from an
 * ascending stroke, with an Amber dot. Charcoal on yellow, never white on yellow.
 */
export default function BrandMark({ tone = "dark", compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4 19.5 12 4.5l8 15" stroke="#211F18" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.6 14.2h6.8" stroke="#211F18" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="18.6" cy="5.4" r="1.7" fill="#E9A928" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span
          className={
            "text-[1.125rem] font-semibold leading-none tracking-tight " +
            (tone === "light" ? "text-white" : "text-ink")
          }
        >
          AVT Study
        </span>
        {!compact && (
          <span
            className={
              "mt-1 text-[0.58rem] font-semibold uppercase leading-none tracking-[0.16em] " +
              (tone === "light" ? "text-white/70" : "text-slate-500")
            }
          >
            Revision, redesigned
          </span>
        )}
      </span>
    </Link>
  );
}