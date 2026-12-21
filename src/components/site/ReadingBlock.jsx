export default function ReadingBlock({section, index, collapsible=false, className=''}) {
  const body = <div className="max-w-[70ch] space-y-4 pt-4 text-base leading-7 text-muted-foreground [overflow-wrap:anywhere]">
    {section.paragraphs?.map(p=><p key={p}>{p}</p>)}
    {section.bullets && <ul className="list-disc space-y-3 pl-5 marker:text-goldbar">{section.bullets.map(b=><li key={b}>{b}</li>)}</ul>}
  </div>;
  if(collapsible) return <details className="group border-b py-4">
    <summary className="cursor-pointer py-2 text-lg font-semibold marker:text-goldbar">{section.heading}</summary>{body}
  </details>;
  return <section id={`part-${index}`} className={className}>
    <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>{body}
  </section>;
}