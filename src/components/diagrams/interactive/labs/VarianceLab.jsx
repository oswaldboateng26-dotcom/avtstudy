import { useState } from "react";
import Calculator, { CalcSlider } from "@/components/diagrams/interactive/Calculator";
import { flexedBudget, formatMoney, formatNumber, round2, variance } from "@/lib/diagramModel";

/**
 * A budget flexed to actual workload, then the variance judged.
 *
 * The point of the exercise is the trap: comparing actual spending with the
 * original budget blames the wrong thing when volume has changed. The calculator
 * shows the flexed allowance beside the actual, and states the verdict in words,
 * because "favourable" is a judgement about the cause, not just a sign.
 */
export default function VarianceLab({
  title = "Variance explorer",
  instructions = "Plan: 100 files at £10 each plus £300 of fixed cost. Change how many files were actually processed and what each cost, then judge the spending.",
}) {
  const budgetUnits = 100;
  const standardRate = 10;
  const fixed = 300;

  const [actualUnits, setActualUnits] = useState(120);
  const [actualRate, setActualRate] = useState(9);

  const original = flexedBudget({ units: budgetUnits, ratePerUnit: standardRate, fixed });
  const allowed = flexedBudget({ units: actualUnits, ratePerUnit: standardRate, fixed });
  const actual = round2(actualUnits * actualRate + fixed);
  const result = variance({ allowed: allowed.total, actual });

  return (
    <Calculator
      title={title}
      instructions={instructions}
      resultLabel="Flexed variance"
      resultValue={`${result.verdict === "favourable" ? "Favourable" : result.verdict === "adverse" ? "Adverse" : "On budget"} ${formatMoney(result.difference)}`}
      resultNote={`Allowed ${formatMoney(allowed.total)} · Actual ${formatMoney(actual)} · Original budget ${formatMoney(original.total)}`}
      working={`Flexed allowance: ${allowed.working}. Actual: ${formatNumber(actualUnits)} × ${formatMoney(actualRate)} + ${formatMoney(fixed)} = ${formatMoney(actual)}. ${result.working}. Workload alone moved the budget by ${formatMoney(Math.abs(allowed.total - original.total))}, so comparing with the original total would mislead.`}
      footnote="A favourable variance is only good news if quality and service held. Check the cause before crediting efficiency."
      onReset={() => {
        setActualUnits(120);
        setActualRate(9);
      }}
    >
      <CalcSlider label="Files actually processed" value={actualUnits} onChange={setActualUnits} min={60} max={180} step={5} display={`${formatNumber(actualUnits)} files`} />
      <CalcSlider label="Actual cost per file" value={actualRate} onChange={setActualRate} min={6} max={14} step={0.25} display={formatMoney(actualRate)} />
    </Calculator>
  );
}