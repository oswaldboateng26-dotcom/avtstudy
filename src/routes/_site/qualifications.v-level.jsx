import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useCatalogue } from "@/hooks/useStudy";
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

  const subjects = (data?.subjects || []).filter((s) => s.qualification_type === "v_level");

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("saving");
    setError("");
    try {
      await base44.entities.VLevelInterest.create({
        email: email.trim(),
        qualification_name: choice || "All V Levels",
        note: "Registered from the V Level page",
      });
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
        <span className="inline-flex items-center gap-2 rounded-full border border-vlevel/30 bg-vlevel/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-vlevel">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Coming soon — first teaching September 2027
        </span>
      </PageHero>

      <section className="stage py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {(subjects.length ? subjects : [{ id: "af", name: "Accounting and Finance" }, { id: "ds", name: "Digital Systems and Data" }, { id: "ed", name: "Education" }]).map((s) => (
            <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-vlevel/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-vlevel">
                Coming soon
              </span>
              <h2 className="mt-3 text-[1.0625rem] font-semibold text-slate-900">{s.name}</h2>
              <p className="mt-1 text-[11.5px] font-medium text-slate-500">First teaching September 2027</p>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">
                {s.summary || "Subject content has been published; the final specification and accreditation are still in progress."}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-[1.0625rem] font-semibold text-slate-900">What the platform will hold</h2>
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
              The structure is being built now so that each V Level can be added as soon as its specification is finalised. Every
              piece of content will be labelled with its status.
            </p>
            <ul className="mt-4 space-y-2">
              {PLANNED_FIELDS.map((f) => (
                <li key={f} className="flex gap-2 text-[0.8125rem] text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3">
              <p className="text-[11.5px] leading-relaxed text-amber-900">
                <strong>On draft content:</strong> anything published before accreditation is labelled draft or proposed. We never
                present draft material as final, and V Levels cannot be selected as an active qualification until the qualification
                and its content are ready.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-[1.0625rem] font-semibold text-slate-900">Register your interest</h2>
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
              We will only use this to tell you when V Level resources become available.
            </p>

            {status === "sent" ? (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-[0.875rem] font-semibold text-emerald-900">You are on the list</p>
                <p className="mt-0.5 text-[0.8125rem] text-emerald-800">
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
                    className="mt-1.5 h-11"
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
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">All of them</option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                {error && (
                  <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">
                    {error}
                  </p>
                )}
                <Button type="submit" disabled={status === "saving"} className="h-11 w-full rounded-full">
                  {status === "saving" && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                  Keep me updated
                </Button>
              </form>
            )}

            <p className="mt-4 text-[10.5px] leading-relaxed text-slate-500">
              V Levels are not yet available to select in the app. See our{" "}
              <Link to="/info/privacy" className="font-medium text-primary hover:underline">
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