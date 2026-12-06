export default function PageHero({ eyebrow, title, body, children }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="stage py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            {eyebrow && (
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span className="h-2 w-2 shrink-0 bg-primary" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,3.9vw,3.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink">
              {title}
            </h1>
          </div>
          <div>
            {body && <p className="max-w-xl text-[0.9375rem] leading-relaxed text-slate-600">{body}</p>}
            {children && <div className="mt-6">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}