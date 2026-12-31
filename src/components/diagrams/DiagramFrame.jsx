/**
 * The frame every static diagram sits in.
 *
 * A diagram on its own is a picture; a diagram with a title, a caption and a
 * sentence saying how to read it is teaching. The caption and the reading note
 * are visible text, not hidden alternatives, because a learner who cannot see
 * the drawing needs the same explanation a learner who can see it gets.
 */
export default function DiagramFrame({ title, caption, howToRead, footnote, children }) {
  return (
    <figure className="not-prose my-7 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {title && (
        <div className="border-b border-border px-4 py-3 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">Diagram</p>
          <h3 className="mt-1 text-base font-semibold text-foreground sm:text-lg">{title}</h3>
        </div>
      )}
      <div className="px-3 py-4 sm:px-5">{children}</div>
      {(caption || howToRead || footnote) && (
        <figcaption className="space-y-1.5 border-t border-border bg-muted/40 px-4 py-3 sm:px-5">
          {caption && <p className="text-sm font-medium text-foreground">{caption}</p>}
          {howToRead && <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">{howToRead}</p>}
          {footnote && <p className="text-[0.75rem] leading-relaxed text-muted-foreground">{footnote}</p>}
        </figcaption>
      )}
    </figure>
  );
}