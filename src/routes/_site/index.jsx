import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import CashFlowLab from '@/components/site/CashFlowLab';
import QualificationPaths from '@/components/site/QualificationPaths';
import StudyLab from '@/components/site/StudyLab';
import ScrollStory from '@/components/site/ScrollStory';
import QuickAnswers from '@/components/site/QuickAnswers';

export const Route = createFileRoute('/_site/')({
  head: () => ({meta:[{title:'AVT Study — T Level Management and Administration revision'}, {name:'description',content:'Explore specification-led revision for T Level Management and Administration. Try a free interactive lesson, practise questions and plan your next review.'}]}),
  component: HomePage,
});

function HomePage() {
  const {isAuthenticated} = useAuth();
  return <>
    <section className="border-b bg-card"><div className="stage py-8 sm:py-12 xl:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-b border-border pb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground"><span>Post-16 revision</span><span>Built around your specification</span></div>
      <div className="grid items-start gap-9 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] xl:gap-16">
        <div className="min-w-0 md:pt-9">
          <h1 className="max-w-[12ch] text-[clamp(2.65rem,6vw,5.4rem)] font-semibold leading-[.99] tracking-[-.067em]">Learn the theory. <span className="block">Make the call.</span></h1>
          <p className="mt-6 max-w-[37ch] text-lg leading-relaxed text-muted-foreground">Study your exact qualification with guided lessons, workplace problems and exam-style practice.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            <Link to={isAuthenticated?'/dashboard':'/qualifications/t-level'} className="inline-flex min-h-12 items-center gap-3 rounded-sm bg-ink px-4 text-white hover:brightness-125">{isAuthenticated?'Open study workspace':'Explore the T Level beta'} <ArrowRight size={18} aria-hidden="true"/></Link>
            <Link to="/" hash="try" className="inline-flex min-h-12 items-center gap-2 underline decoration-primary decoration-2 underline-offset-4">Try more practice <ArrowUpRight size={15} aria-hidden="true"/></Link>
          </div>
          <div className="mt-7 max-w-md border-l-4 border-primary pl-4 sm:mt-10"><p className="label-meta">Open for enrolment · Beta</p><Link to="/qualifications/t-level" className="mt-1 inline-block text-base font-semibold underline decoration-primary decoration-2 underline-offset-4">T Level Management and Administration</Link><p className="text-sm text-muted-foreground">City &amp; Guilds 8715 · Independent revision support</p></div>
        </div>
        <CashFlowLab/>
      </div>
    </div></section>
    <QualificationPaths/>
    <StudyLab/>
    <ScrollStory/>
    <section className="stage py-12"><div className="grid gap-5 border-y py-7 md:grid-cols-[.9fr_1.1fr] md:gap-10"><h2 className="text-2xl font-semibold">Know what you’re working towards</h2><p className="max-w-prose text-muted-foreground">Topic references let you check your course against the specification. Your practice accuracy shows how you answered; topic coverage shows what you studied. Neither predicts a grade.</p></div></section>
    <QuickAnswers/>
    <section className="bg-ink text-white"><div className="stage flex flex-wrap items-center justify-between gap-7 py-16"><div><h2 className="text-4xl font-semibold">Ready for your next topic?</h2><p className="mt-3 text-slate-300">T Level Management and Administration · City &amp; Guilds 8715</p></div><Link to={isAuthenticated?'/dashboard':'/register'} className="inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground hover:brightness-105">{isAuthenticated?'Continue studying':'Create a free account'} <ArrowRight size={18}/></Link></div></section>
  </>;
}