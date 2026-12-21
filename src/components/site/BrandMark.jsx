import { Link } from "@tanstack/react-router";

// Original AVT artwork, cropped to its visible bounds.
export default function BrandMark({ tone = 'dark' }) {
  return (
    <Link to="/" aria-label="AVT Study home" className={`inline-flex shrink-0 items-center gap-2 text-[1.42rem] font-bold tracking-[-.055em] ${tone === 'light' ? 'text-white' : 'text-foreground'}`}>
      <svg viewBox="230 250 518 524" className="h-10 w-10" aria-hidden="true">
        <path fill="currentColor" d="M232 719 495 252 588 305 432 582H590V637H401L325 772Z" />
        <path fill="currentColor" className="text-sun" d="M590 337H629V434H668V532H707V629H745V745H590Z" />
      </svg>
      AVT Study
    </Link>
  );
}