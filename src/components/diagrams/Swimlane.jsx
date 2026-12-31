import DiagramFrame from "@/components/diagrams/DiagramFrame";

/**
 * A process laid out across the roles that perform it.
 *
 * Each lane is a role and each step sits in the lane that owns it, so a learner
 * can see where work waits and where it changes hands — the whole point of a
 * swimlane over a list. Scrolls inside its own container on a narrow screen.
 */
export default function Swimlane({ title, caption, howToRead, lanes = [], steps = [], footnote }) {
  if (!lanes.length || !steps.length) return null;

  const laneIndex = (lane) => Math.max(0, lanes.indexOf(lane));

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <div className="w-full overflow-x-auto">
        <div
          className="grid min-w-[560px] gap-x-2 gap-y-1.5"
          style={{
            gridTemplateColumns: `6.5rem repeat(${steps.length}, minmax(6rem, 1fr))`,
            gridTemplateRows: `auto repeat(${lanes.length}, auto)`,
          }}
        >
          <div aria-hidden="true" />
          {steps.map((step, index) => (
            <div key={`head-${step.label}`} className="text-center text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
              {index + 1}
            </div>
          ))}

          {lanes.map((lane, row) => (
            <div key={lane} className="contents">
              <div
                className="flex items-center rounded-md bg-muted px-2 py-1.5 text-[0.7rem] font-semibold text-foreground"
                style={{ gridColumn: 1, gridRow: row + 2 }}
              >
                {lane}
              </div>
              {steps.map((step, column) => {
                const here = laneIndex(step.lane) === row;
                return (
                  <div
                    key={`${lane}-${step.label}`}
                    style={{ gridColumn: column + 2, gridRow: row + 2 }}
                    className={
                      here
                        ? "rounded-md border border-primary/60 bg-primary/10 px-2 py-1.5 text-[0.7rem] font-medium leading-tight text-foreground"
                        : "rounded-md border border-dashed border-border/60 px-2 py-1.5 text-[0.7rem] text-transparent"
                    }
                  >
                    {here ? `${column + 1}. ${step.label}` : "·"}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <ol className="mt-3 space-y-1">
        {steps.map((step, index) => (
          <li key={`detail-${step.label}`} className="text-[0.75rem] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">
              {index + 1}. {step.label}
            </span>
            {" — "}
            {step.lane}
            {step.detail ? `. ${step.detail}` : ""}
          </li>
        ))}
      </ol>
    </DiagramFrame>
  );
}