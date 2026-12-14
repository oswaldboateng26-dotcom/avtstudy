/**
 * Snow across the whole site: fixed, decorative and completely inert.
 *
 * No pointer events, hidden from assistive technology, and switched off in CSS
 * for anyone whose device asks for reduced motion. Flake positions come from a
 * seeded generator rather than Math.random so the server and the client render
 * exactly the same flakes — random values would otherwise break hydration.
 */
function seededFlakes(count) {
  let seed = 20251225;
  const next = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };

  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: next() * 100,
    size: 2 + next() * 4.5,
    duration: 9 + next() * 13,
    delay: next() * 16,
    drift: -70 + next() * 140,
    opacity: 0.35 + next() * 0.55,
  }));
}

const FLAKES = seededFlakes(46);

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `-${flake.delay}s`,
            "--flake-drift": `${flake.drift}px`,
            "--flake-opacity": flake.opacity,
          }}
        />
      ))}
    </div>
  );
}