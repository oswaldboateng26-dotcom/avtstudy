import { useState } from "react";
import InteractiveShell from "@/components/diagrams/interactive/InteractiveShell";
import { formatMoney, postTAccount } from "@/lib/diagramModel";

/**
 * Double entry, one posting at a time.
 *
 * A student cannot see why double entry works from a description of it. Here each
 * journal entry is posted into both accounts, the two columns grow together, and
 * the running balance shows which side an account actually sits on — with the
 * debit and credit totals staying equal, which is the control the whole system
 * rests on.
 */
export default function TAccount({ title, instructions, entries = [] }) {
  const [posted, setPosted] = useState(0);
  const [message, setMessage] = useState("");

  if (!entries.length) return null;

  const live = entries.slice(0, posted);
  const { rows, debitTotal, creditTotal, balanced } = postTAccount(live);
  const nextEntry = entries[posted] || null;

  const post = () => {
    if (!nextEntry) return;
    setPosted((count) => count + 1);
    setMessage(
      `Posted: ${nextEntry.label} — debit ${nextEntry.debitAccount}, credit ${nextEntry.creditAccount}, ${formatMoney(nextEntry.amount)}.`,
    );
  };

  const reset = () => {
    setPosted(0);
    setMessage("");
  };

  return (
    <InteractiveShell title={title} instructions={instructions} liveMessage={message} onReset={reset}>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left text-[0.8125rem]">
          <caption className="sr-only">Account balances after {posted} of {entries.length} entries</caption>
          <thead>
            <tr>
              <th scope="col" className="border-b border-border py-1.5 pr-2 font-semibold text-muted-foreground">Account</th>
              <th scope="col" className="border-b border-border px-2 py-1.5 text-right font-semibold text-muted-foreground">Debit</th>
              <th scope="col" className="border-b border-border px-2 py-1.5 text-right font-semibold text-muted-foreground">Credit</th>
              <th scope="col" className="border-b border-border pl-2 py-1.5 text-right font-semibold text-muted-foreground">Balance (Dr)</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-3 text-center text-[0.75rem] text-muted-foreground">
                  No entries posted yet.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.name}>
                  <th scope="row" className="border-b border-border py-1.5 pr-2 text-left font-medium text-foreground">{row.name}</th>
                  <td className="border-b border-border px-2 py-1.5 text-right text-foreground">{row.debit ? formatMoney(row.debit) : "—"}</td>
                  <td className="border-b border-border px-2 py-1.5 text-right text-foreground">{row.credit ? formatMoney(row.credit) : "—"}</td>
                  <td className="border-b border-border pl-2 py-1.5 text-right font-semibold text-foreground">{formatMoney(row.balance)}</td>
                </tr>
              ))
            )}
            <tr>
              <th scope="row" className="py-1.5 pr-2 text-left font-semibold text-foreground">Totals</th>
              <td className="px-2 py-1.5 text-right font-semibold text-foreground">{formatMoney(debitTotal)}</td>
              <td className="px-2 py-1.5 text-right font-semibold text-foreground">{formatMoney(creditTotal)}</td>
              <td className="pl-2 py-1.5 text-right text-[0.75rem] font-semibold">
                <span className={balanced ? "text-mastery" : "text-deadline"}>{balanced ? "Balanced" : "Not balanced"}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={post}
          disabled={!nextEntry}
          className="h-10 rounded-full bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {nextEntry ? `Post entry ${posted + 1}` : "All entries posted"}
        </button>
        <p className="text-[0.75rem] text-muted-foreground">
          {posted} of {entries.length} posted
        </p>
      </div>

      {nextEntry && (
        <div className="mt-2 rounded-lg border border-dashed border-border bg-muted/40 px-2.5 py-2 text-[0.75rem] leading-relaxed text-foreground">
          <span className="font-semibold">Next: </span>
          {nextEntry.label} — Dr {nextEntry.debitAccount} {formatMoney(nextEntry.amount)}, Cr {nextEntry.creditAccount}{" "}
          {formatMoney(nextEntry.amount)}.
        </div>
      )}
      {posted > 0 && (
        <p className="mt-2 text-[0.75rem] leading-relaxed text-muted-foreground">
          A positive balance is a debit balance. Total debits must always equal total credits — if they do not, an entry
          is missing or one side was posted twice.
        </p>
      )}
    </InteractiveShell>
  );
}