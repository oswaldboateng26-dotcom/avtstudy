import { useMemo } from 'react';

function changes(before, after, path = '') {
  if (before === after) return [];
  if (before && after && typeof before === 'object' && typeof after === 'object') {
    return [...new Set([...Object.keys(before), ...Object.keys(after)])].flatMap(key => changes(before[key], after[key], path ? `${path} · ${key}` : key));
  }
  return [{path, before: String(before ?? ''), after: String(after ?? '')}];
}

export default function RevisionChanges({ lesson, original }) {
  const rows = useMemo(() => original ? changes(original, lesson) : [], [original, lesson]);
  if (!original) return <p className="text-xs">Earlier lesson unavailable for comparison.</p>;
  return <details className="my-2 text-sm">
    <summary className="cursor-pointer font-semibold">{rows.length ? `Compare ${rows.length} changed fields` : 'Unchanged from previous draft'}</summary>
    {rows.map(row => <details key={row.path} className="my-2 border-l-2 pl-3">
      <summary className="cursor-pointer">{row.path}</summary>
      <div className="grid gap-3 md:grid-cols-2">
        {[['Previous draft',row.before],['Proposed revision',row.after]].map(([label,text]) => <div key={label} className="min-w-0">
          <strong>{label}</strong><p className="whitespace-pre-wrap break-words text-xs leading-5">{text || '—'}</p>
        </div>)}
      </div>
    </details>)}
  </details>;
}