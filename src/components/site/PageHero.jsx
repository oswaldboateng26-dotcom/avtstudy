export default function PageHero({ eyebrow, title, body, meta, children }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="stage py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span className="h-2 w-2 shrink-0 bg-primary" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.2vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink">
              {title}
            </h1>
            {body && <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-slate-600">{body}</p>}
            {children && <div className="mt-7 flex flex-wrap items-center gap-2.5">{children}</div>}
          </div>
          {meta && <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 lg:text-right">{meta}</div>}
        </div>
      </div>
    </section>
  );
}