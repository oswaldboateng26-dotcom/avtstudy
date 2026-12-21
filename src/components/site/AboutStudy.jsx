import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import ReadingBlock from '@/components/site/ReadingBlock';

const stages = [['Understand','Read the explanation.'],['Example','Follow a worked example.'],['Practise','Apply it to a new situation.'],['Check','Use feedback to revisit gaps.']];
export default function AboutStudy({content}) {
  return <>
    <section className="border-b bg-card"><div className="stage grid items-center gap-10 py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:py-24">
      <div><p className="label-meta border-l-4 border-primary pl-3">About AVT Study</p>
        <h1 className="mt-6 text-4xl font-semibold leading-[1.07] tracking-[-.05em] sm:text-5xl xl:text-6xl">{content.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{content.intro}</p>
        <Link to="/info/mission" className="mt-7 inline-flex items-center gap-3 font-semibold underline decoration-primary decoration-2 underline-offset-8">Read our mission <ArrowRight size={18}/></Link>
      </div>
      <figure className="rounded-2xl bg-ink p-6 text-white sm:p-10">
        <figcaption className="mb-8 text-xs font-semibold uppercase tracking-[.16em] text-sun">Inside a guided lesson</figcaption>
        <ol>{stages.map(([name,detail],i)=><li key={name} className="flex items-start gap-4" style={{marginLeft:`${i*6}%`}}>
          <span aria-hidden="true" className="relative grid size-10 shrink-0 place-items-center rounded-md bg-primary font-semibold text-primary-foreground">0{i+1}{i<3 && <span className="absolute left-1/2 top-full h-7 w-3 border-b border-l border-support"/>}</span>
          <div className={i<3?'pb-8':''}><strong className="text-lg font-semibold">{name}</strong><p className="text-sm text-slate-300">{detail}</p></div>
        </li>)}</ol>
      </figure>
    </div></section>
    <div className="stage grid gap-10 py-14 lg:grid-cols-2 lg:gap-16">
      {content.sections.map((section,i)=><ReadingBlock key={section.heading} section={section} index={i} className={i===2?'rounded-xl border bg-card p-6 sm:p-9 lg:col-span-2 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-8':'border-t-2 border-primary pt-6'}/>)}
    </div>
  </>;
}