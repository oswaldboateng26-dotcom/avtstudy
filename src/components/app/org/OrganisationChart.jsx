import { useId, useState } from "react";

/**
 * The reporting-line chart for one structure.
 *
 * Roles are real buttons for assistive technology (role, tabIndex, aria-pressed)
 * and take Enter or Space. Focus is drawn explicitly rather than left to the
 * browser, because an SVG <g> gets no visible outline on focus by default — the
 * focused role is outlined in the accent colour so keyboard users can see where
 * they are.
 */
const NODE_WIDTH = 126;
const NODE_HEIGHT = 58;

export default function OrganisationChart({ structure, selectedId, onSelect }) {
  const markerId = useId();
  const [focusedId, setFocusedId] = useState(null);
  const byId = (id) => structure.nodes.find((node) => node.id === id);

  return (
    <div className="overflow-x-auto rounded-xl bg-muted/40 p-2">
      <svg
        viewBox={`0 0 640 ${structure.height}`}
        role="group"
        aria-label={`${structure.label} organisational chart. Select a role for its explanation.`}
        className="h-auto w-full min-w-[560px]"
      >
        <defs>
          <marker id={markerId} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="1" />
          </marker>
        </defs>

        {structure.links.map(([fromId, toId]) => {
          const from = byId(fromId);
          const to = byId(toId);
          if (!from || !to) return null;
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

        {structure.nodes.map((node) => {
          const active = selectedId === node.id;
          const focused = focusedId === node.id;
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`${node.title}: ${node.subtitle}`}
              aria-pressed={active}
              onClick={() => onSelect(node.id)}
              onFocus={() => setFocusedId(node.id)}
              onBlur={() => setFocusedId(null)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(node.id);
                }
              }}
              className="cursor-pointer outline-none"
            >
              <rect
                x={node.x - NODE_WIDTH / 2}
                y={node.y - NODE_HEIGHT / 2}
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                rx="11"
                fill={active ? "hsl(var(--primary))" : "hsl(var(--card))"}
                stroke={active ? "hsl(var(--primary))" : "hsl(var(--border))"}
                strokeWidth={active ? 2.5 : 1.5}
              />
              {focused && (
                <rect
                  x={node.x - NODE_WIDTH / 2 - 4}
                  y={node.y - NODE_HEIGHT / 2 - 4}
                  width={NODE_WIDTH + 8}
                  height={NODE_HEIGHT + 8}
                  rx="14"
                  fill="none"
                  stroke="hsl(var(--ring))"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                />
              )}
              <text
                x={node.x}
                y={node.y - 3}
                textAnchor="middle"
                fontSize="11"
                fontWeight="650"
                fill={active ? "hsl(var(--primary-foreground))" : "hsl(var(--foreground))"}
              >
                {node.title}
              </text>
              <text
                x={node.x}
                y={node.y + 14}
                textAnchor="middle"
                fontSize="9"
                fill={active ? "hsl(var(--primary-foreground))" : "hsl(var(--muted-foreground))"}
              >
                {node.subtitle}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}