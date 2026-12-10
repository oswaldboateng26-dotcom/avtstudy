export default function PageHero({ eyebrow, title, body, children }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="stage py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            {eyebrow && (
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                <span className="h-[3px] w-6 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="mt-4 max-w-3xl font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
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