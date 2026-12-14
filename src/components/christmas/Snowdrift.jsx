/**
 * A soft snow ridge used as a divider. Colour comes from the text colour at the
 * call site (text-card, text-background, …), so it always matches the surface
 * it is sitting on.
 */
export default function Snowdrift({ className = "", flip = false }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className={`block h-7 w-full ${flip ? "rotate-180" : ""}`}
        focusable="false"
      >
        <path
          d="M0,42 C120,12 240,58 360,34 C480,10 600,56 720,32 C840,8 960,54 1080,30 C1200,6 1320,52 1440,28 L1440,60 L0,60 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}