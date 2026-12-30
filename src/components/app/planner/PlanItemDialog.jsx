import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const ACTIVITIES = [
  { value: "learn", label: "Learn a topic" },
  { value: "flashcards", label: "Flashcards" },
  { value: "practice", label: "Practice questions" },
  { value: "assistant", label: "Ask the tutor" },
];

const FIELD =
  "mt-1 h-10 w-full rounded-lg border border-border bg-card px-3 text-[0.875rem] text-ink focus:border-slate-500 focus:outline-none";
const CAPTION = "text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-500";

export default function PlanItemDialog({ open, onClose, draft, enrolments, topics, onSave, onDelete }) {
  const [enrolmentId, setEnrolmentId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [date, setDate] = useState("");
  const [activity, setActivity] = useState("learn");
  const [minutes, setMinutes] = useState(30);
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);

  const editing = Boolean(draft && draft.id);

  useEffect(() => {
    if (!open) return;
    setEnrolmentId((draft && draft.enrolment_id) || (enrolments[0] && enrolments[0].id) || "");
    setTopicId((draft && draft.topic_id) || "");
    setDate((draft && draft.plan_date) || "");
    setActivity((draft && draft.activity) || "learn");
    setMinutes((draft && draft.minutes) || 30);
    setTitle((draft && (draft.title || draft.topic_title)) || "");
  }, [open, draft, enrolments]);

  const enrolment = enrolments.find((e) => e.id === enrolmentId);
  const specId = enrolment ? enrolment.specification_id : "";
  const options = topics.filter((t) => t.specification_id === specId);

  async function submit(event) {
    event.preventDefault();
    if (!enrolment || !date) return;
    setSaving(true);
    const topic = options.find((t) => t.id === topicId);
    await onSave({
      plan_date: date,
      enrolment_id: enrolment.id,
      specification_id: enrolment.specification_id,
      subject_name: enrolment.subject_name,
      topic_id: topic ? topic.id : "",
      topic_title: topic ? topic.title : "",
      title: title.trim() || (topic ? topic.title : enrolment.subject_name),
      activity,
      minutes: Number(minutes) || 30,
    });
    setSaving(false);
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-md rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-[1.0625rem]">{editing ? "Edit study block" : "Add a study block"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-3">
          <div>
            <Label htmlFor="plan-date" className={CAPTION}>
              Day
            </Label>
            <input
              id="plan-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={FIELD}
              required
            />
          </div>

          <div>
            <Label htmlFor="plan-subject" className={CAPTION}>
              Subject
            </Label>
            <select id="plan-subject" value={enrolmentId} onChange={(e) => setEnrolmentId(e.target.value)} className={FIELD}>
              {enrolments.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.subject_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="plan-topic" className={CAPTION}>
              Topic
            </Label>
            <select id="plan-topic" value={topicId} onChange={(e) => setTopicId(e.target.value)} className={FIELD}>
              <option value="">No specific topic</option>
              {options.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="plan-activity" className={CAPTION}>
              What you will do
            </Label>
            <select id="plan-activity" value={activity} onChange={(e) => setActivity(e.target.value)} className={FIELD}>
              {ACTIVITIES.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="plan-title" className={CAPTION}>
              Label
            </Label>
            <input
              id="plan-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Past paper 2023, questions 1-4"
              maxLength={120}
              className={FIELD}
            />
          </div>

          <div>
            <p className={CAPTION}>Minutes</p>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              {[15, 25, 30, 45, 60, 90].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMinutes(m)}
                  className={
                    "h-9 rounded-lg border px-3 text-[0.8125rem] font-semibold " +
                    (Number(minutes) === m ? "border-ink bg-primary text-ink" : "border-border bg-card text-slate-700")
                  }
                >
                  {m}m
                </button>
              ))}
              <input
                type="number"
                min={5}
                max={300}
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                aria-label="Custom minutes"
                className="h-9 w-20 rounded-lg border border-border bg-card px-2 text-[0.8125rem] text-ink"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
            {editing ? (
              <button
                type="button"
                onClick={() => onDelete(draft.id)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-[0.8125rem] font-medium text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-lg border border-border px-4 text-[0.875rem] font-semibold text-slate-700 hover:bg-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="h-10 rounded-lg bg-action px-4 text-[0.875rem] font-semibold text-action-foreground hover:bg-action/90 disabled:opacity-60"
              >
                {saving ? "Saving..." : editing ? "Save changes" : "Add to week"}
              </button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}