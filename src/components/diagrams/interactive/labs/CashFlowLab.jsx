import { useState } from "react";
import Calculator, { CalcSlider } from "@/components/diagrams/interactive/Calculator";
import { cashFlowForecast, formatMoney } from "@/lib/diagramModel";

const MONTHS = [
  { label: "January", receipts: 9000 },
  { label: "February", receipts: 8000 },
  { label: "March", receipts: 12000 },
  { label: "April", receipts: 14000 },
];

/**
 * A cash flow forecast, where the trough is the point.
 *
 * The student changes what the organisation pays out each month and watches the
 * closing balance fall below the opening one — the month where a profitable
 * business runs out of money. Receipts are fixed so the lesson stays on timing
 * rather than on sales.
 */
export default function CashFlowLab({
  title = "Cash flow forecast",
  instructions = "Change what is paid out each month and find the month with the lowest closing balance. A business can be profitable and still run out of cash.",
}) {
  const [opening, setOpening] = useState(6000);
  const [payments, setPayments] = useState([7000, 9000, 11000, 8000]);

  const forecast = cashFlowForecast({
    opening,
    months: MONTHS.map((month, index) => ({ ...month, payments: payments[index] })),
  });

  const setPayment = (index, value) =>
    setPayments((current) => current.map((payment, position) => (position === index ? value : payment)));

  const scale = Math.max(...forecast.rows.map((row) => Math.abs(row.closing)), Math.abs(opening), 1);

  return (
    <Calculator
      title={title}
      instructions={instructions}
      resultLabel="Lowest closing balance"
      resultValue={forecast.trough ? `${forecast.trough.label} · ${formatMoney(forecast.trough.closing)}` : "—"}
      resultNote={
        forecast.trough && forecast.trough.closing < 0
          ? "The forecast goes below zero: the organisation needs an overdraft or a delay to payments to get through that month."
          : "The balance stays positive, but check the lowest month — that is the tightest point in the year."
      }
      working={`${forecast.working}. Net each month is receipts minus payments; the closing balance becomes the next month's opening balance.`}
      footnote="Receipts are fixed at planned amounts and no interest or tax timing is modelled. Real forecasts also carry a contingency line."
      onReset={() => {
        setOpening(6000);
        setPayments([7000, 9000, 11000, 8000]);
      }}
    >
      <CalcSlider label="Opening cash balance" value={opening} onChange={setOpening} min={0} max={20000} step={500} display={formatMoney(opening)} />

      <div className="space-y-1.5">
        {MONTHS.map((month, index) => (
          <div key={month.label}>
            <CalcSlider
              label={`${month.label} payments`}
              value={payments[index]}
              onChange={(value) => setPayment(index, value)}
              min={2000}
              max={20000}
              step={500}
              display={formatMoney(payments[index])}
            />
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-[0.7rem] font-medium text-muted-foreground">Closing balance</span>
              <div aria-hidden="true" className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={forecast.rows[index].closing < 0 ? "h-full bg-deadline" : "h-full bg-mastery"}
                  style={{ width: `${Math.min(100, (Math.abs(forecast.rows[index].closing) / scale) * 100)}%` }}
                />
              </div>
              <span className="w-24 shrink-0 text-right text-[0.7rem] font-medium tabular-nums text-muted-foreground">
                {formatMoney(forecast.rows[index].closing)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Calculator>
  );
}