import { Clock, ExternalLink, FileText } from "lucide-react";
import { Pill } from "@/components/app/Badges";

export default function PastPaperList({ papers, onSit }) {
  if (!papers.length) {
    return (
      <p className="rounded-lg border border-dashed border-border bg-surface p-4 text-[0.8125rem] leading-relaxed text-slate-600">
        No official paper is recorded for this specification yet. When one is published we link to it here.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {papers.map((paper) => (
        <li key={paper.url} className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-[0.875rem] font-semibold text-ink">
                <FileText className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                {paper.title}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                {paper.code && <Pill className="bg-secondary text-slate-600 ring-border">{paper.code}</Pill>}
                <Pill className="bg-secondary text-slate-600 ring-border">{paper.series}</Pill>
                {paper.minutes && (
                  <span className="flex items-center gap-1 text-[11px] text-slate-500">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {Math.floor(paper.minutes / 60)}h {paper.minutes % 60 ? `${paper.minutes % 60}m` : ""}
                  </span>
                )}
              </div>
              {paper.note && <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-600">{paper.note}</p>}
            </div>
            <a
              href={paper.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-[11.5px] font-semibold text-ink underline underline-offset-2"
            >
              Open
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          {onSit && paper.minutes && (
            <button
              type="button"
              onClick={() => onSit(paper)}
              className="mt-3 inline-flex h-9 items-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Sit a marked mock on this paper
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}