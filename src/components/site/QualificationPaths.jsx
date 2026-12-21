import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Layers } from 'lucide-react';

const paths = [
  ['T Levels','t-level',BriefcaseBusiness,'Management and Administration','Open in beta'],
  ['A Levels','a-level',BookOpen,'Browse subjects and exam boards','Coming soon'],
  ['V Levels','v-level',Layers,'Explore routes and register interest','Coming soon'],
];
export default function QualificationPaths(){
  return <section id="qualifications" className="stage py-12 lg:py-16">
    <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Explore qualifications</h2>
      <Link to="/qualifications" className="inline-flex items-center gap-2 py-2 text-sm font-semibold hover:underline">View all qualifications <ArrowRight size={17}/></Link>
    </div>
    <div className="grid gap-5 md:grid-cols-3">
      {paths.map(([name,slug,Icon,detail,status],i)=><Link key={slug} to={`/qualifications/${slug}`} className="group rounded-2xl border bg-card p-6 transition-colors hover:border-support lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className={`grid size-12 place-items-center rounded-xl ${i===0?'bg-primary/25':i===1?'bg-support/20':'bg-secondary'}`}><Icon size={26} strokeWidth={1.7}/></span>
          <span className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${i===0?'bg-mastery/10 text-mastery':'bg-muted text-muted-foreground'}`}>{!i && <span aria-hidden="true" className="size-1.5 rounded-full bg-current"/>}{status}</span>
        </div>
        <h3 className="mt-6 flex items-center justify-between text-2xl font-semibold">{name}<ArrowUpRight size={22} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"/></h3>
        <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
      </Link>)}
    </div>
  </section>;
}