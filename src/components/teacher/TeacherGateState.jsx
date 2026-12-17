import { Link } from "@tanstack/react-router";
import { Clock, LogOut, ShieldOff, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";

/**
 * The three ways a teacher dashboard can refuse to open. Each says plainly why,
 * and none of them implies the account is broken when it is simply waiting.
 */
const STATES = {
  no_profile: {
    icon: UserX,
    title: "No teacher account on this login",
    body: "Teacher accounts are created by an AVT Study administrator. If you were expecting access, ask your institution's AVT Study contact to set one up for you.",
  },
  pending: {
    icon: Clock,
    title: "Your teacher account is awaiting approval",
    body: "An administrator has created your teacher account and it is waiting to be activated. You'll be able to use the dashboard as soon as it is approved.",
  },
  suspended: {
    icon: ShieldOff,
    title: "Your teacher account is suspended",
    body: "Access to the teacher dashboard is currently switched off for this account. Contact an AVT Study administrator to have it restored.",
  },
};

export default function TeacherGateState({ reason, displayName }) {
  const { logout } = useAuth();
  const state = STATES[reason] || STATES.no_profile;
  const Icon = state.icon;

  return (
    <div className="mx-auto flex min-h-screen max-w-xl items-center px-5">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-ink">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-[1.25rem] font-semibold text-ink">{state.title}</h1>
        {displayName && (
          <p className="mt-1 text-[0.8125rem] font-medium text-slate-600">{displayName}</p>
        )}
        <p className="mx-auto mt-2 max-w-md text-[0.875rem] leading-relaxed text-slate-600">
          {state.body}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button asChild>
            <Link to="/dashboard">Go to my student dashboard</Link>
          </Button>
          <Button variant="outline" onClick={() => logout()}>
            <LogOut className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}