import { Link } from '@tanstack/react-router';
import ReadingBlock from '@/components/site/ReadingBlock';
import ThemeToggle from '@/components/site/ThemeToggle';

export default function InfoGuide({page,content}) {
  const {sections,eyebrow,title,intro,updated}=content;
  const legal=['terms','privacy'].includes(page);
  const mission=page==='mission';
  const help=page==='help';
  const safety=page==='safety';
  const concern=sections.findIndex(s=>s.heading==='Raising a safeguarding concern');
  return <>
    <header className={mission?'bg-ink text-center text-white':'border-b bg-card'}>
      <div className={`stage py-12 lg:py-16 ${legal||safety?'grid items-end gap-6 lg:grid-cols-2 lg:gap-16':''}`}>
        <div><p className={`text-xs font-semibold uppercase tracking-[.16em] ${mission?'text-sun':'text-muted-foreground'}`}>{eyebrow}{updated && ` · Updated ${updated}`}</p>
          <h1 className={`mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-5xl ${mission?'mx-auto lg:text-6xl':''}`}>{title}</h1></div>
        <div className={`mt-5 max-w-2xl text-lg ${mission?'mx-auto text-slate-300':'text-muted-foreground'}`}><p>{intro}</p>
          {safety && concern>=0 && <Link to="/info/$page" params={{page}} hash={`part-${concern}`} className="mt-5 inline-block rounded-lg bg-primary px-5 py-3 text-base font-semibold text-primary-foreground">How to report a concern</Link>}
          {page==='accessibility' && <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-semibold">Adjust appearance <ThemeToggle/></div>}
        </div>
      </div>
    </header>
    <div className="stage py-10 lg:py-16">
      {help ? <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]"><section className="rounded-xl border bg-card px-6 pb-4">{sections.map(s=><ReadingBlock key={s.heading} section={s} collapsible/>)}</section>
        <aside className="rounded-xl bg-ink p-7 text-white"><h2 className="text-2xl font-semibold">Still need help?</h2><Link className="mt-5 inline-block font-semibold text-sun hover:underline" to="/info/contact">Contact AVT Study →</Link></aside></div>
      : mission ? <div className="mx-auto max-w-4xl divide-y">{sections.map((s,i)=><div className="flex gap-5 py-8 sm:gap-12" key={s.heading}><span className="text-xl font-semibold text-goldbar sm:text-3xl">0{i+1}</span><ReadingBlock index={i} section={s}/></div>)}</div>
      : <div className="grid items-start gap-8 lg:grid-cols-[1fr_2.6fr] lg:gap-14">
        <nav aria-label="On this page" className="border-t-4 border-primary pt-5 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-9rem)] lg:overflow-auto lg:p-2"><p className="label-meta mb-3">On this page</p>
          {sections.map((s,i)=><Link className="block py-2 text-sm font-medium hover:underline" key={s.heading} to="/info/$page" params={{page}} hash={`part-${i}`}>{s.heading}</Link>)}
        </nav>
        <div className={legal?'min-w-0 divide-y rounded-xl border bg-card px-5 sm:px-10':'min-w-0 space-y-7'}>
          {sections.map((s,i)=><ReadingBlock key={s.heading} section={s} index={i} className={legal?'py-8':i===concern?'rounded-xl border-2 border-primary bg-card p-6':page==='parents'?'border-l-4 border-support pl-5':page==='accessibility'?'border-b pb-7':'rounded-xl border bg-card p-6'}/>)}
        </div>
      </div>}
    </div>
  </>;
}