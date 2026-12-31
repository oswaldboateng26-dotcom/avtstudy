import { useId, useState } from "react";

/**
 * Organisational structure explorer.
 *
 * Moved out of InteractiveDiagram so the diagram registry can own the mapping
 * from a lesson marker to a component without a circular import. The component
 * itself is unchanged: same four structures, same nodes, same accessible
 * controls and the same wording, so existing lesson content renders identically.
 */
const STRUCTURES = {
  functional: {
    label: "Functional",
    summary: "People are grouped by specialist function. This builds expertise and clear professional standards, but departments can become silos.",
    nodes: [
      { id: "director", x: 320, y: 36, title: "Managing director", subtitle: "Overall direction", detail: "Sets organisational direction and coordinates the functional heads." },
      { id: "finance", x: 120, y: 138, title: "Finance manager", subtitle: "Finance function", detail: "Leads budgets, accounts, financial controls and reporting." },
      { id: "operations", x: 320, y: 138, title: "Operations manager", subtitle: "Operations function", detail: "Leads service delivery, operational processes and resources." },
      { id: "people", x: 520, y: 138, title: "HR manager", subtitle: "People function", detail: "Leads recruitment, employee relations, training and people policies." },
      { id: "finance-team", x: 120, y: 242, title: "Finance team", subtitle: "Specialist staff", detail: "Staff report through the finance function and develop specialist financial expertise." },
      { id: "ops-team", x: 320, y: 242, title: "Operations team", subtitle: "Specialist staff", detail: "Staff report through operations and focus on delivering the organisation's service." },
      { id: "hr-team", x: 520, y: 242, title: "People team", subtitle: "Specialist staff", detail: "Staff report through HR and focus on recruitment, support and development." },
    ],
    links: [["director", "finance"], ["director", "operations"], ["director", "people"], ["finance", "finance-team"], ["operations", "ops-team"], ["people", "hr-team"]],
    takeaway: "Clear specialist ownership and consistent standards. The risk is that departments focus on their own targets instead of working across the organisation.",
  },
  divisional: {
    label: "Divisional",
    summary: "People are grouped around products, services or regions. Each division can respond to its own customers, but support functions may be duplicated.",
    nodes: [
      { id: "director", x: 320, y: 36, title: "Managing director", subtitle: "Overall direction", detail: "Sets the overall strategy and allocates resources between divisions." },
      { id: "north", x: 180, y: 138, title: "North division", subtitle: "Regional service", detail: "Leads delivery for its region and can adapt decisions to local customer needs." },
      { id: "south", x: 460, y: 138, title: "South division", subtitle: "Regional service", detail: "Leads delivery for its region and is accountable for its own performance." },
      { id: "north-finance", x: 100, y: 242, title: "Finance", subtitle: "North division", detail: "A finance role sits within the North division, close to its budget and local decisions." },
      { id: "north-ops", x: 250, y: 242, title: "Operations", subtitle: "North division", detail: "An operations role sits within the North division and supports its service delivery." },
      { id: "south-finance", x: 390, y: 242, title: "Finance", subtitle: "South division", detail: "A second finance role sits within the South division; this gives local support but duplicates expertise." },
      { id: "south-ops", x: 540, y: 242, title: "Operations", subtitle: "South division", detail: "A second operations role sits within the South division and is focused on its regional service." },
    ],
    links: [["director", "north"], ["director", "south"], ["north", "north-finance"], ["north", "north-ops"], ["south", "south-finance"], ["south", "south-ops"]],
    takeaway: "Closer accountability to a product, service or region. The trade-off is possible duplication of finance, HR, operations and other support roles.",
  },
  matrix: {
    label: "Matrix",
    summary: "A person can report to a functional manager and a project manager at the same time. Expertise is shared, but priorities can conflict.",
    nodes: [
      { id: "finance", x: 150, y: 76, title: "Finance manager", subtitle: "Functional line", detail: "The functional manager supports professional standards, development and the employee's normal role." },
      { id: "project", x: 490, y: 76, title: "Project manager", subtitle: "Project direction", detail: "The project manager sets the project task, deadlines and day-to-day priorities." },
      { id: "analyst", x: 320, y: 230, title: "Finance analyst", subtitle: "Dual reporting", detail: "The analyst reports to the finance manager for functional matters and to the project manager for project delivery. Both managers must agree priorities and workload." },
    ],
    links: [["finance", "analyst"], ["project", "analyst"]],
    takeaway: "The analyst receives direction from two managers. A clear RACI, agreed priorities and an escalation route help prevent conflicting instructions.",
  },
  flat: {
    label: "Flat",
    summary: "There are few management layers, so communication and decisions can be quicker. Managers may have a wide span of control.",
    nodes: [
      { id: "director", x: 320, y: 36, title: "Director", subtitle: "Small leadership team", detail: "Sets priorities and supports the whole team, often with fewer layers of management." },
      { id: "one", x: 70, y: 190, title: "Administrator", subtitle: "Direct report", detail: "Reports directly to the director, with a short route for questions and decisions." },
      { id: "two", x: 195, y: 190, title: "Coordinator", subtitle: "Direct report", detail: "Works with considerable day-to-day responsibility and direct access to leadership." },
      { id: "three", x: 320, y: 190, title: "Adviser", subtitle: "Direct report", detail: "Has a direct reporting line rather than passing through several management layers." },
      { id: "four", x: 445, y: 190, title: "Assistant", subtitle: "Direct report", detail: "Can communicate quickly with leadership, but may need clear procedures as the team grows." },
      { id: "five", x: 570, y: 190, title: "Specialist", subtitle: "Direct report", detail: "Works close to the decision-maker, although a director with many reports can become overloaded." },
    ],
    links: [["director", "one"], ["director", "two"], ["director", "three"], ["director", "four"], ["director", "five"]],
    takeaway: "Short communication chains and autonomy. The risk is that one manager has too many direct reports and may struggle to coach or supervise everyone.",
  },
};

const NODE_WIDTH = 126;
const NODE_HEIGHT = 58;

export default function OrganisationStructureExplorer() {
  const [structure, setStructure] = useState("functional");
  const [selectedNode, setSelectedNode] = useState("director");
  const markerId = useId();
  const current = STRUCTURES[structure];
  const selected = current.nodes.find((node) => node.id === selectedNode) || current.nodes[0];

  const chooseStructure = (key) => {
    setStructure(key);
    setSelectedNode(STRUCTURES[key].nodes[0].id);
  };

  return (
    <section className="not-prose my-7 overflow-hidden rounded-2xl border border-border bg-card shadow-sm" aria-label="Interactive organisational structure explorer">
      <div className="border-b border-border p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Interactive diagram</p>
        <h3 className="mt-1 text-lg font-semibold text-foreground">Explore organisational structures</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Choose a structure, then select a role in the diagram to see its responsibility and reporting line.</p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose an organisational structure">
          {Object.entries(STRUCTURES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => chooseStructure(key)}
              aria-pressed={structure === key}
              className={`rounded-full border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${structure === key ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:bg-muted"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <p className="mb-2 text-sm font-semibold text-foreground">{current.label} structure</p>
        <div className="overflow-x-auto rounded-xl bg-muted/40 p-2">
          <svg viewBox="0 0 640 300" role="group" aria-label={`${current.label} organisational chart. Select a role for its explanation.`} className="h-auto min-w-[560px] w-full">
            <defs>
              <marker id={markerId} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="1" />
              </marker>
            </defs>
            {current.links.map(([fromId, toId]) => {
              const from = current.nodes.find((node) => node.id === fromId);
              const to = current.nodes.find((node) => node.id === toId);
              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={from.x}
                  y1={from.y + NODE_HEIGHT / 2}
                  x2={to.x}
                  y2={to.y - NODE_HEIGHT / 2}
                  stroke="hsl(var(--muted-foreground))"
                  strokeOpacity="0.7"
                  strokeWidth="1.8"
                  markerEnd={`url(#${markerId})`}
                />
              );
            })}
            {current.nodes.map((node) => {
              const active = selected.id === node.id;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.title}: ${node.subtitle}`}
                  aria-pressed={active}
                  onClick={() => setSelectedNode(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedNode(node.id);
                    }
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x={node.x - NODE_WIDTH / 2}
                    y={node.y - NODE_HEIGHT / 2}
                    width={NODE_WIDTH}
                    height={NODE_HEIGHT}
                    rx="11"
                    fill={active ? "hsl(var(--primary))" : "hsl(var(--card))"}
                    stroke={active ? "hsl(var(--primary))" : "hsl(var(--border))"}
                    strokeWidth={active ? "2.5" : "1.5"}
                  />
                  <text x={node.x} y={node.y - 3} textAnchor="middle" fontSize="11" fontWeight="650" fill={active ? "hsl(var(--primary-foreground))" : "hsl(var(--foreground))"}>
                    {node.title}
                  </text>
                  <text x={node.x} y={node.y + 14} textAnchor="middle" fontSize="9" fill={active ? "hsl(var(--primary-foreground))" : "hsl(var(--muted-foreground))"}>
                    {node.subtitle}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 rounded-xl border border-border bg-background p-4" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{selected.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">{selected.detail}</p>
        </div>
        <div className="mt-3 rounded-xl bg-muted/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">What to remember</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">{current.takeaway}</p>
        </div>
      </div>
    </section>
  );
}