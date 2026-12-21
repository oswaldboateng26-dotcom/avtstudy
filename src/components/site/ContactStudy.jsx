import { Link } from '@tanstack/react-router';
import { Mail, ArrowRight } from 'lucide-react';
import EnquiryForm from '@/components/site/EnquiryForm';
import ReadingBlock from '@/components/site/ReadingBlock';

export default function ContactStudy({content}) {
  return <div className="stage py-12 lg:py-20">
    <div className="grid items-start gap-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
      <div className="min-w-0"><p className="label-meta">Contact AVT Study</p>
        <h1 className="my-5 text-5xl font-semibold tracking-[-.05em] sm:text-6xl">{content.title}</h1>
        <p className="max-w-lg text-lg text-muted-foreground">{content.intro}</p>
        <a href="mailto:hello@avtstudy.co.uk" className="my-7 inline-flex items-center gap-3 font-semibold underline decoration-primary decoration-2 underline-offset-4"><Mail size={20}/>hello@avtstudy.co.uk</a>
        <ReadingBlock section={content.sections[0]} index={0} className="border-t pt-6"/>
        <Link to="/info/safety" className="mt-6 inline-flex items-center gap-2 font-semibold hover:underline">Raise a safeguarding concern <ArrowRight size={16}/></Link>
      </div>
      <div className="min-w-0"><EnquiryForm {...content.form}/></div>
    </div>
    <div className="mt-14 grid gap-10 border-t pt-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
      {content.sections.slice(1).map((section,i)=><ReadingBlock key={section.heading} section={section} index={i+1}/>)}
      <section><h2 className="text-2xl font-semibold">Common questions</h2>
        {content.faq.map(({q,a})=><ReadingBlock key={q} collapsible section={{heading:q,paragraphs:[a]}}/>)}
      </section>
    </div>
  </div>;
}