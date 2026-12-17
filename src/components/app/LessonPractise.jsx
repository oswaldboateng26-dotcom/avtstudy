import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Eye, Loader2, RotateCcw } from "lucide-react";
import Notes from "@/components/app/Notes";
import { revealPractise } from "@/lib/lesson-fns";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const SELF_MARKS = [
  { key: "met", label: "I covered this", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  { key: "partly", label: "Partly", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  { key: "revisit", label: "I need to revisit", tone: "bg-slate-100 text-slate-700 ring-slate-200" },
];

/**
 * Practice activities for a lesson. The student writes an answer first, then
 * reveals the model answer and judges their own attempt against it — so the
 * answer supports thinking rather than replacing it.
 *
 * The activities arrive as task text only. Each model answer is fetched from the
 * server at the moment the student asks to see it, one activity per request.
 */
export default function LessonPractise({ topicId, lessonKey, activities }) {
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});
  const [marks, setMarks] = useState({});
  const [pending, setPending] = useState(null);
  const [error, setError] = useState("");
  const runReveal = useServerFn(revealPractise);

  if (!activities.length) return null;

  const attempted = activities.filter((a, i) => (answers[i] || "").trim().length > 0).length;

  const toggle = async (index) => {
    // Already shown: hide it again without asking the server.
    if (revealed[index] !== undefined) {
      setRevealed((current) => {
        const next = { ...current };
        delete next[index];
        return next;
      });
      return;
    }

    // An activity with no model answer is marked by discussion.
    if (!activities[index].hasAnswer) {
      setRevealed((current) => ({ ...current, [index]: "" }));
      return;
    }

    setPending(index);
    setError("");
    try {
      const shown = await runReveal({ data: { topicId, lessonKey, activityIndex: index } });
      setRevealed((current) => ({ ...current, [index]: shown.answer }));
    } catch (err) {
      setError(err?.message || "The model answer could not be loaded just now.");
    } finally {
      setPending(null);
    }
  };

  return (
    <div>
      <h2 className="text-base font-semibold text-slate-900">Your turn</h2>
      <p className="mt-1 text-[0.8125rem] text-slate-600">
        Write your answer before revealing the model answer. Your notes here are not saved — this is practice for your own check.
      </p>

      {error && (
        <div className="mt-3 flex items-start gap-2 rounded-md bg-red-50 px-3 py-2 text-[0.8125rem] text-red-800">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <ol className="mt-4 space-y-5">
        {activities.map((activity, i) => {
          const shown = revealed[i] !== undefined;
          return (
            <li key={activity.title + i} className="rounded-xl border border-slate-200 p-4">
              <p className="text-[0.875rem] font-semibold text-slate-900">{activity.title}</p>
              <div className="mt-1">
                <Notes>{activity.task}</Notes>
              </div>

              <label htmlFor={"practise-" + i} className="mt-3 block text-[0.75rem] font-semibold uppercase tracking-wider text-slate-500">
                Your answer
              </label>
              <Textarea
                id={"practise-" + i}
                value={answers[i] || ""}
                onChange={(e) => setAnswers((a) => ({ ...a, [i]: e.target.value }))}
                placeholder="Write your answer here before revealing the model answer…"
                className="mt-1.5 min-h-[110px] text-[0.875rem]"
              />

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant={shown ? "outline" : "secondary"}
                  size="sm"
                  className="rounded-full"
                  disabled={pending !== null}
                  onClick={() => toggle(i)}
                >
                  {pending === i ? (
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : shown ? (
                    <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {shown ? "Hide model answer" : "Reveal model answer"}
                </Button>
                {!shown && pending !== i && (
                  <span className="text-[0.75rem] text-slate-400">
                    {(answers[i] || "").trim() ? "Compare once you have written your answer" : "Try it first"}
                  </span>
                )}
              </div>

              {shown && activity.hasAnswer && (
                <div className="mt-3 rounded-lg bg-slate-50 p-3.5">
                  <p className="flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-wider text-slate-500">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Model answer
                  </p>
                  <Notes>{revealed[i]}</Notes>

                  <p className="mt-2 text-[0.75rem] font-semibold text-slate-600">How did yours compare?</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {SELF_MARKS.map((mark) => (
                      <button
                        key={mark.key}
                        type="button"
                        onClick={() => setMarks((m) => ({ ...m, [i]: mark.key }))}
                        className={
                          "rounded-full px-2.5 py-1 text-[0.75rem] font-semibold ring-1 transition-colors " +
                          (marks[i] === mark.key ? mark.tone : "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50")
                        }
                        aria-pressed={marks[i] === mark.key}
                      >
                        {mark.label}
                      </button>
                    ))}
                  </div>
                  {marks[i] === "revisit" && (
                    <p className="mt-2 text-[0.75rem] text-slate-600">
                      Re-read the Understand section, then try the knowledge check again at the end of the lesson.
                    </p>
                  )}
                </div>
              )}

              {shown && !activity.hasAnswer && (
                <p className="mt-2 text-[0.8125rem] text-slate-600">
                  This activity is marked by discussion in class rather than a written model answer.
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <p className="mt-4 text-[0.75rem] text-slate-500">
        {attempted} of {activities.length} activities attempted
      </p>
    </div>
  );
}