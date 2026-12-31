import BudgetLab from "@/components/app/BudgetLab";
import OrganisationStructureExplorer from "@/components/app/OrganisationStructureExplorer";
import { REGISTERED_DIAGRAMS } from "@/lib/diagramCatalog";

/**
 * The one place a lesson marker is turned into a component.
 *
 * A marker in lesson content carries only a name (`[[interactive-diagram:name]]`),
 * so this map is the contract: if a name is not here, nothing can render it. The
 * renderer no longer returns nothing in that case — it says so — and
 * `catalogMismatch()` lets the internal gallery show the difference between what
 * the catalogue advertises and what is actually wired up.
 *
 * New visuals are added here, one line each, and named in the catalogue.
 */
export const DIAGRAM_COMPONENTS = {
  "organisation-structures": OrganisationStructureExplorer,
  "budget-variance": BudgetLab,
};

/** The component for a diagram name, or null when nothing is registered. */
export function resolveDiagram(type) {
  if (!type || typeof type !== "string") return null;
  return DIAGRAM_COMPONENTS[type] || null;
}

export function registeredTypes() {
  return Object.keys(DIAGRAM_COMPONENTS);
}

/**
 * Catalogue entries with no component, and components with no catalogue entry.
 * Either one is a content bug waiting to happen, so the gallery states both.
 */
export function catalogMismatch() {
  const wired = registeredTypes();
  const advertised = REGISTERED_DIAGRAMS.map((entry) => entry.name);
  return {
    missingComponent: advertised.filter((name) => !wired.includes(name)),
    missingEntry: wired.filter((name) => !advertised.includes(name)),
  };
}