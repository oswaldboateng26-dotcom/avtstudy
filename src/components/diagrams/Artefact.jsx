import DiagramFrame from "@/components/diagrams/DiagramFrame";

/**
 * A workplace document with numbered callouts — a policy, a risk register, a set
 * of minutes, a budget report, a contract.
 *
 * The callouts are the teaching: each number marks a part of the document a
 * learner must be able to recognise and explain, and the list underneath says
 * what it is for. The document itself is illustrative and says so.
 */
export default function Artefact({ title, caption, howToRead, documentTitle, documentMeta, fields = [], callouts = [], footnote }) {
  if (!fields.length) return null;

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <div className="rounded-xl border border-border bg-background p-3 sm:p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2">
          <p className="text-[0.8125rem] font-semibold text-foreground">{documentTitle}</p>
          {documentMeta && (
            <p className="text-[0.7rem] font-medium uppercase tracking-wide text-muted-foreground">{documentMeta}</p>
          )}
        </div>
        <dl className="mt-2 space-y-1.5">
          {fields.map((field) => (
            <div key={field.label} className="flex flex-wrap items-baseline gap-1.5 text-[0.75rem] leading-relaxed">
              <dt className="w-full shrink-0 font-semibold text-muted-foreground sm:w-40">{field.label}</dt>
              <dd className="flex-1 text-foreground">
                {field.value}
                {typeof field.callout === "number" && (
                  <span
                    aria-label={`Callout ${field.callout}`}
                    className="ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary align-middle text-[0.6rem] font-bold text-primary-foreground"
                  >
                    {field.callout}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {callouts.length > 0 && (
        <ol className="mt-3 space-y-1.5">
          {callouts.map((callout) => (
            <li key={callout.number} className="flex gap-2 text-[0.75rem] leading-relaxed text-foreground">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-[0.6rem] font-bold text-primary-foreground"
              >
                {callout.number}
              </span>
              <span>
                <span className="font-semibold">{callout.label}</span>
                {callout.detail ? ` — ${callout.detail}` : ""}
              </span>
            </li>
          ))}
        </ol>
      )}
      <p className="mt-2 text-[0.7rem] text-muted-foreground">
        Illustrative document, written for teaching. It is not a real organisation's record.
      </p>
    </DiagramFrame>
  );
}