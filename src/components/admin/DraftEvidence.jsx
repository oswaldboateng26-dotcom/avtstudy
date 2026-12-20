import { coreCriteria, coverageMappings, SOURCE } from '@/lib/content/tlevel-management/criteria';

import CoreEvidenceMatrix from '@/components/admin/CoreEvidenceMatrix';

export default function DraftEvidence({ drafts }) {
  if (['8715_v15_evidence_r4', '8715_v15_evidence_r5', '8715_v15_evidence_r6', '8715_v15_evidence_r7', '8715_v15_evidence_r8', '8715_v15_evidence_r9', '8715_v15_evidence_r10', '8715_v15_evidence_r11', '8715_v15_evidence_r12', '8715_v15_evidence_r13', '8715_v15_evidence_r14', '8715_v15_evidence_r15', '8715_v15_evidence_r16', '8715_v15_evidence_r17'].includes(drafts[0]?.run_id)) return <CoreEvidenceMatrix drafts={drafts} />;
  return <details className="rounded-xl border bg-card p-4 text-sm">
    <summary className="cursor-pointer font-semibold">Core evidence review · {coreCriteria.length} criteria</summary>
    <p className="my-3">Compare the transcription with the <a className="underline" href={SOURCE.url} target="_blank" rel="noreferrer">official 8715 v1.5 PDF</a>. AVT mappings are leads, not proof of coverage. Check each named element against teaching, application and assessment. No automatic completion.</p>
    {coreCriteria.map(c => {
      const links = coverageMappings.filter(m=>m.criterion_ref===c.ref && m.qualification_scope==='core' && m.content_origin==='official');
      const matches = links.flatMap(m=>drafts.filter(d=>d.topic_ref===m.topic_ref).flatMap(d=>(d.topic_payload.lessons||[]).filter(l=>l.key===m.lesson_key).map(l=>({m,l}))));
      const evidence = drafts.flatMap(d=>Object.entries(d.topic_payload.evidence_review||{}).flatMap(([name,r])=>r.criterion_reviews.filter(row=>row.criterion_ref===c.ref).flatMap(row=>row.target_assessments.filter(a=>d.topic_payload.lessons.some(l=>l.key===a.lesson_key)).map(a=>({...a,name,topic:d.topic_ref})))));
      return <details key={c.ref} className="border-t py-3">
        <summary className="cursor-pointer">{c.ref} · {c.title} · {matches.length?'Requires review':'Missing mapping'}</summary>
        <p className="my-2 text-muted-foreground">Page {c.source_page} · {c.has_explicit_range?'Range and learning requirements':'No printed Range'}</p>
        {[...(c.range||[]),...c.learning_requirements].map((target,i)=><div className="my-2 border-l-2 pl-3" key={i}>
          <p>{target}</p>
          {!evidence.some(a=>a.target===target) && <p className="text-xs text-muted-foreground">Teaching, application and assessment not yet verified.</p>}
          {evidence.filter(a=>a.target===target).map((a,j)=><p className="mt-1 text-xs" key={j}>{a.name} · {a.topic} / {a.lesson_key} · {a.status==='taught'?'Requires review':a.status} · Teaching: {a.evidence} · Application: {a.application} · Assessment: {a.assessment} · {a.notes}</p>)}
        </div>)}
        {matches.map(({m,l})=><div key={m.topic_ref+l.key} className="my-2 rounded-lg bg-muted p-3">
          <strong>AVT candidate · {m.topic_ref} / {l.key}</strong>
          <p>{m.evidence}</p>
          <p>Activities: {l.practise.match(/^## .+$/gm)?.map(t=>t.slice(3)).join('; ')}</p>
          <ul className="list-disc pl-5">{l.check.map(q=><li key={q.prompt}>{q.prompt}</li>)}</ul>
        </div>)}
      </details>;
    })}
  </details>;
}