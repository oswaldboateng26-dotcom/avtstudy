/**
 * Wraps a word or phrase so a little snow rests on top of it, with a couple of
 * twinkling crystals. The effect is drawn in CSS (see .frost-word) so the text
 * itself stays real, selectable and readable by a screen reader.
 */
export default function FrostWord({ children, className = "" }) {
  return <span className={`frost-word ${className}`}>{children}</span>;
}