/**
 * First thing in the tab order on every layout, so a keyboard or screen-reader
 * visitor can jump past the navigation straight to the page content.
 */
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-md focus:border focus:border-ink focus:bg-primary focus:px-4 focus:py-2 focus:text-[0.8125rem] focus:font-semibold focus:text-ink"
    >
      Skip to main content
    </a>
  );
}