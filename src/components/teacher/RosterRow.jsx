import { Link } from "@tanstack/react-router";
import { CalendarDays, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import RemoveStudentButton from "@/components/teacher/RemoveStudentButton";
import { formatJoinedDate, membershipBadge } from "@/lib/rosterDisplay";

/** The three approved facts: name, join date and membership status. */
export default function RosterRow({ member, classId }) {
  const badge = membershipBadge(member.status);

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-200 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary"
          aria-hidden="true"
        >
          <UserRound className="h-4 w-4 text-slate-600" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[0.9375rem] font-medium text-ink">{member.display_name}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-slate-500">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Joined {formatJoinedDate(member.joined_date)}
            <span className={`rounded-full px-2 py-0.5 font-semibold ring-1 ${badge.className}`}>
              {badge.label}
            </span>
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Button asChild variant="outline" className="h-9 rounded-md text-[0.8125rem]">
          <Link
            to="/teacher/classes/$classId/students/$studentId"
            params={{ classId, studentId: member.student_user_id }}
          >
            View progress
          </Link>
        </Button>

        <RemoveStudentButton
          classId={classId}
          studentUserId={member.student_user_id}
          displayName={member.display_name}
        />
      </div>
    </li>
  );
}