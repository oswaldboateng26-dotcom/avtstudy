const TONES = {
  active: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  suspended: "bg-red-50 text-red-800 ring-red-200",
};

const LABELS = {
  active: "Active",
  pending: "Awaiting approval",
  suspended: "Suspended",
};

/** The account state, shown wherever a teacher needs to know where they stand. */
export default function TeacherStatusBadge({ status, className = "" }) {
  const key = TONES[status] ? status : "pending";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${TONES[key]} ${className}`}
    >
      {LABELS[key]}
    </span>
  );
}