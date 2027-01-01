import { AlertTriangle } from "lucide-react";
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
import { resolveDiagram } from "@/components/diagrams/registry";
import { visualsForStep } from "@/lib/lessonVisuals";

/**
 * The visuals for one lesson step, in the order they are declared.
 *
 * A visual names a primitive from the reusable library and carries its own
 * teaching data, so a lesson needs no new component. An unknown name is shown
 * as a visible note rather than a blank space, so a content mistake is seen
 * rather than lost.
 */
const PRIMITIVES = {
  "stage-flow": StageFlow,
  quadrant: Quadrant,
  tree: Tree,
  "comparison-grid": ComparisonGrid,
  chart: Chart,
  ladder: Ladder,
  cycle: Cycle,
  swimlane: Swimlane,
  artefact: Artefact,
  "place-on-grid": PlaceOnGrid,
  "stage-order": StageOrder,
  sorter: Sorter,
  "analysis-builder": AnalysisBuilder,
  "process-stepper": ProcessStepper,
  "model-selector": ModelSelector,
  "t-account": TAccount,
  "dashboard-reader": DashboardReader,
  "break-even": BreakEvenLab,
  variance: VarianceLab,
  "cash-flow": CashFlowLab,
  roi: RoiLab,
};

function Unavailable({ type }) {
  if (typeof console !== "undefined") {
    console.warn(`[lesson visual] No primitive named "${type}". Check the type in src/lib/lessonVisuals/.`);
  }
  return (
    <section role="note" className="my-5 rounded-xl border border-dashed border-deadline/60 bg-deadline/5 p-3">
      <p className="flex items-start gap-2 text-[0.8125rem] font-semibold text-foreground">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-deadline" aria-hidden="true" />
        This diagram is not available yet.
      </p>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
        The written explanation above covers this part of the lesson. If you are reviewing content, the visual named
        below has no component.
      </p>
      <p className="mt-1.5 font-mono text-[0.7rem] text-muted-foreground">{type || "unnamed"}</p>
    </section>
  );
}

export default function LessonVisuals({ topicRef, lessonKey, step = "understand" }) {
  const visuals = visualsForStep(topicRef, lessonKey, step);
  if (!visuals.length) return null;

  return (
    <div>
      {visuals.map(({ type, interactive, step: _step, ...props }, index) => {
        const Visual = PRIMITIVES[type] || resolveDiagram(type);
        if (!Visual) return <Unavailable key={`${type}-${index}`} type={type} />;
        return <Visual key={`${type}-${index}`} {...props} />;
      })}
    </div>
  );
}