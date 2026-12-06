export default function SectionHead({ label, title, lede, children }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
      <div>
        {label && <p className="label-meta">{label}</p>}
        <h2 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
          {title}
        </h2>
      </div>
      <div>
        {lede && <p className="max-w-xl text-[0.875rem] leading-relaxed text-slate-600">{lede}</p>}
        {children}
      </div>
    </div>
  );
}