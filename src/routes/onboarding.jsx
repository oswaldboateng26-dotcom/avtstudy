import { useEffect, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Check, GraduationCap, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthGateError, requireSignedIn } from "@/components/auth/AuthGate";
import { Wordmark } from "@/components/site/SiteHeader";
import SpecPicker from "@/components/app/SpecPicker";
import SelectionList from "@/components/app/SelectionList";
import { useAuth } from "@/lib/AuthContext";
import { useCatalogue, useStudy } from "@/hooks/useStudy";
import { saveEnrolments } from "@/lib/enrolments";
import { saveMyProfile } from "@/lib/profile-fns";
import { missingSpecialism } from "@/lib/specialisms";
import { base44 } from "@/api/base44Client";

export const Route = createFileRoute("/onboarding")({
  ssr: false,
  beforeLoad: requireSignedIn,
  errorComponent: AuthGateError,
  component: OnboardingPage,
});

const COUNTRIES = ["England", "Wales", "Scotland", "Northern Ireland", "Other"];
const YEARS = ["Year 12", "Year 13", "College year 1", "College year 2", "Other"];
const MINUTES = [15, 30, 45, 60];

const TYPES = [
  { key: "a_level", label: "A Levels" },
  { key: "t_level", label: "T Levels" },
];

function OnboardingPage() {
  const { user } = useAuth();
  const { profile, enrolments } = useStudy();
  const { data: catalogue, isLoading: catalogueLoading } = useCatalogue();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  // Opens on T Levels because that is the only qualification with an open
  // course in the controlled beta. Starting on A Levels showed an empty list to
  // every new student, who had no reason to guess another tab existed.
  const [type, setType] = useState("t_level");

  const [form, setForm] = useState({
    first_name: profile?.first_name || (user?.full_name || "").split(" ")[0] || "",
    last_name: profile?.last_name || (user?.full_name || "").split(" ").slice(1).join(" ") || "",
    country: profile?.country || "England",
    study_year: profile?.study_year || "Year 12",
    school: profile?.school || "",
    daily_minutes: profile?.daily_minutes || 30,
  });

  const [selections, setSelections] = useState(() =>
    enrolments.map((e) => ({
      spec: {
        id: e.specification_id,
        subject_name: e.subject_name,
        qualification_type: e.qualification_type,
        awarding_body: e.awarding_body,
        code: e.spec_code,
        title: e.spec_title,
        occupational_specialisms: [],
      },
      examYear: e.exam_year || "2027",
      specialism: e.occupational_specialism || "",
    })),
  );

  const initialised = useRef(false);

  useEffect(() => {
    if (initialised.current || !enrolments.length) return;
    initialised.current = true;
    setSelections(
      enrolments.map((e) => ({
        spec: {
          id: e.specification_id,
          subject_name: e.subject_name,
          qualification_type: e.qualification_type,
          awarding_body: e.awarding_body,
          code: e.spec_code,
          title: e.spec_title,
          occupational_specialisms: [],
        },
        examYear: e.exam_year || "2027",
        specialism: e.occupational_specialism || "",
      })),
    );
  }, [enrolments]);

  // The saved profile arrives after the first render, so its details fill the form then.
  useEffect(() => {
    if (!profile) return;
    setForm((f) => Object.fromEntries(Object.keys(f).map((key) => [key, profile[key] || f[key]])));
  }, [profile]);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  const addSpec = (spec) => {
    setSelections((s) => [
      ...s,
      {
        spec,
        examYear: "2027",
        specialism: spec.occupational_specialisms?.length === 1 ? spec.occupational_specialisms[0] : "",
      },
    ]);
  };

  const canContinue = form.first_name.trim().length > 0 && form.last_name.trim().length > 0;

  const finish = async () => {
    if (!user) return;
    setSaving(true);
    setError("");
    try {
      const payload = {
        user_id: user.id,
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        country: form.country,
        study_year: form.study_year,
        school: form.school.trim(),
        daily_minutes: Number(form.daily_minutes),
        onboarding_complete: true,
        // Opt-in: a student appears on leaderboards only after choosing to.
        leaderboard_opt_in: profile?.leaderboard_opt_in ?? false,
        achievements_visible: profile?.achievements_visible ?? true,
        text_scale: profile?.text_scale || "default",
      };

      // An existing profile is saved through the server, which only accepts the
      // fields a student may change. A new one is created by the student, so the
      // record belongs to them.
      if (profile?.id) await saveMyProfile({ data: payload });
      else await base44.entities.StudentProfile.create(payload);

      await saveEnrolments(user.id, selections);

      await queryClient.invalidateQueries({ queryKey: ["study"] });
      await queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      navigate({ to: "/dashboard" });
    } catch (e) {
      setError(e?.message || "Something went wrong saving your details. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
          <Wordmark />
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Setting up your account</p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <ol className="flex items-center gap-3">
          {["About you", "Your qualifications"].map((label, i) => {
            const n = i + 1;
            const active = step === n;
            const done = step > n;
            return (
              <li key={label} className="flex flex-1 items-center gap-2">
                <span
                  className={
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold " +
                    (done ? "bg-mastery text-white" : active ? "bg-primary text-white" : "bg-slate-200 text-slate-500")
                  }
                >
                  {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : n}
                </span>
                <span className={"text-[0.8125rem] font-medium " + (active || done ? "text-slate-900" : "text-slate-400")}>
                  {label}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {step === 1 && (
            <>
              <h1 className="text-[1.5rem] font-semibold text-slate-900">Tell us about you</h1>
              <p className="mt-1.5 text-[0.875rem] text-slate-600">
                This personalises your dashboard. You can change any of it later in account settings.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="first_name">First name</Label>
                  <Input id="first_name" value={form.first_name} onChange={(e) => set({ first_name: e.target.value })} className="mt-1.5 h-11" />
                </div>
                <div>
                  <Label htmlFor="last_name">Last name</Label>
                  <Input id="last_name" value={form.last_name} onChange={(e) => set({ last_name: e.target.value })} className="mt-1.5 h-11" />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <select
                    id="country"
                    value={form.country}
                    onChange={(e) => set({ country: e.target.value })}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="study_year">Current year</Label>
                  <select
                    id="study_year"
                    value={form.study_year}
                    onChange={(e) => set({ study_year: e.target.value })}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {YEARS.map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="school">School or college (optional)</Label>
                  <Input
                    id="school"
                    value={form.school}
                    onChange={(e) => set({ school: e.target.value })}
                    placeholder="Leave blank if you would rather not say"
                    className="mt-1.5 h-11"
                  />
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="label-meta">How long do you want to revise each day?</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {MINUTES.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => set({ daily_minutes: m })}
                      className={
                        "h-10 rounded-full border px-4 text-[0.8125rem] font-semibold transition-colors " +
                        (Number(form.daily_minutes) === m
                          ? "border-primary bg-primary text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300")
                      }
                    >
                      {m} min
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11.5px] text-slate-500">
                  Short, frequent sessions work better than one long one. You can change this whenever you like.
                </p>
              </fieldset>

              <div className="mt-8 flex justify-end">
                <Button onClick={() => setStep(2)} disabled={!canContinue} className="h-11 rounded-full px-6">
                  Continue
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="text-[1.5rem] font-semibold text-slate-900">What are you studying?</h1>
              <p className="mt-1.5 text-[0.875rem] text-slate-600">
                Add every qualification you are sitting — you can mix A Levels and a T Level in one account.
              </p>

              <div className="mt-5 flex gap-1.5 rounded-xl bg-slate-100 p-1">
                {TYPES.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    disabled={t.disabled}
                    onClick={() => setType(t.key)}
                    className={
                      "flex-1 rounded-lg px-3 py-2 text-[0.8125rem] font-semibold transition-colors " +
                      (type === t.key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800") +
                      (t.disabled ? " cursor-not-allowed opacity-50" : "")
                    }
                    title={t.disabled ? "V Levels are not available to select yet — first teaching September 2027" : undefined}
                  >
                    {t.label}
                    {t.disabled && <span className="ml-1 text-[10px] font-bold uppercase">2027</span>}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                {catalogueLoading ? (
                  <div className="flex items-center justify-center py-10 text-slate-500">
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  </div>
                ) : (
                  <SpecPicker
                    qualificationType={type}
                    catalogue={catalogue}
                    addedIds={selections.map((s) => s.spec.id)}
                    onPick={addSpec}
                  />
                )}
              </div>

              <div className="mt-7 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-[0.9375rem] font-semibold text-slate-900">Your qualifications</h2>
                  <span className="text-[11.5px] font-medium text-slate-500">{selections.length} added</span>
                </div>
                <div className="mt-3">
                  <SelectionList selections={selections} onChange={setSelections} />
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">
                  {error}
                </p>
              )}

              <div className="mt-8 flex items-center justify-between gap-3">
                <Button variant="ghost" onClick={() => setStep(1)} className="h-11 rounded-full px-4">
                  Back
                </Button>
                <Button onClick={finish} disabled={saving || selections.length === 0 || missingSpecialism(selections, catalogue)} className="h-11 rounded-full px-6">
                  {saving ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" /> : <GraduationCap className="mr-1.5 h-4 w-4" aria-hidden="true" />}
                  {saving ? "Setting up…" : "Go to my dashboard"}
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}