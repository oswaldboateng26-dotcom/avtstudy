/**
 * The maths behind the visual primitives, checked independently of the UI.
 *
 * A diagram that states a number is a claim, so every figure a learner sees is
 * asserted here: the method, the rounding and the verdict.
 */
import assert from "node:assert/strict";
import {
  breakEven,
  cashFlowForecast,
  flexedBudget,
  formatMoney,
  formatPercent,
  gradeOrdering,
  gradePlacement,
  gradeSorting,
  marginOfSafety,
  postTAccount,
  quadrantIndex,
  ragStatus,
  roi,
  scaleValues,
  stableShuffle,
  variance,
} from "@/lib/diagramModel.js";

// Currency and percentage formatting are single-sourced.
assert.equal(formatMoney(1234.5), "£1,234.50");
assert.equal(formatMoney(0), "£0.00");
assert.equal(formatPercent(45), "45.0%");

// A budget flexed to actual workload.
const flexed = flexedBudget({ units: 120, ratePerUnit: 10, fixed: 300 });
assert.equal(flexed.variable, 1200);
assert.equal(flexed.total, 1500);
assert.match(flexed.working, /120 × £10\.00 \+ £300\.00 = £1,500\.00/);

// Variance verdicts, including the exactly-on-budget case.
assert.deepEqual(
  { verdict: variance({ allowed: 1500, actual: 1428 }).verdict, difference: variance({ allowed: 1500, actual: 1428 }).difference },
  { verdict: "favourable", difference: 72 },
);
assert.equal(variance({ allowed: 1500, actual: 1600 }).verdict, "adverse");
assert.equal(variance({ allowed: 1500, actual: 1500 }).verdict, "on budget");
assert.equal(variance({ allowed: 1500, actual: 1500 }).difference, 0);

// Break-even: contribution method, rounded up, and the impossible case.
const be = breakEven({ price: 24, variableCost: 15, fixedCost: 4500 });
assert.equal(be.contribution, 9);
assert.equal(be.units, 500);
assert.equal(be.revenue, 12000);
assert.match(be.working, /500 units \(rounded up\)/);
assert.equal(breakEven({ price: 10, variableCost: 12, fixedCost: 1000 }).units, null);

// A break-even that does not divide exactly must round up, never down.
assert.equal(breakEven({ price: 10, variableCost: 7, fixedCost: 1000 }).units, 334);

// Margin of safety.
assert.equal(marginOfSafety({ units: 600, breakEvenUnits: 500 }).units, 100);
assert.equal(marginOfSafety({ units: 400, breakEvenUnits: 500 }).units, -100);

// Cash flow: closing balances chain, and the trough is named.
const forecast = cashFlowForecast({
  opening: 6000,
  months: [
    { label: "January", receipts: 9000, payments: 7000 },
    { label: "February", receipts: 8000, payments: 9000 },
    { label: "March", receipts: 12000, payments: 11000 },
    { label: "April", receipts: 14000, payments: 8000 },
  ],
});
assert.deepEqual(forecast.rows.map((row) => row.closing), [8000, 7000, 8000, 14000]);
assert.equal(forecast.trough.label, "February");
assert.equal(forecast.closing, 14000);

// ROI.
const investment = roi({ benefit: 58000, cost: 40000 });
assert.equal(investment.net, 18000);
assert.equal(investment.percent, 45);
assert.equal(roi({ benefit: 100, cost: 0 }).percent, null);

// Double entry balances, and the balance is stated on the debit side.
const posted = postTAccount([
  { debitAccount: "Rent expense", creditAccount: "Bank", amount: 1200 },
  { debitAccount: "Trade receivable", creditAccount: "Sales income", amount: 3500 },
]);
assert.equal(posted.balanced, true);
assert.equal(posted.debitTotal, 4700);
assert.equal(posted.creditTotal, 4700);
const bank = posted.rows.find((row) => row.name === "Bank");
assert.equal(bank.credit, 1200);
assert.equal(bank.balance, -1200);

// RAG against a target, in both directions.
assert.equal(ragStatus({ value: 90, target: 85, direction: "higher" }), "green");
assert.equal(ragStatus({ value: 83, target: 85, direction: "higher" }), "amber");
assert.equal(ragStatus({ value: 70, target: 85, direction: "higher" }), "red");
assert.equal(ragStatus({ value: 5.4, target: 6, direction: "lower" }), "green");
assert.equal(ragStatus({ value: 6.2, target: 6, direction: "lower" }), "amber");

// Ordering is graded by position, and a shuffle is stable but not the input order.
const stages = [{ id: "a" }, { id: "b" }, { id: "c" }];
assert.equal(gradeOrdering(stages, ["a", "b", "c"]).correct, true);
assert.equal(gradeOrdering(stages, ["b", "a", "c"]).correct, false);
assert.equal(gradeOrdering(stages, ["b", "a", "c"]).correctCount, 1);

const shuffledOnce = stableShuffle(stages, "seed").map((stage) => stage.id);
const shuffledTwice = stableShuffle(stages, "seed").map((stage) => stage.id);
assert.deepEqual(shuffledOnce, shuffledTwice, "shuffle must be identical on server and client");
assert.notDeepEqual(shuffledOnce, ["a", "b", "c"], "a shuffle must not leave the answer in order");

// Quadrant placement, all four corners.
assert.equal(quadrantIndex({ x: 0.1, y: 0.9 }), 0);
assert.equal(quadrantIndex({ x: 0.9, y: 0.9 }), 1);
assert.equal(quadrantIndex({ x: 0.1, y: 0.1 }), 2);
assert.equal(quadrantIndex({ x: 0.9, y: 0.1 }), 3);

// Placement and sorting grades, including unanswered items.
const items = [
  { id: "one", bucket: "a", quadrant: 1 },
  { id: "two", bucket: "b", quadrant: 2 },
];
const placed = gradePlacement(items, { one: 1, two: 2 });
assert.equal(placed.allCorrect, true);
assert.equal(gradePlacement(items, { one: 1 }).unanswered, 1);
assert.equal(gradeSorting(items, { one: "b", two: "b" }).correctCount, 1);

// Chart scaling never divides by zero and keeps the shape of the values.
assert.deepEqual(scaleValues([0, 0, 0]), [0, 0, 0]);
assert.deepEqual(scaleValues([0, 50, 100]), [0, 50, 100]);

console.log("diagram-model: all assertions passed");