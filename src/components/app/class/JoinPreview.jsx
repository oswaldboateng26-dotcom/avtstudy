import { Link } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import ClassIdentity from "./ClassIdentity";
import SharingNotice from "./SharingNotice";

/**
 * The pre-consent step: identify the class, state exactly what joining shares,
 * and only then offer the consent box. The notice is the server's copy, and the
 * version it carries is the one sent back with the consent.
 */
export default function JoinPreview({ preview, consent, onConsentChange, onJoin, onReset, busy, error }) {
  const identity = (
    <ClassIdentity
      klass={preview?.class}
      teacherName={preview?.teacher_display_name}
      institutionName={preview?.institution_name}
    />
  );

  if (preview?.already_member || preview?.removed) {
    const member = preview.already_member;
    return (
      <div className="space-y-4">
        {identity}
        <section
          className={
            member
              ? "rounded-2xl border border-emerald-200 bg-emerald-50 p-5"
              : "rounded-2xl border border-amber-200 bg-amber-50 p-5"
          }
        >
          <p className="flex items-center gap-2 text-[0.9375rem] font-semibold text-slate-900">
            {member ? (
              <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 text-amber-700" aria-hidden="true" />
            )}
            {member ? "You are already in this class" : "You cannot rejoin this class yourself"}
          </p>
          <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate-700">
            {member
              ? "Your teacher can already see the progress listed in the notice."
              : "Your teacher removed you from this class. Ask them to add you back."}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {member && (
              <Link
                to="/my-classes"
                className="inline-flex h-10 items-center justify-center rounded-md bg-action px-5 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
              >
                Go to my classes
              </Link>
            )}
            <Button variant="ghost" onClick={onReset} className="h-10 rounded-md">
              Use a different code
            </Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {identity}
      <SharingNotice notice={preview?.notice} />

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-3">
          <Checkbox
            id="join-consent"
            checked={consent}
            onCheckedChange={(value) => onConsentChange(value === true)}
            className="mt-0.5"
          />
          <label htmlFor="join-consent" className="text-[0.875rem] leading-relaxed text-slate-800">
            I have read the notice above and I agree that this teacher can see the progress information it lists.
          </label>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-[0.8125rem] font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button onClick={onJoin} disabled={busy || !consent} className="h-11 rounded-md px-6">
            {busy ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                Joining
              </>
            ) : (
              "Join class"
            )}
          </Button>
          <Button variant="ghost" onClick={onReset} disabled={busy} className="h-11 rounded-md">
            Use a different code
          </Button>
        </div>
      </section>
    </div>
  );
}