import { useState } from "react";
import InteractiveShell from "@/components/diagrams/interactive/InteractiveShell";
import Feedback from "@/components/diagrams/interactive/Feedback";
import { formatMoney, ragStatus } from "@/lib/diagramModel";

const formatNumber = (value) => Number(value).toLocaleString("en-GB", { maximumFractionDigits: 1 });

const TONES = {
  green: { chip: "bg-mastery/15 text-mastery", label: "On target" },
  amber: { chip: "bg-primary/25 text-foreground", label: "Watch" },
  red: { chip: "bg-deadline/15 text-foreground", label: "Off target" },
};

/**
 * Read a set of measures against their targets, then answer what the numbers
 * mean.
 *
 * Reading a dashboard is an examined skill: the marks come from noticing which
 * measure is off target, by how much, and whether that matters. So the measures
 * are rated red, amber or green by the same rule every time, and the questions
 * ask for interpretation rather than recall.
 */
export default function DashboardReader({ title, instructions, metrics = [], questions = [], period }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState("");

  if (!metrics.length) return null;

  const value = (metric) => (metric.unit === "£" ? formatMoney(metric.value) : `${formatNumber(metric.value)}${metric.unit || ""}`);
  const target = (metric) => (metric.unit === "£" ? formatMoney(metric.target) : `${formatNumber(metric.target)}${metric.unit || ""}`);

  const reset = () => {
    setAnswers({});
    setChecked(false);
    setMessage("");
  };

  const check = () => {
    const correct = questions.filter((question, index) => answers[index] === question.correctIndex).length;
    setChecked(true);
    setMessage(`${correct} of ${questions.length} interpretation questions correct.`);
  };

  return (
    <InteractiveShell title={title} instructions={instructions} liveMessage={message} onReset={reset}>
      <div className="grid gap-2 sm:grid-cols-2">
        {metrics.map((metric) => {
          const status = ragStatus({ value: metric.value, target: metric.target, direction: metric.direction });
          const tone = TONES[status];
          return (
            <div key={metric.label} className="rounded-xl border border-border bg-background p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[0.75rem] font-semibold leading-snug text-foreground">{metric.label}</p>
                <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide ${tone.chip}`}>
                  {tone.label}
                </span>
              </div>
              <p className="mt-1.5 text-xl font-bold leading-none text-foreground">{value(metric)}</p>
              <p className="mt-1 text-[0.7rem] text-muted-foreground">
                Target {target(metric)} · {metric.direction === "lower" ? "lower is better" : "higher is better"}
              </p>
              {metric.note && <p className="mt-1 text-[0.7rem] leading-snug text-muted-foreground">{metric.note}</p>}
            </div>
          );
        })}
      </div>
      {period && <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-wide text-muted-foreground">{period}</p>}

      {questions.length > 0 && (
        <div className="mt-4 space-y-3">
          {questions.map((question, index) => {
            const chosen = answers[index];
            return (
              <fieldset key={question.prompt} className="rounded-xl border border-border bg-background p-3">
                <legend className="px-1 text-[0.8125rem] font-semibold leading-snug text-foreground">{question.prompt}</legend>
                <div className="mt-2 space-y-1">
                  {question.options.map((option, optionIndex) => (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-start gap-2 rounded-lg border px-2.5 py-1.5 text-[0.8125rem] ${
                        chosen === optionIndex ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${title}-q${index}`}
                        className="mt-1"
                        checked={chosen === optionIndex}
                        onChange={() => {
                          setAnswers((current) => ({ ...current, [index]: optionIndex }));
                          setChecked(false);
                        }}
                      />
                      <span className="text-foreground">{option}</span>
                    </label>
                  ))}
                </div>
                {checked && chosen !== undefined && (
                  <div className="mt-2">
                    <Feedback correct={chosen === question.correctIndex} title={chosen === question.correctIndex ? "Correct" : "Not quite"}>
                      {question.why}
                    </Feedback>
                  </div>
                )}
              </fieldset>
            );
          })}
          <button
            type="button"
            onClick={check}
            disabled={Object.keys(answers).length < questions.length}
            className="h-10 rounded-full bg-action px-4 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Check my reading
          </button>
        </div>
      )}
    </InteractiveShell>
  );
}