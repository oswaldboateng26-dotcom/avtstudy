import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import BudgetLab from '@/components/app/BudgetLab';
import QuickQuiz from '@/components/site/QuickQuiz';

export default function StudyLab() {
  return <section id="try" className="border-y bg-card">
    <div className="stage grid items-center gap-9 py-16 lg:grid-cols-2 lg:gap-x-20 lg:py-24">
      <div>
        <p className="label-meta">Interactive lesson · Finance</p>
        <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-.045em]">Did the team overspend?</h2>
        <p className="mt-5 max-w-lg text-base text-muted-foreground">A team processed more files than planned. Total costs went up, but each file cost less. Which figure should the manager use to judge performance?</p>
        <ol className="my-7 space-y-4">{['Change the workload and cost per file.','Compare actual spending with the flexed budget.','Choose a verdict and check the calculation.'].map((text,i)=><li key={text} className="flex gap-4"><span className="font-semibold text-goldbar">0{i+1}</span>{text}</li>)}</ol>
        <Link to="/topics" className="inline-flex items-center gap-2 font-semibold hover:underline">Explore free topic previews <ArrowRight size={18}/></Link>
      </div>
      <div className="min-w-0 rounded-2xl bg-background px-3 sm:px-6"><BudgetLab/></div>
      <div className="border-t pt-10 lg:col-span-2 lg:mt-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-20 lg:pt-16">
        <div className="mb-6"><p className="label-meta">Practice · Three questions</p><h2 className="mt-4 text-4xl font-semibold">What do you remember?</h2><p className="mt-4 max-w-md text-base text-muted-foreground">Choose an answer to see the reasoning. The progress bar counts questions attempted in this demo, not a predicted grade.</p></div>
        <QuickQuiz/>
      </div>
    </div>
  </section>;
}