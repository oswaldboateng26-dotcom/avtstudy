import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { ACTIVITY_HREF } from '@/lib/plan';

export default function StudyBrief({ name, date, starters, lastStudied }) {
  return <section className="grid items-start gap-6 border-y border-border bg-card px-5 py-6 sm:px-8 xl:grid-cols-[.85fr_1.15fr] xl:gap-12 xl:py-9">
    <div><p className="label-meta border-l-4 border-primary pl-3">Study workspace · {date}</p><h1 className="mb-4 mt-4 break-words text-4xl font-semibold leading-tight tracking-[-.045em]">Your study brief, {name}</h1>
      <p className="max-w-md text-muted-foreground">Pick up where you left off, or choose a task based on your courses and progress.</p>
      {lastStudied && <Link className="mt-5 inline-flex items-center gap-2 border-b-2 border-primary py-2 text-sm font-semibold hover:underline" to="/topics/$topicId" params={{topicId:lastStudied.topic.id}}>Resume last topic <ArrowRight size={16} aria-hidden="true" /></Link>}
    </div>
    {starters.length > 0 && <div className="min-w-0"><h2 className="label-meta">Suggested next steps</h2><ol className="mt-2 divide-y border-y">{starters.map((item,i)=><li key={item.topic_id+item.activity}>
      <Link {...ACTIVITY_HREF[item.activity](item.enrolment_id,item.topic_id)} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3 text-sm hover:bg-secondary sm:gap-4"><span aria-hidden="true" className="font-mono text-goldbar">0{i+1}</span><span className="min-w-0 break-words"><strong className="block font-semibold">{item.topic_title}</strong><span className="text-muted-foreground">{item.subject_name} · {item.reason} · {item.minutes} min suggested</span></span><ArrowRight size={17} aria-hidden="true" /></Link>
    </li>)}</ol></div>}
  </section>;
}