import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import StageFlow from "@/components/diagrams/StageFlow";
import Quadrant from "@/components/diagrams/Quadrant";
import Tree from "@/components/diagrams/Tree";
import ComparisonGrid from "@/components/diagrams/ComparisonGrid";
import Chart from "@/components/diagrams/Chart";
import Ladder from "@/components/diagrams/Ladder";
import Cycle from "@/components/diagrams/Cycle";
import Swimlane from "@/components/diagrams/Swimlane";
import Artefact from "@/components/diagrams/Artefact";
import PlaceOnGrid from "@/components/diagrams/interactive/PlaceOnGrid";
import StageOrder from "@/components/diagrams/interactive/StageOrder";
import Sorter from "@/components/diagrams/interactive/Sorter";
import AnalysisBuilder from "@/components/diagrams/interactive/AnalysisBuilder";
import ProcessStepper from "@/components/diagrams/interactive/ProcessStepper";
import ModelSelector from "@/components/diagrams/interactive/ModelSelector";
import TAccount from "@/components/diagrams/interactive/TAccount";
import DashboardReader from "@/components/diagrams/interactive/DashboardReader";
import BreakEvenLab from "@/components/diagrams/interactive/labs/BreakEvenLab";
import VarianceLab from "@/components/diagrams/interactive/labs/VarianceLab";
import CashFlowLab from "@/components/diagrams/interactive/labs/CashFlowLab";
import RoiLab from "@/components/diagrams/interactive/labs/RoiLab";
import InteractiveDiagram from "@/components/app/InteractiveDiagram";
import { DIAGRAM_COMPONENTS, catalogMismatch } from "@/components/diagrams/registry";
import { PRIMITIVES, REGISTERED_DIAGRAMS, extractDiagramTypes, unknownDiagramTypes } from "@/lib/diagramCatalog";
import { STATIC_SAMPLES, INTERACTIVE_SAMPLES } from "@/lib/diagramSamples";

/**
 * Internal review page for the visual learning system.
 *
 * Administrators only, and not linked from any student navigation. It exists so
 * that every primitive can be seen working with real teaching data, and so that
 * a content mistake — a lesson marker naming a visual nothing can render — is
 * visible to the person who can fix it.
 */

const CONTENT_FILES = import.meta.glob("../../../lib/content/tlevel-management/*.js", {
  query: "?raw",
  import: "default",
  eager: true,
});

const STATIC_COMPONENTS = {
  "stage-flow": StageFlow,
  quadrant: Quadrant,
  tree: Tree,
  "comparison-grid": ComparisonGrid,
  chart: Chart,
  ladder: Ladder,
  cycle: Cycle,
  swimlane: Swimlane,
  artefact: Artefact,
};

const INTERACTIVE_COMPONENTS = {
  "place-on-grid": PlaceOnGrid,
  "stage-order": StageOrder,
  sorter: Sorter,
  "analysis-builder": AnalysisBuilder,
  "process-stepper": ProcessStepper,
  "model-selector": ModelSelector,
  "t-account": TAccount,
  "dashboard-reader": DashboardReader,
};

const CALCULATORS = [
  { name: "break-even", component: BreakEvenLab },
  { name: "variance", component: VarianceLab },
  { name: "cash flow", component: CashFlowLab },
  { name: "return on investment", component: RoiLab },
];

export const Route = createFileRoute("/_authed/admin/diagrams")({
  component: DiagramGallery,
});

function Section({ title, description, children }) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-[1.0625rem] font-semibold text-foreground">{title}</h2>
        {description && <p className="mt-0.5 max-w-3xl text-[0.8125rem] leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function PrimitiveCard({ name, kind, summary, usedFor, children }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[0.75rem] font-semibold text-foreground">{name}</p>
        <span className="rounded-md bg-muted px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground">
          {kind}
        </span>
      </div>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">{summary}</p>
      {usedFor && <p className="mt-0.5 text-[0.7rem] italic text-muted-foreground">Audit use: {usedFor}</p>}
      <div className="mt-2">{children}</div>
    </div>
  );
}

function DiagramGallery() {
  const mismatch = catalogMismatch();
  const scanned = Object.entries(CONTENT_FILES).map(([path, source]) => ({
    path: path.split("/").pop(),
    markers: extractDiagramTypes(source).length,
    unknown: unknownDiagramTypes(source),
  }));
  const totalMarkers = scanned.reduce((total, file) => total + file.markers, 0);
  const filesWithUnknown = scanned.filter((file) => file.unknown.length > 0);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Internal review</p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-foreground">Visual learning library</h1>
        <p className="mt-1 max-w-3xl text-[0.875rem] leading-relaxed text-muted-foreground">
          Every reusable primitive, rendered with real Management and Administration teaching data. The sample content on
          this page is illustrative and is not published to students; only the two registered visuals can currently be
          placed in a lesson.
        </p>
      </div>

      <Section
        title="Catalogue check"
        description="A lesson marker names a visual. If nothing is registered for that name, the student now sees a note instead of a blank space — this panel lists any such name in the course content."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">Registered visuals</p>
            <p className="mt-1 text-2xl font-bold leading-none text-foreground">{Object.keys(DIAGRAM_COMPONENTS).length}</p>
            <p className="mt-1 text-[0.75rem] text-muted-foreground">
              {REGISTERED_DIAGRAMS.map((entry) => entry.name).join(", ")}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">Diagram markers in course content</p>
            <p className="mt-1 text-2xl font-bold leading-none text-foreground">{totalMarkers}</p>
            <p className="mt-1 text-[0.75rem] text-muted-foreground">
              across {Object.keys(CONTENT_FILES).length} content files
            </p>
          </div>
        </div>

        {mismatch.missingComponent.length === 0 && mismatch.missingEntry.length === 0 && filesWithUnknown.length === 0 ? (
          <p className="flex items-start gap-2 rounded-xl border border-mastery/40 bg-mastery/10 p-3 text-[0.8125rem] text-foreground">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mastery" aria-hidden="true" />
            Catalogue and registry agree, and every diagram marker in the course resolves to a component.
          </p>
        ) : (
          <div className="space-y-2">
            {mismatch.missingComponent.length > 0 && (
              <p className="rounded-xl border border-deadline/40 bg-deadline/10 p-3 text-[0.8125rem] text-foreground">
                <AlertTriangle className="mr-1 inline h-4 w-4 text-deadline" aria-hidden="true" />
                In the catalogue but not wired: {mismatch.missingComponent.join(", ")}
              </p>
            )}
            {mismatch.missingEntry.length > 0 && (
              <p className="rounded-xl border border-deadline/40 bg-deadline/10 p-3 text-[0.8125rem] text-foreground">
                <AlertTriangle className="mr-1 inline h-4 w-4 text-deadline" aria-hidden="true" />
                Wired but not in the catalogue: {mismatch.missingEntry.join(", ")}
              </p>
            )}
            {filesWithUnknown.map((file) => (
              <p key={file.path} className="rounded-xl border border-deadline/40 bg-deadline/10 p-3 text-[0.8125rem] text-foreground">
                <AlertTriangle className="mr-1 inline h-4 w-4 text-deadline" aria-hidden="true" />
                {file.path}: {file.unknown.join(", ")}
              </p>
            ))}
          </div>
        )}
      </Section>

      <Section
        title="Fallback check"
        description="What a student sees when a lesson marker names a visual nothing can render. This one is deliberately unknown, so it must always show a visible note — never a blank space."
      >
        <PrimitiveCard name="interactive-diagram:not-registered" kind="fallback" summary="Rendered with a name that has no component, to prove the warning is visible.">
          <InteractiveDiagram type="not-registered" />
        </PrimitiveCard>
      </Section>

      <Section title="Registered visuals" description="The visuals lesson content can reference today.">
        {REGISTERED_DIAGRAMS.map((entry) => {
          const Visual = DIAGRAM_COMPONENTS[entry.name];
          return (
            <PrimitiveCard key={entry.name} name={entry.name} kind={entry.kind} summary={entry.summary}>
              {Visual ? <Visual /> : <p className="text-[0.8125rem] text-deadline">No component registered.</p>}
            </PrimitiveCard>
          );
        })}
      </Section>

      <Section
        title="Static primitives"
        description="Built from plain data, themed for light, dark and high contrast, and readable when printed."
      >
        {PRIMITIVES.filter((primitive) => primitive.kind === "static").map((primitive) => {
          const Visual = STATIC_COMPONENTS[primitive.name];
          return (
            <PrimitiveCard key={primitive.name} {...primitive}>
              {Visual && STATIC_SAMPLES[primitive.name] ? (
                <Visual {...STATIC_SAMPLES[primitive.name]} />
              ) : (
                <p className="text-[0.8125rem] text-deadline">No sample or component for this primitive.</p>
              )}
            </PrimitiveCard>
          );
        })}
      </Section>

      <Section
        title="Interactive primitives"
        description="Keyboard operable, with a live region announcing each result, per-answer feedback and a reset."
      >
        {PRIMITIVES.filter((primitive) => primitive.kind === "interactive" && INTERACTIVE_COMPONENTS[primitive.name]).map((primitive) => {
          const Visual = INTERACTIVE_COMPONENTS[primitive.name];
          return (
            <PrimitiveCard key={primitive.name} {...primitive}>
              <Visual {...INTERACTIVE_SAMPLES[primitive.name]} />
            </PrimitiveCard>
          );
        })}

        <PrimitiveCard name="calculator" kind="interactive" summary="Four calculators built on one shell, each showing its working and its assumptions." usedFor="Break-even, variance, cash flow, ROI">
          <div className="space-y-2">
            {CALCULATORS.map(({ name, component: Lab }) => (
              <Lab key={name} />
            ))}
          </div>
        </PrimitiveCard>
      </Section>
    </div>
  );
}