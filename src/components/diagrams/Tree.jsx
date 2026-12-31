import DiagramFrame from "@/components/diagrams/DiagramFrame";

/**
 * A hierarchy — work breakdown structure, organisation chart, cost tree.
 *
 * Drawn as nested blocks rather than an SVG so the text wraps, stays selectable
 * and reflows on a phone. Each branch is a labelled column; children sit beneath
 * it under a rule, which is the same reading order as the chart it represents.
 */
export default function Tree({ title, caption, howToRead, root, branches = [], footnote }) {
  if (!root || !branches.length) return null;

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <div className="flex flex-col items-center">
        <div className="rounded-xl bg-ink px-4 py-2 text-center text-[0.8125rem] font-semibold text-white">
          {root}
        </div>
        <div aria-hidden="true" className="h-4 w-px bg-border" />
        <div className="grid w-full gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch) => (
            <div key={branch.label} className="rounded-xl border border-border bg-background p-3">
              <p className="text-[0.8125rem] font-semibold text-foreground">{branch.label}</p>
              {branch.detail && (
                <p className="mt-0.5 text-[0.75rem] leading-relaxed text-muted-foreground">{branch.detail}</p>
              )}
              {Array.isArray(branch.children) && branch.children.length > 0 && (
                <ul className="mt-2 space-y-1 border-t border-border pt-2">
                  {branch.children.map((child) => (
                    <li key={child} className="flex gap-1.5 text-[0.75rem] leading-relaxed text-foreground">
                      <span aria-hidden="true" className="text-muted-foreground">
                        —
                      </span>
                      <span>{child}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </DiagramFrame>
  );
}