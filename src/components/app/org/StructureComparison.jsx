import { COMPARISON_KEYS, STRUCTURES } from "@/lib/organisationStructures";

/**
 * The structures side by side, on the criteria the specification asks about:
 * management layers, span of control, how quickly decisions are made, and what
 * the structure puts at risk. A real table with a header row and row headers, so
 * a screen reader reads each cell with its structure and criterion.
 */
export default function StructureComparison({ selectedKey }) {
  return (
    <div className="mt-3">
      <p className="mb-1 text-[0.7rem] text-muted-foreground sm:hidden">Swipe the table sideways to see every column.</p>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[560px] border-collapse text-left text-[0.8125rem]">
          <caption className="sr-only">
            Comparison of organisational structures by management layers, span of control, decision speed and main risk
          </caption>
          <thead>
            <tr className="bg-muted">
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Structure</th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Management layers</th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Span of control</th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Decision speed</th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">Main risk</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_KEYS.map((key) => {
              const structure = STRUCTURES[key];
              const selected = key === selectedKey;
              return (
                <tr key={key} className={`border-t border-border align-top ${selected ? "bg-primary/10" : "bg-card"}`}>
                  <th scope="row" className="px-3 py-2 font-semibold text-foreground">
                    {structure.label}
                    {selected && <span className="sr-only"> (shown in the chart above)</span>}
                  </th>
                  <td className="px-3 py-2 text-foreground">{structure.comparison.layers}</td>
                  <td className="px-3 py-2 text-foreground">{structure.comparison.span}</td>
                  <td className="px-3 py-2 text-foreground">{structure.comparison.speed}</td>
                  <td className="px-3 py-2 text-foreground">{structure.comparison.risk}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}