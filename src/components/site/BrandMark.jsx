import { Link } from "@tanstack/react-router";

/**
 * AVT Study identity: the angular Solar Yellow "A" with a charcoal stepped base,
 * locked up with the two-line AVT / Study wordmark. Charcoal on yellow, never white.
 */
export default function BrandMark({ tone = "dark" }) {
  const ink = tone === "light" ? "text-white" : "text-ink";

  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="AVT Study home">
      {/* The artwork never changes: on dark surfaces it sits on a white tile so its dark steps stay visible. */}
      <svg
        viewBox="0 0 100 100"
        className={`h-9 w-9 shrink-0 dark:rounded-md dark:bg-[#ffffff] dark:p-1 ${tone === "light" ? "rounded-md bg-[#ffffff] p-1" : ""}`}
        role="img"
        aria-hidden="true"
      >
        <path d="M6 94 40 6h20l34 88H66L50 44 34 94Z" fill="#F5C928" />
        <path d="M4 94V80h13V66h13V52h12v42Z" fill="#211F18" />
      </svg>
      <span className="flex flex-col justify-center">
        <span className={`text-[1.0625rem] font-bold leading-[0.86] tracking-[-0.03em] ${ink}`}>AVT</span>
        <span className={`text-[1.0625rem] font-bold leading-[0.86] tracking-[-0.03em] ${ink}`}>Study</span>
      </span>
    </Link>
  );
}