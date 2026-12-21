const weeks = ['Week 1', 'Week 2', 'Week 3'];
export default function CashFlowPlot({ balances }) {
  const y = (n) => 116 - n * .12;
  return <svg viewBox="0 0 360 188" className="w-full" aria-hidden="true">
    {[600, 300, 0, -300].map((n) => <g key={n}>
      <line x1="54" x2="347" y1={y(n)} y2={y(n)} stroke="currentColor" opacity={n === 0 ? .8 : .28} strokeDasharray={n === 0 ? undefined : '3 5'} />
      <text x="43" y={y(n) + 4} textAnchor="end" fill="currentColor" fontSize="12">{n < 0 ? '−' : ''}£{Math.abs(n)}</text>
    </g>)}
    <polyline points={balances.map((n, i) => `${76 + 123 * i},${y(n)}`).join(' ')} fill="none" stroke="currentColor" strokeWidth="2" className="text-sun" />
    {balances.map((n, i) => <g key={weeks[i]}>
      <circle cx={76 + 123 * i} cy={y(n)} r="5" fill="currentColor" className="text-sun" />
      <text x={76 + 123 * i} y="177" textAnchor="middle" fill="currentColor" fontSize="12">{weeks[i]}</text>
    </g>)}
  </svg>;
}