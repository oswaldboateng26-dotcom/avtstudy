const COLOURS = ["#DCAB2E", "#24704F", "#A8232F", "#FEFCF6", "#14261E"];

/**
 * A small burst of confetti. Loaded on demand so the library never lands in the
 * initial bundle. Used wherever a student earns something.
 */
export function celebrate(options = {}) {
  import("canvas-confetti")
    .then(({ default: confetti }) => {
      confetti({
        particleCount: 60,
        spread: 68,
        startVelocity: 34,
        scalar: 0.9,
        ticks: 180,
        origin: { y: 0.65 },
        colors: COLOURS,
        disableForReducedMotion: true,
        ...options,
      });
    })
    .catch(() => {});
}

/** The full celebration: three bursts from the sides plus a centre shower. */
export function celebrateBig() {
  celebrate({ particleCount: 90, spread: 90, origin: { x: 0.2, y: 0.7 } });
  setTimeout(() => celebrate({ particleCount: 90, spread: 90, origin: { x: 0.8, y: 0.7 } }), 160);
  setTimeout(() => celebrate({ particleCount: 140, spread: 120, startVelocity: 45, origin: { y: 0.4 } }), 320);
}

/**
 * The same burst, in the Christmas palette and with a few stars in it. Fired
 * when a student finishes the last lesson of a revision unit.
 */
export function celebrateFestive() {
  celebrate({
    particleCount: 110,
    spread: 84,
    startVelocity: 40,
    origin: { y: 0.6 },
    shapes: ["star", "circle"],
    scalar: 1,
  });
}