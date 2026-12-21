import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, CirclePlay, BookOpenCheck, Layers, ChartNoAxesColumnIncreasing } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import StudyAtlas from '@/components/site/StudyAtlas';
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
    <section className="overflow-hidden bg-ink text-white">
      <div className="stage grid items-center gap-7 py-12 sm:py-16 lg:grid-cols-[1.06fr_1fr] lg:gap-3 lg:py-10 xl:py-12">
        <div className="relative z-10">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.17em] text-sun"><span className="h-0.5 w-9 bg-primary"/>Post-16 revision</p>
          <h1 className="mt-6 text-[clamp(2.35rem,9.3vw,5.375rem)] font-semibold leading-[1.04] tracking-[-.058em] lg:text-[clamp(3.5rem,5.75vw,5.375rem)]">Study smarter.<br/><span className="relative inline-block text-sun">Step by step.<svg aria-hidden="true" className="absolute -bottom-[.17em] right-0 w-[60%]" viewBox="0 0 300 20"><path fill="currentColor" d="M1 16Q106 -10 298 10Q302 12 294 13Q150 6 5 20Z"/></svg></span></h1>
          <p className="mt-8 max-w-[31rem] text-lg leading-relaxed text-slate-300 sm:text-xl">Follow your course specification with guided lessons, smart flashcards and exam-style practice. See what you know and what to revise next.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-semibold">
            <Link to={isAuthenticated?'/dashboard':'/qualifications/t-level'} className="inline-flex min-h-[3.25rem] items-center justify-center gap-3 rounded-lg bg-primary px-6 text-primary-foreground transition hover:brightness-105">{isAuthenticated?'Go to dashboard':'Start revising'} <ArrowRight size={19}/></Link>
            <Link to="/" hash="try" className="inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-lg border border-white/50 px-6 transition-colors hover:bg-white/10"><CirclePlay size={20}/>Try a lesson</Link>
          </div>
          <p className="mt-6 flex items-baseline gap-2.5 text-sm text-slate-300"><span className="size-2 shrink-0 rounded-full bg-primary"/>T Level Management and Administration is open in beta.</p>
        </div>
        <div className="pointer-events-none mx-auto w-full max-w-sm lg:max-w-none"><StudyAtlas/></div>
      </div>
    </section>
    <QualificationPaths/>
    <StudyLab/>
    <ScrollStory/>
    <section className="stage grid gap-8 py-16 md:grid-cols-3">
      {[[BookOpenCheck,'Specification references','Check each topic against the course code and awarding organisation. AVT Study is independent of awarding organisations.'],[Layers,'Practice with feedback','Apply what you learn to a workplace example, then compare your reasoning with the points in a model answer.'],[ChartNoAxesColumnIncreasing,'Progress you can interpret','Use topic coverage, practice accuracy and flashcard reviews to choose your next session. These figures do not predict a grade.']].map(([Icon,title,text])=><div key={title}><Icon size={30} className="mb-4 text-goldbar"/><h2 className="text-xl font-semibold">{title}</h2><p className="mt-2 text-muted-foreground">{text}</p></div>)}
    </section>
    <QuickAnswers/>
    <section className="bg-ink text-white"><div className="stage flex flex-wrap items-center justify-between gap-7 py-16"><div><h2 className="text-4xl font-semibold">Ready for your next topic?</h2><p className="mt-3 text-slate-300">T Level Management and Administration · City &amp; Guilds 8715</p></div><Link to={isAuthenticated?'/dashboard':'/register'} className="inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground hover:brightness-105">{isAuthenticated?'Continue studying':'Create a free account'} <ArrowRight size={18}/></Link></div></section>
  </>;
}