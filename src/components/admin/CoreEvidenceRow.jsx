import Notes from '@/components/app/Notes';

export default function CoreEvidenceRow({ row, draft }) {
  const lesson = draft?.topic_payload?.lessons?.find(l => l.key === row.key);
  const teaching = lesson?.understand.split(/^## /m)[row.section];
  const activity = row.activity ? lesson?.practise.split(/^## /m)[row.activity] : '';
  const [task, answer] = activity?.split(/^\*\*Model answers?\*\*\s*$/im) || [];
  const intact = draft?.topic_ref === row.topic && teaching && `## ${teaching.split('\n')[0]}` === row.heading && (!row.activity || (answer && `## ${task.split('\n')[0]}` === row.task));
  const same = intact && draft.updated_date === row.version && row.anchor && JSON.stringify(row.anchor) === JSON.stringify([teaching, ...(row.activity ? [activity] : [])].map(s => [s.length, s.slice(0,100), s.slice(-80)]));
  return <details className="my-2 border-l-2 pl-3">
    <summary className="cursor-pointer break-words"><strong>{row.id} · {same ? row.status : 'Requires recheck'}</strong> · {row.item}</summary>
    <div className="space-y-2 py-3">
      <p><strong>Specification transcription:</strong> {row.exact}</p>
      <p><strong>AVT learning focus:</strong> {row.goal}</p>
      {row.previous_gap && <p><strong>Prior gap:</strong> {row.previous_gap}</p>}
      {row.before && <p><strong>{row.revision_batch} · {row.before.run_id?.split('_').at(-1)?.toUpperCase() || 'Previous'} reference:</strong> {row.before.topic} / {row.before.key} · Understand §{row.before.section} {row.before.heading} · {row.before.activity ? `Practise ${row.before.activity} ${row.before.task}` : 'No matching assessment'} · {row.before.status}</p>}
      {row.r6_next_check && row.status === 'partial' && !row.r7_review && <p><strong>Remaining review:</strong> {row.r6_next_check}</p>}
      {row.r7_queue && <p><strong>R7 review queue {row.r7_queue.id}:</strong> {row.r7_queue.name} (not re-verified)</p>}
      <p>{row.reason}</p>
      {!same && <p role="alert">This draft differs from the evidence snapshot. Do not rely on its earlier rating.</p>}
      <p><strong>{row.topic} / {row.key}</strong> · {lesson?.title} · Understand §{row.section}</p>
      <Notes>{teaching}</Notes>
      {row.activity ? <><p><strong>Business application and assessment · Practise {row.activity}</strong></p><Notes>{task}</Notes>
        <p><strong>Model answer</strong></p><Notes>{answer}</Notes></> : <p>No matching assessed application and model answer established.</p>}
    </div>
  </details>;
}