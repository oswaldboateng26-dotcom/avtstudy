import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { registerVLevelInterest } from "@/lib/vlevel-fns";
import { getEnquiryProtection } from "@/lib/enquiry-fns";
import TurnstileWidget from "@/components/site/TurnstileWidget";
import { useCatalogue } from "@/hooks/useStudy";
import { trackEvent } from "@/lib/trackEvent";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/_site/qualifications/v-level")({
  head: () => ({
    meta: [
      { title: "V Levels — coming soon, first teaching September 2027 | AVT Study" },
      {
        name: "description",
        content:
          "The first V Levels — Accounting and Finance, Digital Systems and Data, and Education — are planned for first teaching in September 2027. Register your interest.",
      },
    ],
  }),
  component: VLevelPage,
});

const PLANNED_FIELDS = [
  "Official subject content",
  "Assessment objectives and methods",
  "Specification topics and subtopics",
  "Learning outcomes",
  "Assessment guidance",
  "Practice questions and revision resources",
  "Awarding organisation, version and publication date",
];

function VLevelPage() {
  const { data } = useCatalogue();
  const [email, setEmail] = useState("");
  const [choice, setChoice] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [siteKey, setSiteKey] = useState("");
  const [token, setToken] = useState("");
  const loadProtection = useServerFn(getEnquiryProtection);

  const subjects = (data?.subjects || []).filter((s) => s.qualification_type === "v_level");

  // The challenge is only shown once the operator has configured it; until then
  // the form behaves exactly as it did before.
  useEffect(() => {
    let alive = true;
    loadProtection()
      .then((result) => {
        if (alive && result?.siteKey) setSiteKey(result.siteKey);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (siteKey && !token) {
      setError("Please complete the verification below.");
      return;
    }
    setStatus("saving");
    setError("");
    try {
      // Written by the server, not the browser: the entity itself is admin-only.
      const result = await registerVLevelInterest({
        data: {
          email: email.trim(),
          qualificationName: choice || "All V Levels",
          turnstileToken: token,
        },
      });
      if (!result?.saved) throw new Error("We could not save that just now. Please try again.");
      // Counted once the request is saved: a failed save never reaches here, and
      // the form is replaced on success so it cannot be submitted twice.
      trackEvent("v_level_interest_requested");
      setStatus("sent");
      setEmail("");
    } catch (err) {
      setError(err?.message || "We could not save that just now. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <>
      <PageHero
        eyebrow="V Levels"
        title="Coming soon — first teaching September 2027"
        body="V Levels are a new technical qualification for 16–19 year olds, designed alongside employers and higher education. The first three are Accounting and Finance, Digital Systems and Data, and Education."
      >
        <span className="inline-flex items-center gap-2 rounded-md border border-vlevel/30 bg-vlevel/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-vlevel">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Coming soon — September 2027
        </span>
      </PageHero>

      <section className="stage py-12 lg:py-14">
        <div className="border-t border-border">
          {(subjects.length ? subjects : [{ id: "af", name: "Accounting and Finance" }, { id: "ds", name: "Digital Systems and Data" }, { id: "ed", name: "Education" }]).map((s, i) => (
            <div
              key={s.id}
              style={{ animationDelay: `${Math.min(i, 6) * 70}ms` }}
              className="animate-rise grid gap-2 border-b border-border py-6 md:grid-cols-[0.9fr_1.8fr_auto] md:items-start md:gap-10"
            >
              <div>
                <h2 className="font-display text-[1.25rem] font-semibold text-ink">{s.name}</h2>
                <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-slate-500">
                  First teaching September 2027
                </p>
              </div>
              <p className="max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">
                {s.summary || "Subject content has been published; the final specification and accreditation are still in progress."}
              </p>
              <span className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-vlevel md:justify-self-end">
                Coming soon
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[1rem] font-semibold text-ink">What the platform will hold</h2>
            <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">
              The structure is being built now so that each V Level can be added as soon as its specification is finalised.
              Every piece of content will be labelled with its status.
            </p>
            <ul className="mt-4 border-t border-border">
              {PLANNED_FIELDS.map((f) => (
                <li key={f} className="flex gap-2 border-b border-border py-2.5 text-[0.8125rem] text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-5 border-l-2 border-deadline pl-4">
              <p className="text-[11.5px] leading-relaxed text-slate-600">
                <strong className="font-semibold text-ink">On draft content:</strong> anything published before accreditation is
                labelled draft or proposed. We never present draft material as final, and V Levels cannot be selected as an
                active qualification until the qualification and its content are ready.
              </p>
            </div>
          </div>

          <div className="border border-border bg-card p-6">
            <h2 className="text-[1rem] font-semibold text-ink">Register your interest</h2>
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
              We will only use this to tell you when V Level resources become available.
            </p>

            {status === "sent" ? (
              <div className="mt-4 border-l-2 border-mastery bg-secondary px-4 py-3">
                <p className="text-[0.875rem] font-semibold text-ink">You are on the list</p>
                <p className="mt-0.5 text-[0.8125rem] text-slate-600">
                  We will let you know when the first V Level materials are available.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-4 space-y-3">
                <div>
                  <Label htmlFor="vl-email">Email address</Label>
                  <Input
                    id="vl-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 h-11 rounded-md border-border"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                <div>
                  <Label htmlFor="vl-choice">Which V Level?</Label>
                  <select
                    id="vl-choice"
                    value={choice}
                    onChange={(e) => setChoice(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-md border border-border bg-card px-3 text-[0.875rem] focus:border-slate-500 focus:outline-none"
                  >
                    <option value="">All of them</option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <TurnstileWidget siteKey={siteKey} onToken={setToken} />
                {error && (
                  <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-[0.8125rem] text-destructive">
                    {error}
                  </p>
                )}
                <Button type="submit" disabled={status === "saving"} className="h-11 w-full rounded-md font-semibold">
                  {status === "saving" && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                  Keep me updated
                </Button>
              </form>
            )}

            <p className="mt-4 text-[10.5px] leading-relaxed text-slate-500">
              V Levels are not yet available to select in the app. See our{" "}
              <Link to="/info/privacy" className="font-medium text-ink underline underline-offset-2">
                privacy policy
              </Link>{" "}
              for how we handle your email.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}