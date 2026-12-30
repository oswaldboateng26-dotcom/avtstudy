import { useEffect, useRef, useState } from "react";
import { Eraser, PenLine, Trash2, Type, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";

const COLOURS = ["#0B1F4D", "#B42318", "#1F5FA8", "#287A55", "#A16207"];
const WIDTHS = [2, 4, 7];

/**
 * A working-out pad for question screens: scribble with a mouse, trackpad,
 * touch or stylus, or type. Nothing is saved to the account — it is scrap paper
 * for the question in front of the student.
 */
export default function Notepad({ className }) {
  const canvasRef = useRef(null);
  const boxRef = useRef(null);
  const drawing = useRef(false);
  const lastPoint = useRef({ x: 0, y: 0 });
  const history = useRef([]);

  const [tab, setTab] = useState("draw");
  const [tool, setTool] = useState("pen");
  const [colour, setColour] = useState(COLOURS[0]);
  const [width, setWidth] = useState(WIDTHS[1]);
  const [text, setText] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return undefined;

    const size = () => {
      const ratio = window.devicePixelRatio || 1;
      const rect = box.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const snapshot = canvas.width ? canvas.toDataURL() : null;
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      const ctx = canvas.getContext("2d");
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (snapshot) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height);
        img.src = snapshot;
      }
    };

    size();
    const observer = new ResizeObserver(size);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const context = () => canvasRef.current?.getContext("2d");

  const saveSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    history.current.push(canvas.toDataURL());
    if (history.current.length > 12) history.current.shift();
  };

  const strokeStyle = (ctx) => {
    ctx.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = colour;
    ctx.fillStyle = colour;
    ctx.lineWidth = tool === "eraser" ? 20 : width;
  };

  const position = (event) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const onDown = (event) => {
    const canvas = canvasRef.current;
    const ctx = context();
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(event.pointerId);
    drawing.current = true;
    lastPoint.current = position(event);
    saveSnapshot();
    strokeStyle(ctx);
    ctx.beginPath();
    ctx.arc(lastPoint.current.x, lastPoint.current.y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const onMove = (event) => {
    if (!drawing.current) return;
    const ctx = context();
    if (!ctx) return;
    const point = position(event);
    strokeStyle(ctx);
    ctx.beginPath();
    ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    lastPoint.current = point;
  };

  const onUp = () => {
    drawing.current = false;
  };

  const undo = () => {
    const canvas = canvasRef.current;
    const ctx = context();
    if (!canvas || !ctx) return;
    const previous = history.current.pop();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!previous) return;
    const rect = canvas.getBoundingClientRect();
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height);
    img.src = previous;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = context();
    if (!canvas || !ctx) return;
    saveSnapshot();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <aside className={cn("flex flex-col rounded-lg border border-border bg-card", className)}>
      <div className="flex items-center justify-between gap-1 border-b border-border px-2 py-1.5">
        <div className="flex items-center gap-0.5" role="group" aria-label="Notepad mode">
          {[
            { key: "draw", label: "Draw", icon: PenLine },
            { key: "text", label: "Type", icon: Type },
          ].map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setTab(option.key)}
                aria-pressed={tab === option.key}
                className={cn(
                  "relative flex min-h-[36px] items-center gap-1 rounded-md px-2.5 py-1.5 text-[11.5px] font-semibold after:absolute after:-inset-1 after:content-[''] transition-colors",
                  tab === option.key ? "bg-secondary text-ink" : "text-slate-500 hover:text-ink",
                )}
              >
                <Icon className="h-3 w-3" aria-hidden="true" />
                {option.label}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={undo}
            className="relative flex h-9 w-9 items-center justify-center rounded-md text-slate-500 after:absolute after:-inset-1 after:content-[''] hover:bg-secondary hover:text-ink"
            aria-label="Undo last stroke"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={clear}
            className="relative flex h-9 w-9 items-center justify-center rounded-md text-slate-500 after:absolute after:-inset-1 after:content-[''] hover:bg-secondary hover:text-ink"
            aria-label="Clear the notepad"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={boxRef} className="relative h-[280px] w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className={cn("absolute inset-0 h-full w-full touch-none dark:hue-rotate-180 dark:invert", tab === "draw" ? "cursor-crosshair" : "hidden")}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onPointerCancel={onUp}
          aria-label="Working out pad"
        />
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Work it out here…"
          className={cn(
            "absolute inset-0 h-full w-full resize-none bg-transparent p-3 text-[0.8125rem] leading-relaxed text-ink outline-none",
            tab === "text" ? "block" : "hidden",
          )}
          aria-label="Working out notes"
        />
      </div>

      {tab === "draw" && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-2 py-1.5">
          <div className="flex items-center gap-2" role="group" aria-label="Pen colour">
            {COLOURS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setColour(value);
                  setTool("pen");
                }}
                aria-label={`Pen colour ${value}`}
                aria-pressed={colour === value && tool === "pen"}
                className={cn(
                  "relative h-5 w-5 rounded-full dark:hue-rotate-180 dark:invert ring-offset-1 transition-shadow after:absolute after:-inset-1.5 after:content-['']",
                  colour === value && tool === "pen" ? "ring-2 ring-ink" : "ring-1 ring-border",
                )}
                style={{ backgroundColor: value }}
              />
            ))}
          </div>
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-1" role="group" aria-label="Pen width">
              {WIDTHS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setWidth(value)}
                  aria-label={`Pen width ${value}`}
                  aria-pressed={width === value}
                  className={cn(
                    "relative flex h-8 w-8 items-center justify-center rounded-md after:absolute after:-inset-1.5 after:content-['']",
                    width === value ? "bg-secondary" : "hover:bg-secondary",
                  )}
                >
                  <span className="rounded-full bg-foreground" style={{ width: value + 1, height: value + 1 }} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTool(tool === "eraser" ? "pen" : "eraser")}
              aria-pressed={tool === "eraser"}
              aria-label="Eraser"
              className={cn(
                "relative flex h-9 w-9 items-center justify-center rounded-md after:absolute after:-inset-1 after:content-['']",
                tool === "eraser" ? "bg-secondary text-ink" : "text-slate-500 hover:bg-secondary",
              )}
            >
              <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}