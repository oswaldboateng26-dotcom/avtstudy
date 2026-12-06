import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Flame,
  Layers,
  LineChart,
  MessageSquare,
  Repeat,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardPreview from "@/components/site/DashboardPreview";
import { useAuth } from "@/lib/AuthContext";

const QUALIFICATIONS = [
  {
    name: "A Levels",
    to: "/qualifications/a-level",
    icon: BookOpenCheck,
    blurb: "Explore subjects, exam boards and specification-aligned revision.",
    accent: "text-primary",
    chip: "bg-primary/10 text-primary",
    detail: "Choose your exact board and specification code — AQA 7357 is not the same course as OCR H240.",
    status: null,
  },
  {
    name: "T Levels",
    to: "/qualifications/t-level",
    icon: Compass,
    blurb: "Revise your core knowledge, occupational specialism and assessments.",
    accent: "text-vlevel",
    chip: "bg-vlevel/10 text-vlevel",
    detail: "Structured around the real T Level architecture: core content, core exams, employer-set project and specialism.",
    status: null,
  },
  {
    name: "V Levels",
    to: "/qualifications/v-level",
    icon: Sparkles,
    blurb: "Coming soon — discover the first subjects planned for 2027.",
    accent: "text-slate-700",
    chip: "bg-slate-100 text-slate-600",
    detail: "Accounting and Finance, Digital Systems and Data, and Education — first teaching September 2027.",
    status: "Coming soon",
  },
];

const STEPS = [
  { title: "Create your account", body: "Sign up with your email — no school address needed." },
  { title: "Add your qualifications and subjects", body: "Pick your board, specification code and, for T Levels, your occupational specialism." },
  { title: "Access specification-aligned materials", body: "Notes, flashcards and questions organised around your actual specification." },
  { title: "Revise, track progress, prepare for exams", body: "Spaced review schedules your topics, and every paper has its own countdown." },
];

const FEATURES = [
  { icon: BookOpenCheck, title: "Specification-aligned revision", body: "Every topic carries its official title and reference, mapped to your board and version." },
  { icon: Brain, title: "Active recall and flashcards", body: "Retrieve before you reveal. Rate confidence so the schedule knows what to bring back." },
  { icon: Repeat, title: "Spaced repetition", body: "Cards and topics return at expanding intervals, based on how well you recalled them." },
  { icon: MessageSquare, title: "AI study assistant", body: "Ask for a simpler explanation, a worked example or a test — scoped to your subject and topic." },
  { icon: CalendarClock, title: "Exam countdowns and paper dates", body: "Per-paper dates from official timetables, clearly marked confirmed or not yet published." },
  { icon: LineChart, title: "Personalised dashboard", body: "Your subjects, your next exams and today's plan, in one view." },
  { icon: TrendingUp, title: "Progress tracking", body: "Topics studied, cards reviewed, question accuracy and weekly activity — per subject." },
  { icon: Flame, title: "Streaks and achievements", body: "Earned for real revision activity, never for simply opening the site." },
  { icon: Users, title: "Private by default", body: "Notes, answers and progress are visible only to you. Any social feature is opt-in, never on by default." },
];

const MIX = [
  { label: "A Level Mathematics", code: "AQA 7357", tone: "bg-primary/10 text-primary ring-primary/20" },
  { label: "A Level Economics", code: "AQA 7136", tone: "bg-primary/10 text-primary ring-primary/20" },
  { label: "T Level Management and Administration", code: "Core + specialism", tone: "bg-vlevel/10 text-vlevel ring-vlevel/20" },
];

const METHODS = [
  { title: "Active recall", body: "Pulling an answer from memory strengthens it far more than re-reading the page." },
  { title: "Spaced repetition", body: "Reviewing just as you are about to forget keeps material retrievable for longer." },
  { title: "Interleaving", body: "Mixing related topics and question types builds the discrimination exam papers demand." },
  { title: "Practice testing", body: "Low-stakes quizzing reveals gaps before the exam does." },
  { title: "Feedback and reflection", body: "Every answer explains why, and what to review next." },
];

export const Route = createFileRoute("/_site/")({
  component: HomePage,
});

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-background">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(37,99,235,0.10),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="stage relative grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              A Levels · T Levels · V Levels 2027
            </span>
            <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.03] tracking-[-0.03em] text-slate-900">
              All your qualifications.
              <br />
              <span className="text-primary">One revision platform.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[1.0625rem]">
              Whether you&apos;re studying A Levels, T Levels or preparing for the new V Levels, bring your revision,
              learning resources and exam preparation together in one place.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-7 text-[0.95rem] shadow-sm">
                <Link to={isAuthenticated ? "/dashboard" : "/register"}>
                  {isAuthenticated ? "Go to my dashboard" : "Start revising"}
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-slate-300 bg-white px-7 text-[0.95rem]">
                <Link to="/qualifications">Explore qualifications</Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
              {[
                "Your exact board and specification",
                "Per-paper exam countdowns",
                "Built for mixed qualifications",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[0.8125rem] font-medium text-slate-600">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-mastery" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <DashboardPreview />
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="stage py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="label-meta">Qualifications</p>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight text-slate-900">
            Three qualification types. One account.
          </h2>
          <p className="mt-3 text-slate-600">
            Study one qualification or several. The platform keeps each specification separate, so the content you see
            always matches the course you are actually sitting.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {QUALIFICATIONS.map((q) => {
            const Icon = q.icon;
            return (
              <Link
                key={q.name}
                to={q.to}
                className="card-lift group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${q.chip}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {q.status && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {q.status}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-[1.25rem] font-semibold text-slate-900">{q.name}</h3>
                <p className="mt-1.5 text-sm font-medium text-slate-700">{q.blurb}</p>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-500">{q.detail}</p>
                <span className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-200/70 bg-white">
        <div className="stage py-16 lg:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="label-meta">How it works</p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight text-slate-900">
                From sign-up to your first study session
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-600">
              Four steps. No uploading your own notes, no guessing which topics matter for your paper.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative rounded-2xl border border-slate-200 bg-background p-5">
                <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
                <h3 className="mt-2 text-[1.0625rem] font-semibold leading-snug text-slate-900">{step.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="stage py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="label-meta">Features</p>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight text-slate-900">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="mt-3 text-slate-600">
            Revision tools that make you retrieve, apply and check your understanding — not just read.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[1rem] font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">{f.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mixed qualifications */}
      <section className="bg-slate-900">
        <div className="stage grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Mixed qualifications
            </span>
            <h2 className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-tight text-white">
              A Levels and a T Level, side by side
            </h2>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-slate-300">
              Plenty of students mix qualifications — two A Levels and a T Level, or three A Levels across different
              boards. Most revision sites make you choose one type. Here, each qualification keeps its own structure,
              content and exam dates, and they all appear in the same dashboard.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "One dashboard for every subject, whichever qualification it belongs to.",
                "Separate topic structures — T Level core content is never squeezed into an A Level layout.",
                "Exam countdowns per paper, per board, per series.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8 h-11 rounded-full bg-white px-6 text-slate-900 hover:bg-slate-100">
              <Link to="/register">
                Build your combination
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Amara&apos;s account</p>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                3 qualifications
              </span>
            </div>
            <div className="mt-4 space-y-2.5">
              {MIX.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/60 px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[0.8125rem] font-semibold text-white">{m.label}</p>
                    <p className="text-[11px] text-slate-400">{m.code}</p>
                  </div>
                  <span className="shrink-0 rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium text-slate-200">
                    Enrolled
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { label: "Topics studied", value: "25" },
                { label: "Cards reviewed", value: "412" },
                { label: "Question accuracy", value: "74%" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                  <p className="font-display text-lg font-semibold text-white">{s.value}</p>
                  <p className="text-[10px] leading-tight text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10.5px] leading-relaxed text-slate-500">
              Example account. Progress percentages describe study coverage, not predicted grades.
            </p>
          </div>
        </div>
      </section>

      {/* Science-backed */}
      <section className="border-b border-slate-200/70 bg-white">
        <div className="stage py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p className="label-meta">Science-backed learning</p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight text-slate-900">
                Built on techniques with real evidence behind them
              </h2>
              <p className="mt-4 text-slate-600">
                Rereading and highlighting feel productive and are among the weakest ways to revise. The platform is
                organised around five methods that consistently outperform them.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-background p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-[0.8125rem] leading-relaxed text-slate-600">
                  Short sessions are the default. Your daily plan is built around the time you say you have, not around
                  how long someone else says you should study.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {METHODS.map((m, i) => (
                <div
                  key={m.title}
                  className={
                    "rounded-xl border border-slate-200 bg-background p-4 " +
                    (i === 4 ? "sm:col-span-2" : "")
                  }
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {i === 0 && <Brain className="h-4 w-4" aria-hidden="true" />}
                      {i === 1 && <Repeat className="h-4 w-4" aria-hidden="true" />}
                      {i === 2 && <Layers className="h-4 w-4" aria-hidden="true" />}
                      {i === 3 && <ClipboardCheck className="h-4 w-4" aria-hidden="true" />}
                      {i === 4 && <Target className="h-4 w-4" aria-hidden="true" />}
                    </span>
                    <h3 className="text-[0.9375rem] font-semibold text-slate-900">{m.title}</h3>
                  </div>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-600">{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Schools band */}
      <section className="stage py-12">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[1.0625rem] font-semibold text-slate-900">For schools and colleges</h2>
              <p className="mt-1 max-w-xl text-[0.8125rem] leading-relaxed text-slate-600">
                Students can use the platform independently today. Institution accounts for teachers and administrators
                are being prepared — register your interest and we&apos;ll share what&apos;s available.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="shrink-0 rounded-full border-slate-300">
            <Link to="/for-schools">Find out more</Link>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="stage pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(37,99,235,0.35),transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-tight text-white">
              Start with the qualification you&apos;re actually sitting
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-slate-300">
              Pick your board and specification, and your dashboard fills with the right topics, cards and papers.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full bg-white px-7 text-slate-900 hover:bg-slate-100">
                <Link to="/register">Create your account</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/25 bg-transparent px-7 text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/qualifications">Browse the catalogue</Link>
              </Button>
            </div>
            <p className="mt-5 flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
              Free to create an account. No school email required.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}