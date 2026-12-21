import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const paths = [
  ['T Levels','/qualifications/t-level','Management and Administration','Open in beta'],
  ['A Levels','/qualifications/a-level','Browse subjects and exam boards','Coming soon'],
  ['V Levels','/qualifications/v-level','Explore routes and register interest','Coming soon'],
];
export default function QualificationPaths(){
  return <section id="qualifications" className="stage grid gap-6 py-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:py-20">
    <div><p className="label-meta">Course index</p><h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.045em]">Find your qualification</h2><Link to="/qualifications" className="mt-4 inline-flex items-center gap-2 py-2 text-sm font-semibold underline decoration-primary decoration-2 underline-offset-4">View the catalogue <ArrowRight size={16} aria-hidden="true"/></Link></div>
    <ol className="divide-y border-y">{paths.map(([name,to,detail,status],i)=><li key={to}><Link to={to} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-2 py-4 hover:bg-secondary sm:gap-5 sm:px-4"><span className="font-mono text-sm text-goldbar" aria-hidden="true">0{i+1}</span><span><strong className="block text-xl font-semibold">{name}</strong><span className="text-sm text-muted-foreground">{detail} · {status}</span></span><ArrowUpRight size={20} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5"/></Link></li>)}</ol>
  </section>;
}