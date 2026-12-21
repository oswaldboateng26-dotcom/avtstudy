import { useId, useState } from 'react';
import CashFlowPlot from '@/components/site/CashFlowPlot';
const pounds = (n) => `${n < 0 ? '−' : ''}£${Math.abs(n)}`;
const choices = ['Week 1', 'Week 2', 'No week'];

export default function CashFlowLab() {
  const id = useId();
  const [late, setLate] = useState(false);
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const receipts = [0, late ? 0 : 600, late ? 600 : 0];
  const payments = [200, 400, 100];
  let running = 350;
  const balances = receipts.map((receipt, i) => (running += receipt - payments[i]));
  const correct = late ? choices[1] : choices[2];
  return <section aria-labelledby={`${id}-title`} className="overflow-hidden border border-border bg-card">
    <div className="flex items-center justify-between gap-4 border-b px-4 py-3 text-xs font-semibold uppercase tracking-[.12em] sm:px-6"><span>Case file / 01</span><span className="text-muted-foreground">Practice scenario</span></div>
    <div className="px-4 py-5 sm:px-6"><h2 id={`${id}-title`} className="text-2xl font-semibold">A late customer payment</h2><p className="mt-2 text-sm text-muted-foreground">The team starts with £350. Move a £600 receipt to see what changes when bills are still due on time.</p>
      <fieldset className="mt-4"><legend className="text-sm font-semibold">When does the customer pay?</legend><div className="mt-2 flex flex-wrap gap-2">
        {[false, true].map((value) => <label key={String(value)} className="flex min-h-11 cursor-pointer items-center gap-2 border px-3 text-sm has-[:checked]:border-foreground has-[:checked]:bg-secondary"><input type="radio" name={`${id}-receipt`} className="accent-current" checked={late === value} onChange={() => {setLate(value); setAnswer(''); setChecked(false);}} />{value ? 'Week 3 · late' : 'Week 2 · on time'}</label>)}
      </div></fieldset>
    </div>
    <figure className="bg-ink px-4 pb-3 pt-4 text-white sm:px-6"><figcaption className="text-xs font-semibold uppercase tracking-widest text-sun">Closing cash balance / GBP</figcaption><CashFlowPlot balances={balances} />
      <dl className="grid grid-cols-3 gap-2 border-t border-support/50 pt-2 text-sm" aria-live="polite">
        {balances.map((balance, i) => <div key={i}><dt className="text-xs text-slate-300">Week {i+1}</dt><dd className="font-semibold tabular-nums">{pounds(balance)}</dd></div>)}
      </dl>
    </figure>
    <form className="px-4 py-5 sm:px-6" onSubmit={(e) => {e.preventDefault(); if(answer) setChecked(true);}}>
      <label htmlFor={`${id}-answer`} className="block text-sm font-semibold">When does cash first fall below £0?</label>
      <div className="mt-2 flex flex-wrap gap-2"><select id={`${id}-answer`} value={answer} onChange={(e) => {setAnswer(e.target.value); setChecked(false);}} required className="min-h-11 flex-1 border border-input bg-background px-3 text-sm"><option value="">Choose an answer</option>{choices.map((choice) => <option key={choice}>{choice}</option>)}</select><button className="min-h-11 rounded-sm bg-primary px-4 text-sm font-semibold text-primary-foreground">Check answer</button></div>
      {checked && <p role="status" className="mt-3 border-l-2 border-primary pl-3 text-sm"><strong>{answer === correct ? 'Correct.' : `Not quite. ${correct === choices[2] ? 'There is no shortfall.' : 'The first shortfall is in Week 2.'}`}</strong> Week 2 closes at £150 + {pounds(receipts[1])} − £400 = {pounds(balances[1])}. Both scenarios end at £250, but a delay leaves the team £250 short in Week 2.</p>}
      <details className="mt-4 text-sm"><summary className="cursor-pointer font-medium underline underline-offset-4">Show cash ledger</summary><table className="mt-2 w-full text-left tabular-nums"><thead><tr className="border-b"><th scope="col">Week</th><th scope="col">Cash in</th><th scope="col">Cash out</th><th scope="col">Closing</th></tr></thead><tbody>{balances.map((balance,i) => <tr key={i} className="border-b"><th scope="row" className="py-2">{i+1}</th><td>{pounds(receipts[i])}</td><td>{pounds(payments[i])}</td><td>{pounds(balance)}</td></tr>)}</tbody></table><p className="mt-2 text-muted-foreground">Closing cash = opening cash + receipts − payments. Figures use whole pounds; no other cash movements are assumed.</p></details>
    </form>
  </section>;
}