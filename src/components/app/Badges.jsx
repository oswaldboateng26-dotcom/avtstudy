import { cn } from "@/lib/utils";
import { EXAM_STATUS, LIFECYCLE, QUALIFICATION_LABELS, QUALIFICATION_TONE, TOPIC_STATUS, VERIFICATION } from "@/lib/study";
import { AVAILABILITY, specAvailability } from "@/lib/catalogue";

export function Pill({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-[10.5px] font-semibold ring-1 ring-inset",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TopicStatusBadge({ status }) {
  const s = TOPIC_STATUS[status] || TOPIC_STATUS.not_started;
  return (
    <Pill className={s.tone}>
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} aria-hidden="true" />
      {s.label}
    </Pill>
  );
}

export function VerificationBadge({ status }) {
  const s = VERIFICATION[status] || VERIFICATION.draft_created;
  return <Pill className={s.tone}>{s.label}</Pill>;
}

export function LifecycleBadge({ status }) {
  const s = LIFECYCLE[status] || LIFECYCLE.active;
  return <Pill className={s.tone}>{s.label}</Pill>;
}

/** Available, In development, Coming soon or Closed — the student-facing course status. */
export function AvailabilityBadge({ spec }) {
  const a = AVAILABILITY[specAvailability(spec)];
  return <Pill className={a.tone}>{a.label}</Pill>;
}

export function ExamStatusBadge({ status }) {
  const s = EXAM_STATUS[status] || EXAM_STATUS.not_confirmed;
  return <Pill className={s.tone}>{s.label}</Pill>;
}

export function QualificationPill({ type }) {
  return <Pill className={QUALIFICATION_TONE[type] || QUALIFICATION_TONE.a_level}>{QUALIFICATION_LABELS[type] || type}</Pill>;
}

export function SpecPill({ board, code }) {
  return (
    <Pill className="bg-surface text-slate-600 ring-border">
      {board}
      {code ? ` ${code}` : ""}
    </Pill>
  );
}