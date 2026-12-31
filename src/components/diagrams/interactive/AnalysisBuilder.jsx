import Sorter from "@/components/diagrams/interactive/Sorter";

/**
 * A sorter that then asks for a recommendation — SWOT or PESTLE evidence sorted
 * into its headings, then a decision justified from what the analysis shows.
 *
 * This exists as its own primitive because that two-step move (analyse, then
 * decide) is the assessed skill; a classification exercise that stops at the
 * sort teaches the headings but not the judgement.
 */
export default function AnalysisBuilder({ recommendation, ...sorterProps }) {
  return <Sorter {...sorterProps} followUp={recommendation} />;
}