import { useState } from "react";
import Calculator, { CalcSlider } from "@/components/diagrams/interactive/Calculator";
import { formatMoney, formatPercent, roi } from "@/lib/diagramModel";

/**
 * Return on investment, for a decision about whether a project was worth doing.
 *
 * The student changes the cost and the benefit and sees the return move from
 * negative to positive — and, more importantly, sees the working, because ROI is
 * examined as a calculation with a stated formula, not as a feeling.
 */
export default function RoiLab({
  title = "Return on investment",
  instructions = "Change the cost of the change and the benefit it delivers. Read the percentage, then check the working underneath.",
}) {
  const [cost, setCost] = useState(40000);
  const [benefit, setBenefit] = useState(58000);

  const result = roi({ benefit, cost });

  return (
    <Calculator
      title={title}
      instructions={instructions}
      resultLabel="Return on investment"
      resultValue={result.percent === null ? "—" : formatPercent(result.percent)}
      resultNote={`Net benefit ${formatMoney(result.net ?? 0)} from a cost of ${formatMoney(cost)}`}
      working={`${result.working}. A positive percentage means the benefit exceeded the cost; a negative one means it did not.`}
      footnote="Benefit is measured over the same period as the cost. Non-financial benefits such as compliance or customer satisfaction are stated separately, never converted into money without a stated basis."
      onReset={() => {
        setCost(40000);
        setBenefit(58000);
      }}
    >
      <CalcSlider label="Cost of the change" value={cost} onChange={setCost} min={5000} max={150000} step={1000} display={formatMoney(cost)} />
      <CalcSlider label="Benefit delivered" value={benefit} onChange={setBenefit} min={0} max={200000} step={1000} display={formatMoney(benefit)} />
    </Calculator>
  );
}