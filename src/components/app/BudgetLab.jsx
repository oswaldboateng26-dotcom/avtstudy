import { useState } from "react";
import { formatMoney } from "@/lib/diagramModel";

/**
 * Flexed budget practice: the same variance a student meets in the finance
 * lessons, driven by workload rather than by price alone.
 *
 * Figures go through `formatMoney` like every other visual in the library, so a
 * student never sees £1300 beside £1,500.00 in the same card.
 */
export default function BudgetLab() {
  const [units, setUnits] = useState(120);
  const [rate, setRate] = useState(9);
  const [choice, setChoice] = useState("");
  const actual = units * rate + 300;
  const flex = units * 10 + 300;
  const verdict = actual === flex ? "On budget" : actual < flex ? "Favourable" : "Adverse";
  const bars = [["Original", 1300], ["Flexed", flex], ["Actual", actual]];

  return (
    <section className="my-5 space-y-3 rounded-xl border bg-card p-4 text-sm">
      <h4>AVT practice · Did processing costs improve?</h4>
      <p>
        Plan: 100 files at £10 each plus £300 fixed rent. Adjust actual workload and cost per file. Judge spending
        against a budget adjusted to the actual number of files, not the original total.
      </p>
      {[
        [units, setUnits, 60, 160, "Files processed", String(units)],
        [rate, setRate, 6, 14, "Actual cost per file", formatMoney(rate)],
      ].map(([value, set, min, max, label, display]) => (
        <label className="block" key={label}>
          {label}: {display}
          <input
            type="range"
            className="mt-1 block min-h-9 w-full accent-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            min={min}
            max={max}
            value={value}
            aria-valuetext={display}
            onChange={(e) => {
              set(Number(e.target.value));
              setChoice("");
            }}
          />
        </label>
      ))}
      {bars.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[5rem_1fr_5rem] items-center gap-2">
          {label}
          <svg aria-hidden="true" viewBox="0 0 2600 100" preserveAspectRatio="none" className="h-4 w-full rounded bg-muted">
            <rect width={value} height="100" fill="currentColor" className={label === "Actual" ? "text-goldbar" : "text-mastery"} />
          </svg>
          <span className="text-right tabular-nums">{formatMoney(value)}</span>
        </div>
      ))}
      <fieldset>
        <legend>What is the flexed cost variance?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {["Favourable", "On budget", "Adverse"].map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={choice === v}
              className="rounded-lg border p-3 aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setChoice(v)}
            >
              {v}
            </button>
          ))}
        </div>
      </fieldset>
      <div role="status">
        {choice && (
          <p>
            {choice === verdict ? "Correct." : "Compare the second and third bars."} {verdict}:{" "}
            {formatMoney(Math.abs(actual - flex))}. For {units} files the allowance is {units} × £10 + £300 ={" "}
            {formatMoney(flex)}. Actual spending is {formatMoney(actual)}. The original budget differs from the flexed
            one by {formatMoney(Math.abs(flex - 1300))} because of workload alone. Check quality before attributing
            savings to efficiency.
          </p>
        )}
      </div>
    </section>
  );
}