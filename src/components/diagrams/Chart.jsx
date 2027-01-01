import DiagramFrame from "@/components/diagrams/DiagramFrame";
import { formatNumber } from "@/lib/diagramModel";

/**
 * A chart drawn from values — cost behaviour, variance, cash flow, break-even,
 * absence, utilisation, a baseline against a target.
 *
 * Every figure is computed from the `values` prop by plain code in this file, so
 * the same numbers reach the server render and the browser render. Bars carry
 * their value as text, which means the chart is readable without colour and
 * without a hover.
 */

const W = 640;
const H = 280;
const PAD = { left: 84, right: 16, top: 20, bottom: 44 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

function niceBounds(values) {
  const numbers = values.map((value) => Number(value) || 0);
  const max = Math.max(...numbers, 0);
  const min = Math.min(...numbers, 0);
  const padded = max === min ? Math.abs(max) || 1 : (max - min) * 0.08;
  const step = 10 ** Math.floor(Math.log10(max + padded));
  return { top: Math.ceil((max + padded) / step) * step, bottom: min - (min < 0 ? padded : 0) };
}

export default function Chart({
  title,
  caption,
  howToRead,
  kind = "bar",
  labels = [],
  values = [],
  yLabel,
  format = formatNumber,
  highlightIndex = -1,
  footnote,
}) {
  if (!labels.length || labels.length !== values.length) return null;

  const { top, bottom } = niceBounds(values);
  const span = top - bottom || 1;
  const y = (value) => PAD.top + PLOT_H - ((Number(value) - bottom) / span) * PLOT_H;
  const zeroY = y(0);
  const slot = PLOT_W / labels.length;
  const barWidth = Math.min(56, slot * 0.58);
  const ticks = [top, top / 2, 0, bottom].filter((tick, index, list) => list.indexOf(tick) === index);

  // Waterfall positions: each step starts where the last one ended.
  let running = 0;
  const waterfall = values.map((value) => {
    const start = running;
    running += Number(value) || 0;
    return { start, end: running };
  });

  const linePoints = values.map((value, index) => ({
    x: PAD.left + slot * index + slot / 2,
    y: y(value),
  }));

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`${title || "Chart"}: ${labels.map((label, index) => `${label} ${format(values[index])}`).join(", ")}`}
          className="h-auto w-full min-w-[420px]"
        >
          {ticks.map((tick) => (
            <g key={tick}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={y(tick)}
                y2={y(tick)}
                stroke="hsl(var(--border))"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? "0" : "4 4"}
              />
              <text x={PAD.left - 8} y={y(tick) + 4} textAnchor="end" fontSize="10" fill="hsl(var(--muted-foreground))">
                {format(tick)}
              </text>
            </g>
          ))}

          {yLabel && (
            <text
              x={14}
              y={PAD.top + PLOT_H / 2}
              textAnchor="middle"
              fontSize="10"
              fill="hsl(var(--muted-foreground))"
              transform={`rotate(-90 14 ${PAD.top + PLOT_H / 2})`}
            >
              {yLabel}
            </text>
          )}

          {kind === "line" ? (
            <g>
              <polyline
                points={linePoints.map((point) => `${point.x},${point.y}`).join(" ")}
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="2.5"
              />
              {linePoints.map((point, index) => (
                <g key={labels[index]}>
                  <circle cx={point.x} cy={point.y} r="4" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2.5" />
                  <text x={point.x} y={point.y - 10} textAnchor="middle" fontSize="10" fontWeight="600" fill="hsl(var(--foreground))">
                    {format(values[index])}
                  </text>
                </g>
              ))}
            </g>
          ) : kind === "waterfall" ? (
            <g>
              {waterfall.map((step, index) => {
                const topY = Math.min(y(step.start), y(step.end));
                const height = Math.max(2, Math.abs(y(step.start) - y(step.end)));
                const x = PAD.left + slot * index + (slot - barWidth) / 2;
                const rising = step.end >= step.start;
                return (
                  <g key={labels[index]}>
                    <rect
                      x={x}
                      y={topY}
                      width={barWidth}
                      height={height}
                      rx="4"
                      fill={index === highlightIndex ? "hsl(var(--primary))" : rising ? "hsl(var(--mastery))" : "hsl(var(--deadline))"}
                    />
                    <text x={x + barWidth / 2} y={topY - 6} textAnchor="middle" fontSize="10" fontWeight="600" fill="hsl(var(--foreground))">
                      {format(values[index])}
                    </text>
                  </g>
                );
              })}
              {waterfall.slice(0, -1).map((step, index) => {
                const x = PAD.left + slot * (index + 1);
                return (
                  <line
                    key={`link-${labels[index]}`}
                    x1={x - (slot - barWidth) / 2}
                    x2={x + (slot - barWidth) / 2}
                    y1={y(step.end)}
                    y2={y(step.end)}
                    stroke="hsl(var(--muted-foreground))"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                );
              })}
            </g>
          ) : (
            <g>
              {values.map((value, index) => {
                const barTop = Math.min(y(value), zeroY);
                const height = Math.max(2, Math.abs(zeroY - y(value)));
                const x = PAD.left + slot * index + (slot - barWidth) / 2;
                return (
                  <g key={labels[index]}>
                    <rect
                      x={x}
                      y={barTop}
                      width={barWidth}
                      height={height}
                      rx={kind === "histogram" ? 0 : 4}
                      fill={index === highlightIndex ? "hsl(var(--primary))" : "hsl(var(--chart-2))"}
                    />
                    <text x={x + barWidth / 2} y={barTop - 6} textAnchor="middle" fontSize="10" fontWeight="600" fill="hsl(var(--foreground))">
                      {format(value)}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {labels.map((label, index) => (
            <text
              key={`label-${label}`}
              x={PAD.left + slot * index + slot / 2}
              y={H - 22}
              textAnchor="middle"
              fontSize="10"
              fill="hsl(var(--muted-foreground))"
            >
              {label}
            </text>
          ))}
        </svg>
      </div>
    </DiagramFrame>
  );
}