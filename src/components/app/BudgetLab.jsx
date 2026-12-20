import { useState } from 'react';

export default function BudgetLab() {
  const [units, setUnits] = useState(120);
  const [rate, setRate] = useState(9);
  const [choice, setChoice] = useState('');
  const actual = units * rate + 300;
  const flex = units * 10 + 300;
  const verdict = actual === flex ? 'On budget' : actual < flex ? 'Favourable' : 'Adverse';
  const bars = [['Original', 1300], ['Flexed', flex], ['Actual', actual]];
  return <section className="my-5 space-y-3 rounded-xl border bg-card p-4 text-sm">
    <h4>AVT practice · Did processing costs improve?</h4>
    <p>Plan: 100 files at £10 each plus £300 fixed rent. Adjust actual workload and cost per file. Judge spending against a budget adjusted to the actual number of files, not the original total.</p>
    {[[units,setUnits,60,160,'Files processed'],[rate,setRate,6,14,'Actual cost per file (£)']].map(([value,set,min,max,label]) => <label className="block" key={label}>{label}: {value}
      <input type="range" className="block min-h-9 w-full accent-current" min={min} max={max} value={value} onChange={e=>{set(+e.target.value); setChoice('');}} />
    </label>)}
    {bars.map(([label,value])=><div key={label} className="grid grid-cols-[5rem_1fr_4rem] items-center gap-2">{label}
      <svg aria-hidden="true" viewBox="0 0 2600 100" preserveAspectRatio="none" className="h-4 w-full rounded bg-muted"><rect width={value} height="100" fill="currentColor" className={label==='Actual'?'text-goldbar':'text-mastery'} /></svg>£{value}</div>)}
    <fieldset><legend>What is the flexed cost variance?</legend>
      <div className="mt-2 flex flex-wrap gap-2">{['Favourable','On budget','Adverse'].map(v=><button key={v} type="button" aria-pressed={choice===v} className="rounded-lg border p-3 aria-pressed:bg-primary aria-pressed:text-primary-foreground" onClick={()=>setChoice(v)}>{v}</button>)}</div>
    </fieldset>
    <div role="status">{choice && <p>{choice===verdict?'Correct.':'Compare the second and third bars.'} {verdict}: £{Math.abs(actual-flex)}. For {units} files the allowance is {units} × £10 + £300 = £{flex}. Actual spending is £{actual}. The original budget differs from the flexed one by £{Math.abs(flex-1300)} because of workload alone. Check quality before attributing savings to efficiency.</p>}</div>
  </section>;
}