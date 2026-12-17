import { CalendarDays, LogOut, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { formatDate } from "@/lib/study";

/** One class the student is in, with the way out of it. */
export default function MyClassCard({ klass, onLeave, leaving }) {
  const name = klass.class_name || "Your class";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[1rem] font-semibold text-ink">{name}</h2>
          <p className="mt-1 flex items-center gap-1.5 text-[0.8125rem] text-slate-600">
            <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
            {klass.teacher_display_name || "Your teacher"}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[0.8125rem] text-slate-500">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Joined {formatDate(klass.joined_date)}
          </p>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" disabled={leaving} className="rounded-md">
              <LogOut className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Leave class
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Leave {name}?</AlertDialogTitle>
              <AlertDialogDescription>
                Your teacher will lose access to your progress immediately. You can join again later with a
                new code from them.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Stay in the class</AlertDialogCancel>
              <AlertDialogAction onClick={onLeave}>Leave class</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </article>
  );
}