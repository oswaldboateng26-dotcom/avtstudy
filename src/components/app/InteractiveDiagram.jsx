import { AlertTriangle } from "lucide-react";
import { resolveDiagram } from "@/components/diagrams/registry";

/**
 * Turns a `[[interactive-diagram:name]]` marker in lesson content into a visual.
 *
 * The marker names a visual and nothing else, so a name that is not registered
 * used to render as nothing at all: the student saw a gap and nobody was told.
 * Now an unregistered name renders a visible note instead, and the missing name
 * is logged for whoever is reviewing the content.
 */
function MissingDiagram({ type }) {
  return (
    <section
      role="note"
      aria-label="Diagram unavailable"
      className="not-prose my-7 rounded-2xl border border-dashed border-deadline/60 bg-deadline/5 p-4"
    >
      <p className="flex items-start gap-2 text-[0.8125rem] font-semibold text-foreground">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-deadline" aria-hidden="true" />
        This visual is not available yet.
      </p>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
        The written explanation above covers this part of the lesson, so nothing has been lost. If you are reviewing
        content, the diagram below has no component registered for it.
      </p>
      <p className="mt-1.5 font-mono text-[0.7rem] text-muted-foreground">[[interactive-diagram:{type || "unnamed"}]]</p>
    </section>
  );
}

export default function InteractiveDiagram({ type }) {
  const Visual = resolveDiagram(type);
  if (Visual) return <Visual />;

  if (typeof console !== "undefined") {
    console.warn(`[diagram] No component is registered for "${type}". Add it to src/components/diagrams/registry.jsx and to the catalogue.`);
  }

  return <MissingDiagram type={type} />;
}