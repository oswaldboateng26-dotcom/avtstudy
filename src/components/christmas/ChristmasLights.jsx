const BULBS = [
  { tone: "bg-holly", glow: "--holly" },
  { tone: "bg-gold", glow: "--gold" },
  { tone: "bg-mastery", glow: "--mastery" },
  { tone: "bg-snow", glow: "--snow" },
];

const COUNT = 26;

/**
 * A garland of lights for the top of the header. Purely decorative: the bulbs
 * twinkle on a staggered cycle and the wire sways very slightly.
 */
export default function ChristmasLights({ className = "" }) {
  return (
    <div className={`christmas-garland pointer-events-none relative h-4 ${className}`} aria-hidden="true">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="flex h-full items-start justify-between px-1">
        {Array.from({ length: COUNT }).map((_, i) => {
          const bulb = BULBS[i % BULBS.length];
          return (
            <span
              key={i}
              className={`christmas-bulb mt-0.5 h-2 w-2 shrink-0 rounded-full ${bulb.tone}`}
              style={{
                animationDelay: `${(i % 7) * 0.28}s`,
                boxShadow: `0 0 10px 2px hsl(var(${bulb.glow}) / 0.65)`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}