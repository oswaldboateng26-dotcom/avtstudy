import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { redeemJoinCode } from "@/lib/class-fns";
import { joinErrorMessage } from "@/lib/joinClassMessages";
import JoinCodeForm from "@/components/app/class/JoinCodeForm";
import JoinPreview from "@/components/app/class/JoinPreview";

export const Route = createFileRoute("/_authed/join-class")({
  validateSearch: (search) =>
    typeof search.code === "string" && search.code ? { code: search.code.slice(0, 40) } : {},
  component: JoinClassPage,
});

/**
 * Joining a class, in two deliberate steps.
 *
 * The first call previews a code and writes nothing. The student sees the class,
 * the teacher, the institution and the sharing notice, and only then can agree.
 * The second call carries that consent and the notice version it was given, so a
 * membership is never created from a code alone.
 */
function JoinClassPage() {
  const { code: initialCode } = Route.useSearch();
  const checkCode = useServerFn(redeemJoinCode);
  const queryClient = useQueryClient();

  const [code, setCode] = useState(initialCode || "");
  const [preview, setPreview] = useState(null);
  const [consent, setConsent] = useState(false);
  const [joined, setJoined] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const startOver = () => {
    setPreview(null);
    setConsent(false);
    setJoined(null);
    setError("");
  };

  const findClass = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setPreview(null);
    setConsent(false);
    try {
      setPreview(await checkCode({ data: { code, preview: true } }));
    } catch (failure) {
      setError(joinErrorMessage(failure));
    } finally {
      setBusy(false);
    }
  };

  const joinClass = async () => {
    if (consent !== true || !preview?.notice?.version) return;
    setBusy(true);
    setError("");
    try {
      setJoined(await checkCode({ data: { code, consent: true, consent_version: preview.notice.version } }));
      queryClient.invalidateQueries({ queryKey: ["my-classes"] });
    } catch (failure) {
      setError(joinErrorMessage(failure));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Classes</p>
        <h1 className="mt-1 text-[1.5rem] font-semibold text-ink">Join a class</h1>
        <p className="mt-1 text-[0.875rem] leading-relaxed text-slate-600">
          Enter the code your teacher gave you. You will see the class and what joining shares before
          anything is saved.
        </p>
        <Link to="/my-classes" className="mt-2 inline-block text-[0.8125rem] font-semibold text-slate-700 underline">
          See my classes
        </Link>
      </div>

      {joined ? (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="flex items-center gap-2 text-[0.9375rem] font-semibold text-slate-900">
            <CheckCircle2 className="h-4 w-4 text-mastery" aria-hidden="true" />
            You have joined {joined.class?.name || "the class"}
          </p>
          <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate-700">
            Your teacher can now see the progress listed in the notice you agreed to.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Link
              to="/my-classes"
              className="inline-flex h-10 items-center justify-center rounded-md bg-action px-5 text-[0.8125rem] font-semibold text-action-foreground hover:bg-action/90"
            >
              Go to my classes
            </Link>
            <button
              type="button"
              onClick={startOver}
              className="h-10 rounded-md px-3 text-[0.8125rem] font-semibold text-slate-700 hover:bg-slate-100"
            >
              Join another class
            </button>
          </div>
        </section>
      ) : preview ? (
        <JoinPreview
          preview={preview}
          consent={consent}
          onConsentChange={setConsent}
          onJoin={joinClass}
          onReset={startOver}
          busy={busy}
          error={error}
        />
      ) : (
        <>
          <JoinCodeForm code={code} onCodeChange={setCode} onSubmit={findClass} busy={busy} />
          {error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[0.8125rem] font-medium text-red-700">
              {error}
            </p>
          )}
        </>
      )}
    </div>
  );
}