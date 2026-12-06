export default function PageHero({ eyebrow, title, body, children }) {
  return (
    <section className="border-b border-slate-200/70 bg-white">
      <div className="stage py-12 lg:py-16">
        <div className="max-w-3xl">
          {eyebrow && <p className="label-meta">{eyebrow}</p>}
          <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.02em] text-slate-900">
            {title}
          </h1>
          {body && <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-slate-600">{body}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}