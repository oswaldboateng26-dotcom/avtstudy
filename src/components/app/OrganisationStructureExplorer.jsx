import { useState } from "react";
import OrganisationChart from "@/components/app/org/OrganisationChart";
import SpanOfControl from "@/components/app/org/SpanOfControl";
import StructureComparison from "@/components/app/org/StructureComparison";
import { EXPLORER_KEYS, STRUCTURES } from "@/lib/organisationStructures";

/**
 * Organisational structure explorer.
 *
 * Choose a structure, select a role, then compare the structures on layers,
 * span of control and decision speed. The chart, the span slider and the
 * comparison table are separate components so each stays small and testable.
 */
export default function OrganisationStructureExplorer() {
  const [structure, setStructure] = useState("functional");
  const [selectedNode, setSelectedNode] = useState("director");
  const current = STRUCTURES[structure];
  const selected = current.nodes.find((node) => node.id === selectedNode) || current.nodes[0];

  const chooseStructure = (key) => {
    setStructure(key);
    setSelectedNode(STRUCTURES[key].nodes[0].id);
  };

  return (
    <section
      className="not-prose my-7 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
      aria-label="Interactive organisational structure explorer"
    >
      <div className="border-b border-border p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Interactive diagram</p>
        <h3 className="mt-1 text-lg font-semibold text-foreground">Explore organisational structures</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Choose a structure, then select a role in the diagram to see its responsibility and reporting line.
        </p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose an organisational structure">
          {EXPLORER_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => chooseStructure(key)}
              aria-pressed={structure === key}
              className={`rounded-full border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                structure === key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:bg-muted"
              }`}
            >
              {STRUCTURES[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <p className="mb-2 text-sm font-semibold text-foreground">{current.label} structure</p>
        <p className="mb-2 text-sm leading-relaxed text-muted-foreground">{current.summary}</p>

        <OrganisationChart structure={current} selectedId={selected.id} onSelect={setSelectedNode} />

        <div className="mt-3 rounded-xl border border-border bg-background p-4" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{selected.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">{selected.detail}</p>
        </div>

        <div className="mt-3 rounded-xl bg-muted/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">What to remember</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">{current.takeaway}</p>
        </div>

        <SpanOfControl />

        <p className="mt-5 text-sm font-semibold text-foreground">Comparing the structures</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The same organisation can sit anywhere on this table. What matters in an answer is the trade-off: control and
          expertise against cost and speed.
        </p>
        <StructureComparison selectedKey={structure} />
      </div>
    </section>
  );
}