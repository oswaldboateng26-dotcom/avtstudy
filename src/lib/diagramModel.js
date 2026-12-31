/**
 * The maths and grading behind the visual primitives.
 *
 * Kept out of the components for one reason: a diagram that states a number has
 * to be checkable. Every figure a learner sees is produced here, in a plain
 * function with no React, so the tests can assert it independently — and every
 * calculation that matters to a student returns its working alongside the
 * answer, because a correct total with an unexplained method teaches nothing.
 */

const GBP = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const WHOLE = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });

/** £1,234.50 — one currency format everywhere, so figures never disagree. */
export function formatMoney(value) {
  const number = Number(value);
  return GBP.format(Number.isFinite(number) ? number : 0);
}

/** 1,234 — counts, units and percentages already expressed as numbers. */
export function formatNumber(value) {
  const number = Number(value);
  return WHOLE.format(Number.isFinite(number) ? number : 0);
}

export function formatPercent(value, digits = 1) {
  const number = Number(value);
  return `${(Number.isFinite(number) ? number : 0).toFixed(digits)}%`;
}

/** Round to pence, so a displayed total and a stated total never differ. */
export function round2(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

/**
 * A budget flexed to the actual level of activity.
 * Allowance = actual units × standard rate per unit + fixed cost.
 */
export function flexedBudget({ units, ratePerUnit, fixed = 0 }) {
  const variable = round2(units * ratePerUnit);
  return {
    units,
    variable,
    fixed: round2(fixed),
    total: round2(variable + fixed),
    working: `${formatNumber(units)} × ${formatMoney(ratePerUnit)} + ${formatMoney(fixed)} = ${formatMoney(variable + fixed)}`,
  };
}

/**
 * Variance between what was allowed and what was spent.
 * Spending below the allowance is favourable; above it is adverse.
 */
export function variance({ allowed, actual }) {
  const difference = round2(allowed - actual);
  const verdict = difference === 0 ? "on budget" : difference > 0 ? "favourable" : "adverse";
  return {
    difference: Math.abs(difference),
    signed: difference,
    verdict,
    working: `${formatMoney(allowed)} allowed − ${formatMoney(actual)} actual = ${difference >= 0 ? "" : "−"}${formatMoney(Math.abs(difference))} ${verdict}`,
  };
}

/**
 * Break-even, with the contribution method shown.
 * Break-even units are rounded up: a part unit cannot be sold.
 */
export function breakEven({ price, variableCost, fixedCost }) {
  const contribution = round2(price - variableCost);
  const units = contribution > 0 ? Math.ceil(fixedCost / contribution) : null;
  return {
    contribution,
    units,
    revenue: units === null ? null : round2(units * price),
    working:
      contribution > 0
        ? `Contribution ${formatMoney(price)} − ${formatMoney(variableCost)} = ${formatMoney(contribution)} per unit; ${formatMoney(fixedCost)} ÷ ${formatMoney(contribution)} = ${units} units (rounded up)`
        : "Contribution per unit is zero or negative, so the organisation can never break even at this price.",
  };
}

/** Units sold above break-even; negative means the organisation is making a loss. */
export function marginOfSafety({ units, breakEvenUnits }) {
  if (breakEvenUnits === null) return { units: null, working: "No break-even point at this contribution." };
  const margin = units - breakEvenUnits;
  return {
    units: margin,
    working: `${formatNumber(units)} sold − ${formatNumber(breakEvenUnits)} at break-even = ${formatNumber(margin)} units`,
  };
}

/** A simple cash flow forecast, with the lowest closing balance named. */
export function cashFlowForecast({ opening, months }) {
  let balance = round2(opening);
  const rows = months.map((month) => {
    const net = round2(month.receipts - month.payments);
    balance = round2(balance + net);
    return {
      label: month.label,
      receipts: round2(month.receipts),
      payments: round2(month.payments),
      net,
      closing: balance,
    };
  });
  const trough = rows.reduce(
    (lowest, row) => (lowest === null || row.closing < lowest.closing ? row : lowest),
    null,
  );
  return {
    rows,
    closing: balance,
    trough,
    working: `Opening ${formatMoney(opening)}; net movement ${formatMoney(round2(balance - opening))}; closing ${formatMoney(balance)}`,
  };
}

/** Return on investment, as a percentage and a ratio. */
export function roi({ benefit, cost }) {
  if (!cost) return { percent: null, ratio: null, working: "A cost of zero has no return to calculate." };
  const net = round2(benefit - cost);
  const percent = round2((net / cost) * 100);
  return {
    net,
    percent,
    ratio: round2(benefit / cost),
    working: `(${formatMoney(benefit)} − ${formatMoney(cost)}) ÷ ${formatMoney(cost)} × 100 = ${formatPercent(percent)}`,
  };
}

/** Double-entry: does the posting balance, and what is left in each account? */
export function postTAccount(entries) {
  const accounts = new Map();
  const touch = (name) => {
    if (!accounts.has(name)) accounts.set(name, { name, debit: 0, credit: 0 });
    return accounts.get(name);
  };
  for (const entry of entries) {
    touch(entry.debitAccount).debit = round2(touch(entry.debitAccount).debit + entry.amount);
    touch(entry.creditAccount).credit = round2(touch(entry.creditAccount).credit + entry.amount);
  }
  const rows = [...accounts.values()].map((account) => ({
    ...account,
    balance: round2(account.debit - account.credit),
  }));
  const debitTotal = round2(rows.reduce((total, row) => total + row.debit, 0));
  const creditTotal = round2(rows.reduce((total, row) => total + row.credit, 0));
  return { rows, debitTotal, creditTotal, balanced: debitTotal === creditTotal };
}

/**
 * Red, amber or green against a target.
 * Within five per cent of target counts as amber: close enough to watch, not
 * close enough to ignore.
 */
export function ragStatus({ value, target, direction = "higher" }) {
  const numeric = Number(value);
  const goal = Number(target);
  if (!Number.isFinite(numeric) || !Number.isFinite(goal) || goal === 0) return "amber";
  const good = direction === "lower" ? numeric <= goal : numeric >= goal;
  if (good) return "green";
  const gap = Math.abs(numeric - goal) / Math.abs(goal);
  return gap <= 0.05 ? "amber" : "red";
}

/** A stable shuffle: the same list always produces the same order on server and client. */
export function stableShuffle(items, seed = "avt") {
  const list = [...items];
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
  for (let i = list.length - 1; i > 0; i -= 1) {
    hash = (hash * 9301 + 49297) % 233280;
    const j = hash % (i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  // A shuffle that happens to leave the answer in order teaches nothing.
  const unchanged = list.every((item, index) => item.id === items[index].id);
  if (unchanged && list.length > 1) [list[0], list[1]] = [list[1], list[0]];
  return list;
}

/** Which stages are in the right position, and whether the whole order is right. */
export function gradeOrdering(stages, attempt) {
  const correct = stages.map((stage) => stage.id);
  const positions = attempt.map((id, index) => id === correct[index]);
  return {
    correct: positions.every(Boolean),
    positions,
    correctCount: positions.filter(Boolean).length,
    total: correct.length,
  };
}

/** Quadrant index (0 top-left, 1 top-right, 2 bottom-left, 3 bottom-right). */
export function quadrantIndex({ x, y, midX = 0.5, midY = 0.5 }) {
  const right = x >= midX;
  const top = y >= midY;
  if (top && !right) return 0;
  if (top && right) return 1;
  if (!top && !right) return 2;
  return 3;
}

/** Grade a set of placements; each item names the quadrant it belongs in. */
export function gradePlacement(items, placements) {
  const results = items.map((item) => ({
    id: item.id,
    expected: item.quadrant,
    chosen: placements[item.id] ?? null,
    correct: placements[item.id] === item.quadrant,
  }));
  return {
    results,
    correctCount: results.filter((row) => row.correct).length,
    total: items.length,
    allCorrect: results.every((row) => row.correct),
    unanswered: results.filter((row) => row.chosen === null).length,
  };
}

/** Grade a sorting exercise. */
export function gradeSorting(items, assignments) {
  const results = items.map((item) => ({
    id: item.id,
    expected: item.bucket,
    chosen: assignments[item.id] ?? null,
    correct: assignments[item.id] === item.bucket,
  }));
  return {
    results,
    correctCount: results.filter((row) => row.correct).length,
    total: items.length,
    allCorrect: results.every((row) => row.correct),
    unanswered: results.filter((row) => row.chosen === null).length,
  };
}

/** Values mapped onto a 0–100 scale for a chart, never dividing by zero. */
export function scaleValues(values) {
  const numbers = values.map((value) => Number(value) || 0);
  const max = Math.max(...numbers, 0);
  const min = Math.min(...numbers, 0);
  const span = max - min || 1;
  return numbers.map((value) => ((value - min) / span) * 100);
}