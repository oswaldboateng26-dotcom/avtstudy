/**
 * Adds up the marks the marker actually reported for one sitting.
 *
 * Only entries carrying a usable awarded value and a positive available total
 * are counted. A question the marker could not score is skipped rather than
 * assumed to be worth some default, so the total never invents marks and the
 * percentage is never diluted by a guessed maximum.
 */
export function summariseMarks(entries) {
  let awarded = 0;
  let available = 0;
  let counted = 0;

  for (const entry of entries || []) {
    const scored = Number(entry?.awarded);
    const outOf = Number(entry?.total);
    if (!Number.isFinite(scored) || !Number.isFinite(outOf) || outOf <= 0) continue;
    // A mark above the question's own total is not a mark: clamp it.
    awarded += Math.min(Math.max(scored, 0), outOf);
    available += outOf;
    counted += 1;
  }

  return {
    awarded: Math.round(awarded),
    available: Math.round(available),
    percent: available > 0 ? Math.round((awarded / available) * 100) : null,
    counted,
  };
}