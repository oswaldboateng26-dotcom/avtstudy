import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import CoreEvidenceRow from '@/components/admin/CoreEvidenceRow';

export default function CoreEvidenceMatrix({ drafts }) {
  const [filter, setFilter] = useState('all');
  const first = drafts[0];
  const query = useQuery({queryKey:['private-core-audit',first.specification_id,first.run_id],queryFn:async()=>{
    const page=await base44.entities.CoreEvidenceAudit.filter({specification_id:first.specification_id,run_id:first.run_id},{limit:50});
    return page.items.sort((a,b)=>a.criterion_ref.localeCompare(b.criterion_ref,'en',{numeric:true}));
  }});
  if(query.isPending) return <p>Loading private audit…</p>;
  if(query.isError) return <p role="alert">Evidence unavailable. <button onClick={()=>query.refetch()}>Retry</button></p>;
  const groups=query.data;
  const parts=new Map(drafts.map(d=>[d.id,d]));
  const rows=groups.flatMap(g=>g.rows);
  const queue = new Map();
  for (const group of groups) for (const row of group.rows) {
    if (!row.r7_queue) continue;
    const { id, name } = row.r7_queue;
    const entry = queue.get(id) || { name, count: 0, refs: new Set() };
    entry.count += 1;
    entry.refs.add(group.criterion_ref);
    queue.set(id, entry);
  }
  const solNotes=[...new Map(drafts.flatMap(d=>d.topic_payload?.r6_sol || []).map(note=>[note.batch,note.disposition]))];
  const stale=groups.length!==38 || new Set(groups.map(g=>g.criterion_ref)).size!==38 || rows.some(r=>!r.version || parts.get(r.part)?.updated_date!==r.version);
  return <section className="space-y-3 rounded-xl border bg-card p-4 text-sm">
    <h3 className="font-semibold">Private core evidence matrix · 8715 v1.5</h3>
    <p>AVT review of draft evidence only. Verified means an explanation, applied task and model answer were checked together. Partial links are candidates, not proof. Missing means no matching assessment and marking evidence was established. Project rehearsals do not certify core competence.</p>
    {stale ? <p role="alert">Incomplete or changed batch. Recheck the evidence before using totals.</p> : <div className="flex flex-wrap gap-2">{['all','missing','partial','verified'].map(s=><button type="button" key={s} aria-pressed={filter===s} onClick={()=>setFilter(s)} className="rounded-md border px-3 py-2 capitalize aria-pressed:bg-primary aria-pressed:text-primary-foreground">{s} · {s==='all'?rows.length:rows.filter(r=>r.status===s).length}</button>)}</div>}
    <p className="text-xs">R = AVT subdivision of a printed Range line. L = learning statement in printed order. These are not additional City &amp; Guilds references. Totals count both, not unique skills.</p>
    {solNotes.length > 0 && <details className="rounded-lg border p-3">
      <summary className="cursor-pointer font-medium">Inherited Sol findings · R6 editorial follow-up</summary>
      <p className="my-2">These notes record what R6 addressed, not an independent re-review. Original findings are unchanged in each draft.</p>
      <ul className="space-y-2 pl-4">{solNotes.map(([batch, note]) => <li key={batch}><strong>{batch}:</strong> {note}</li>)}</ul>
    </details>}
    {queue.size > 0 && <details className="rounded-lg border p-3">
      <summary className="cursor-pointer font-medium">R7 follow-up batches</summary>
      <p className="my-2">The original R7 criterion groups, showing entries still partial in this revision. A place in the queue is not verification.</p>
      <ul className="space-y-2 pl-4">{[...queue].sort(([a], [b]) => a.localeCompare(b)).map(([id, entry]) => <li key={id}><strong>{id} · {entry.name}</strong> · {[...entry.refs].join(', ')} · {entry.count} partial</li>)}</ul>
    </details>}
    {groups.map(g=>{
      const subset=g.rows.filter(r=>stale || filter==='all'||filter===r.status);
      if(!subset.length) return null;
      return <details className="border-t pt-2" key={g.id}>
        <summary className="cursor-pointer font-medium">{g.criterion_ref} · {subset.length} entries · Priority {g.priority}</summary>
        <p className="my-2"><a className="underline" href={`${g.source_url}#page=${g.source_page.split('-')[0]}`} target="_blank" rel="noreferrer">City &amp; Guilds 8715 {g.spec_version} · p. {g.source_page}</a> · {g.review_note}</p>
        {subset.map(row=><CoreEvidenceRow key={row.id} row={row} draft={parts.get(row.part)} />)}
      </details>;
    })}
  </section>;
}