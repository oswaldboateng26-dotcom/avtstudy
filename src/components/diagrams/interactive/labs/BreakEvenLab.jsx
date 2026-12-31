import { useState } from "react";
import Calculator, { CalcSlider } from "@/components/diagrams/interactive/Calculator";
import { breakEven, formatMoney, formatNumber, marginOfSafety, round2 } from "@/lib/diagramModel";

/**
 * Break-even, with the contribution method shown.
 *
 * The student changes price, variable cost, fixed cost and volume, so the two
 * things that move break-even become visible: contribution per unit and the
 * fixed cost it has to cover. Break-even units round up, because a part unit
 * cannot be sold, and the working says so.
 */
export default function BreakEvenLab({
  title = "Break-even explorer",
  instructions = "Change the figures and watch the break-even point and the margin of safety move. Then read the working underneath.",
}) {
  const [price, setPrice] = useState(24);
  const [variableCost, setVariableCost] = useState(15);
  const [fixedCost, setFixedCost] = useState(4500);
  const [units, setUnits] = useState(600);

  const be = breakEven({ price, variableCost, fixedCost });
  const margin = marginOfSafety({ units, breakEvenUnits: be.units });
  const profit = be.units === null ? null : round2((units - be.units) * be.contribution);

  return (
    <Calculator
      title={title}
      instructions={instructions}
      resultLabel="Break-even point"
      resultValue={be.units === null ? "Never" : `${formatNumber(be.units)} units`}
      resultNote={
        be.units === null
          ? "Contribution per unit is zero or negative, so no volume breaks even."
          : `Revenue at break-even ${formatMoney(be.revenue)} · Margin of safety ${formatNumber(margin.units)} units · Profit at ${formatNumber(units)} units ${formatMoney(profit)}`
      }
      working={`${be.working}. ${margin.working}. Profit = ${formatNumber(units)} − ${formatNumber(be.units ?? 0)} units × ${formatMoney(be.contribution)} = ${formatMoney(profit ?? 0)}.`}
      footnote="Assumes one product at a single price, costs that behave as stated and no stock left over. Break-even units are rounded up to the next whole unit."
      onReset={() => {
        setPrice(24);
        setVariableCost(15);
        setFixedCost(4500);
        setUnits(600);
      }}
    >
      <CalcSlider label="Selling price per unit" value={price} onChange={setPrice} min={5} max={60} step={0.5} display={formatMoney(price)} />
      <CalcSlider label="Variable cost per unit" value={variableCost} onChange={setVariableCost} min={1} max={55} step={0.5} display={formatMoney(variableCost)} />
      <CalcSlider label="Fixed costs" value={fixedCost} onChange={setFixedCost} min={500} max={15000} step={100} display={formatMoney(fixedCost)} />
      <CalcSlider label="Units you expect to sell" value={units} onChange={setUnits} min={50} max={2000} step={10} display={`${formatNumber(units)} units`} />
      <p className="text-[0.75rem] text-muted-foreground">
        Contribution per unit {formatMoney(be.contribution)}
        {be.contribution <= 0 && " — below zero, so every sale adds to the loss."}
      </p>
    </Calculator>
  );
}