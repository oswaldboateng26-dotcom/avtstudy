import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Camera, Loader2, LogOut, ShieldCheck, Trash2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { getMyClasses, leaveClass } from "@/lib/class-fns";
import { saveMyProfile } from "@/lib/profile-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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

export const Route = createFileRoute("/_authed/settings")({
  component: SettingsPage,
});

const COUNTRIES = ["England", "Wales", "Scotland", "Northern Ireland", "Other"];
const YEARS = ["Year 12", "Year 13", "College year 1", "College year 2", "Other"];

function SettingsPage() {
  const { user, profile, isLoading } = useStudy();
  const { logout } = useAuth();
  const queryClient = useQueryClient();

  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (profile && !form) {
      setForm({
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        avatar_url: profile.avatar_url || "",
        country: profile.country || "England",
        study_year: profile.study_year || "Year 12",
        school: profile.school || "",
        daily_minutes: profile.daily_minutes || 30,
        leaderboard_opt_in: !!profile.leaderboard_opt_in,
        achievements_visible: profile.achievements_visible !== false,
        text_scale: profile.text_scale || "default",
      });
    }
  }, [profile, form]);

  const save = async () => {
    if (!profile?.id || !form) return;
    setSaving(true);
    setSaved(false);
    try {
      await saveMyProfile({
        data: { ...form, daily_minutes: Number(form.daily_minutes) },
      });
      await queryClient.invalidateQueries({ queryKey: ["study"] });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const uploadAvatar = async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    setUploading(true);
    setSaved(false);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      setForm((f) => ({ ...f, avatar_url: file_url }));
      await saveMyProfile({ data: { avatar_url: file_url } });
      await queryClient.invalidateQueries({ queryKey: ["study"] });
    } finally {
      setUploading(false);
    }
  };

  const deleteAccount = async () => {
    setDeleting(true);
    try {
      // Leave classes first, so no teacher keeps access to this student.
      const { classes } = await getMyClasses();
      await Promise.all(classes.map((c) => leaveClass({ data: { class_id: c.class_id } })));
      const filter = { user_id: user.id };
      await Promise.all([
        base44.entities.Enrolment.deleteMany(filter),
        base44.entities.TopicProgress.deleteMany(filter),
        base44.entities.LessonProgress.deleteMany(filter),
        base44.entities.Flashcard.deleteMany({ created_by_id: user.id, is_custom: true }),
        base44.entities.CardReview.deleteMany(filter),
        base44.entities.StudySession.deleteMany(filter),
        base44.entities.PlanItem.deleteMany(filter),
        base44.entities.Achievement.deleteMany(filter),
        base44.entities.AiConversation.deleteMany(filter),
        // Rate-limit counters: the student's own activity rows, so they go too.
        base44.entities.MarkEvent.deleteMany(filter),
        base44.entities.StudentProfile.deleteMany(filter),
      ]);
      logout();
    } finally {
      setDeleting(false);
    }
  };

  if (isLoading || !form) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="text-[1.5rem] font-semibold text-slate-900">Account settings</h1>
        <p className="mt-1 text-[0.875rem] text-slate-600">Your details, study preferences and privacy.</p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-[0.9375rem] font-semibold text-slate-900">Your details</h2>

        <div className="mt-4 flex items-center gap-4 border-b border-border pb-4">
          {form.avatar_url ? (
            <img src={form.avatar_url} alt="Your profile picture" className="h-14 w-14 rounded-full object-cover" />
          ) : (
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary font-display text-lg font-semibold text-ink">
              {(form.first_name || user?.full_name || "S").slice(0, 1).toUpperCase()}
            </span>
          )}
          <div>
            <label
              htmlFor="avatar"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 text-[0.8125rem] font-semibold text-ink hover:border-slate-400"
            >
              {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Camera className="h-3.5 w-3.5" aria-hidden="true" />}
              {uploading ? "Uploading…" : "Change photo"}
            </label>
            <input id="avatar" type="file" accept="image/*" onChange={uploadAvatar} className="sr-only" disabled={uploading} />
            <p className="mt-1 text-[11px] text-slate-600">JPG or PNG. Shown next to your name on leaderboards.</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="first_name">First name</Label>
            <Input id="first_name" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} className="mt-1.5 h-11" />
          </div>
          <div>
            <Label htmlFor="last_name">Last name</Label>
            <Input id="last_name" value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} className="mt-1.5 h-11" />
          </div>
          <div>
            <Label htmlFor="country">Country</Label>
            <select
              id="country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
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
              onChange={(e) => setForm({ ...form, study_year: e.target.value })}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {YEARS.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="school">School or college</Label>
            <Input id="school" value={form.school} onChange={(e) => setForm({ ...form, school: e.target.value })} className="mt-1.5 h-11" />
          </div>
          <div className="sm:col-span-2">
            <Label>Email</Label>
            <Input value={user?.email || ""} readOnly disabled className="mt-1.5 h-11" />
            <p className="mt-1 text-[11px] text-slate-500">Used for signing in and password resets.</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-[0.9375rem] font-semibold text-slate-900">Study preferences</h2>
        <div className="mt-4 space-y-4">
          <div>
            <Label htmlFor="daily_minutes" className="block">Daily revision time</Label>
            <select
              id="daily_minutes"
              value={form.daily_minutes}
              onChange={(e) => setForm({ ...form, daily_minutes: Number(e.target.value) })}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:max-w-[220px]"
            >
              {[15, 30, 45, 60, 90].map((m) => (
                <option key={m} value={m}>
                  {m} minutes
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>Text size</Label>
            <div className="mt-1.5 flex gap-2">
              {[
                { key: "default", label: "Default" },
                { key: "large", label: "Larger text" },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setForm({ ...form, text_scale: opt.key })}
                  className={
                    "h-10 rounded-full border px-4 text-[0.8125rem] font-semibold " +
                    (form.text_scale === opt.key
                      ? "border-primary bg-primary text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300")
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start justify-between gap-4 rounded-xl bg-slate-50 p-3.5">
            <div>
              <p className="text-[0.8125rem] font-semibold text-slate-900">Show me on leaderboards</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-600">
                Off unless you choose. When on, you appear on your school, year group and global boards with your first name,
                surname initial, photo, school, year, XP and streak. Turn it off at any time to disappear from all of them.
              </p>
            </div>
            <Switch
              checked={form.leaderboard_opt_in}
              onCheckedChange={(v) => setForm({ ...form, leaderboard_opt_in: v })}
              aria-label="Show me on leaderboards"
            />
          </div>

          <div className="flex items-start justify-between gap-4 rounded-xl bg-slate-50 p-3.5">
            <div>
              <p className="text-[0.8125rem] font-semibold text-slate-900">Show my achievements</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-600">
                Turn off to keep streaks and achievements just for you.
              </p>
            </div>
            <Switch
              checked={form.achievements_visible}
              onCheckedChange={(v) => setForm({ ...form, achievements_visible: v })}
              aria-label="Show my achievements"
            />
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <Button onClick={save} disabled={saving} className="h-10 rounded-full px-5">
            {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
            Save changes
          </Button>
          {saved && <span className="text-[0.8125rem] font-medium text-mastery">Saved</span>}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-[0.9375rem] font-semibold text-slate-900">Security</h2>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3.5">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-slate-500" aria-hidden="true" />
            <div>
              <p className="text-[0.8125rem] font-semibold text-slate-900">Two-factor authentication</p>
              <p className="mt-0.5 text-[11.5px] text-slate-600">Add an authenticator app or text message as a second step.</p>
            </div>
          </div>
          <Button asChild variant="outline" className="h-9 rounded-full">
            <Link to="/mfa">Manage</Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => logout()}
          className="mt-3 flex w-full items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-3 text-left text-[0.8125rem] font-semibold text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </button>
      </section>

      <section className="rounded-2xl border border-red-200 bg-white p-5">
        <h2 className="text-[0.9375rem] font-semibold text-red-700">Delete my study data</h2>
        <p className="mt-1 max-w-xl text-[0.8125rem] leading-relaxed text-slate-600">
          This permanently deletes your profile, subjects, topic and lesson progress, flashcard history, plans,
          achievements, assistant conversations and activity records, and removes you from every class before signing
          you out. It cannot be undone.
        </p>

        <div className="mt-3 grid gap-2 text-[0.8125rem] leading-relaxed text-slate-600 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="font-semibold text-slate-900">Deleted</p>
            <p className="mt-1">
              Everything you built in AVT Study: your profile, subjects, progress, cards, plans, achievements and your
              place in any class.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="font-semibold text-slate-900">Kept</p>
            <p className="mt-1">
              Your sign-in account, so you can return. The class keeps a note that you were a member. AVT Study's own
              quality-check copies of study records are held without your name. Your profile picture stays at its public
              link.
            </p>
          </div>
        </div>

        <p className="mt-3 max-w-xl text-[0.8125rem] leading-relaxed text-slate-600">
          The sign-in account itself is deleted separately, from App Users, when you ask AVT Study to remove it. Contact
          us through the website if you would also like the profile picture file removed.
        </p>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" className="mt-3 h-10 rounded-full border-red-300 text-red-700 hover:bg-red-50">
              <Trash2 className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Delete my data
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete your study data?</AlertDialogTitle>
              <AlertDialogDescription>
                Your profile, subjects, progress, cards, plans and achievements will be deleted and you will be removed
                from your classes. Your sign-in account stays. This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={deleteAccount} className="bg-red-600 hover:bg-red-700">
                {deleting ? "Deleting…" : "Delete everything"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </div>
  );
}