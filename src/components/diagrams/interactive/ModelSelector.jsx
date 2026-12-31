import { useState } from "react";
import InteractiveShell from "@/components/diagrams/interactive/InteractiveShell";
import Feedback from "@/components/diagrams/interactive/Feedback";

/**
 * Choose the model that fits a scenario — the six change models, a project
 * methodology, a quality standard.
 *
 * The scenario is fixed and the models are fixed, so the student has to weigh
 * the situation rather than pattern-match a keyword. After checking, every model
 * says why it does or does not fit, which is the comparison the exam asks for.
 */
export default function ModelSelector({ title, instructions, scenario, models = [], checkLabel = "Check my choice" }) {
  const [choice, setChoice] = useState(null);
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState("");

  if (!scenario || models.length < 2) return null;

  const best = models.find((model) => model.fits) || null;
  const chosen = choice === null ? null : models[choice];

  const reset = () => {
    setChoice(null);
    setChecked(false);
    setMessage("");
  };

  const check = () => {
    setChecked(true);
    setMessage(chosen?.fits ? `${chosen.label} is the best fit here.` : `${chosen?.label} is not the best fit. Read why.`);
  };

  return (
    <InteractiveShell title={title} instructions={instructions} liveMessage={message} onReset={reset}>
      <div className="rounded-xl border border-border bg-muted/40 p-3">
        <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">Scenario</p>
        <p className="mt-1 text-[0.8125rem] leading-relaxed text-foreground">{scenario}</p>
      </div>

      <div className="mt-3 space-y-1.5">
        {models.map((model, index) => (
          <button
            key={model.id || model.label}
            type="button"
            aria-pressed={choice === index}
            onClick={() => {
              setChoice(index);
              setChecked(false);
              setMessage("");
            }}
            className={`w-full rounded-xl border px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              choice === index
                ? "border-primary bg-primary/10"
                : "border-border bg-background hover:border-primary/60 hover:bg-muted"
            }`}
          >
            <span className="block text-[0.8125rem] font-semibold text-foreground">{model.label}</span>
            {model.summary && (
              <span className="mt-0.5 block text-[0.72rem] leading-snug text-muted-foreground">{model.summary}</span>
            )}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={check}
        disabled={choice === null}
        className="mt-3 h-10 rounded-full bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {checkLabel}
      </button>

      {checked && chosen && (
        <div className="mt-3 space-y-1.5">
          <Feedback correct={Boolean(chosen.fits)} title={chosen.fits ? `${chosen.label} fits this situation` : `${chosen.label} does not fit best here`}>
            {chosen.why}
          </Feedback>
          {!chosen.fits && best && (
            <Feedback correct title={`Better fit: ${best.label}`}>
              {best.why}
            </Feedback>
          )}
        </div>
      )}
    </InteractiveShell>
  );
}