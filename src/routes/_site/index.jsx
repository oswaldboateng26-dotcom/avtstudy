import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  CalendarClock,
  CheckCircle2,
  LineChart,
  MessageSquare,
  Repeat,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardPreview from "@/components/site/DashboardPreview";
import HeroMarquee from "@/components/site/HeroMarquee";
import QuickQuiz from "@/components/site/QuickQuiz";
import { useAuth } from "@/lib/AuthContext";

const QUALIFICATIONS = [
  {
    name: "A Levels",
    to: "/qualifications/a-level",
    meta: "AQA · Pearson Edexcel · OCR · WJEC · CCEA",
    detail:
      "Pick your exact board and specification code — AQA 7357 is not the same course as OCR H240 — and every topic carries its official title and reference.",
    status: "Catalogue open",
  },
  {
    name: "T Levels",
    to: "/qualifications/t-level",
    meta: "Core · Employer-set project · Occupational specialism",
    detail:
      "Built around the real T Level architecture, so core content, the ESP and your specialism stay separate — Management and Administration and Accounting are open now.",
    status: "Two courses open",
  },
  {
    name: "V Levels",
    to: "/qualifications/v-level",
    meta: "First teaching September 2027",
    detail:
      "Accounting and Finance, Digital Systems and Data, and Education. Register your interest and we will tell you when revision material opens.",
    status: "Coming soon",
  },
];

const FACTS = [
  { value: "Specification-level", label: "Board, code and version, not a generic course" },
  { value: "Per paper", label: "Exam countdowns from published timetables" },
  { value: "Mixed routes", label: "A Levels and a T Level in one account" },
];

const STEPS = [
  { title: "Create your account", body: "Sign up with any email — no school address needed." },
  { title: "Add your qualifications", body: "Board, specification code, and your specialism on a T Level." },
  { title: "Work through your specification", body: "Lessons, flashcards and questions mapped to the real assessment objectives." },
  { title: "Track it, then sit it", body: "Spaced review decides what comes back, and each paper has its own countdown." },
];

const FEATURES = [
  { icon: BookOpenCheck, title: "Specification-aligned content", body: "Every topic carries its official title and reference for your board and version." },
  { icon: Brain, title: "Active recall first", body: "Retrieve before you reveal. Reading is the last thing you do, not the first." },
  { icon: Repeat, title: "Spaced repetition", body: "Cards and topics return at expanding intervals, based on how well you recalled them." },
  { icon: MessageSquare, title: "Study assistant", body: "Ask for a simpler explanation or a worked example, scoped to your subject and topic." },
  { icon: CalendarClock, title: "Exam timetable", body: "Per-paper dates checked against the awarding organisation's published timetable." },
  { icon: LineChart, title: "One dashboard", body: "Your subjects, your next exam and today's work in a single view." },
  { icon: TrendingUp, title: "Progress that means something", body: "Coverage, accuracy and cards reviewed — never a predicted grade." },
  { icon: Users, title: "Private by default", body: "Notes, answers and progress are visible only to you. Anything social is opt-in." },
];

const METHODS = [
  { title: "Active recall", body: "Pulling an answer from memory strengthens it far more than re-reading the page." },
  { title: "Spaced repetition", body: "Reviewing just as you are about to forget keeps material retrievable for longer." },
  { title: "Interleaving", body: "Mixing related topics and question types builds the discrimination exam papers demand." },
  { title: "Practice testing", body: "Low-stakes quizzing reveals gaps before the exam does." },
  { title: "Feedback and reflection", body: "Every answer explains why, and what to review next." },
];

const MIX = [
  { label: "A Level Mathematics", code: "AQA 7357" },
  { label: "A Level Economics", code: "AQA 7136" },
  { label: "T Level Management and Administration", code: "City & Guilds 8715" },
];

const MIX_STATS = [
  { label: "Topics studied", value: "25" },
  { label: "Cards reviewed", value: "412" },
  { label: "Accuracy", value: "74%" },
];

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "AVT Study — Specification-aligned revision for A Levels and T Levels" },
      {
        name: "description",
        content:
          "Revision built around the exact specification you are sitting. Lessons, flashcards, practice and per-paper exam countdowns for A Levels and T Levels.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div
          className="pointer-events-none absolute -left-32 top-8 h-72 w-72 animate-drift rounded-full bg-primary/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 animate-float rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="stage relative grid gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <p className="flex animate-rise items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              <span className="h-2 w-2 shrink-0 animate-pulse bg-primary" aria-hidden="true" />
              Controlled beta · Management and Administration and Accounting open now
            </p>
            <h1 className="mt-6 animate-rise font-display text-[clamp(2.35rem,4.6vw,3.8rem)] font-bold leading-[0.98] tracking-[-0.04em] text-ink [animation-delay:80ms]">
              All your qualifications.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">One revision platform.</span>
                <span className="absolute inset-x-0 bottom-[0.12em] z-0 h-[0.34em] bg-primary" aria-hidden="true" />
              </span>
            </h1>
            <p className="mt-6 max-w-xl animate-rise text-[0.9375rem] leading-relaxed text-slate-600 [animation-delay:160ms] sm:text-base">
              Two T Level courses are open now — Management and Administration and Accounting and Finance — organised
              around the specification you are actually sitting, with the topics, cards, questions and exam dates that
              belong to it. A Levels and V Levels follow, subject by subject.
            </p>
            <div className="mt-8 flex animate-rise flex-col gap-2.5 [animation-delay:240ms] sm:flex-row">
              <Button asChild className="h-11 rounded-md px-6 text-[0.9375rem] font-semibold">
                <Link to={isAuthenticated ? "/dashboard" : "/register"}>
                  {isAuthenticated ? "Go to my dashboard" : "Start revising"}
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-md border-border bg-card px-6 text-[0.9375rem] font-semibold text-ink hover:bg-secondary"
              >
                <Link to="/qualifications">Browse qualifications</Link>
              </Button>
            </div>

            <dl className="mt-10 grid gap-px border-t border-border pt-5 sm:grid-cols-3">
              {FACTS.map((fact) => (
                <div key={fact.value} className="pr-4">
                  <dt className="text-[0.8125rem] font-semibold text-ink">{fact.value}</dt>
                  <dd className="mt-0.5 text-[11.5px] leading-snug text-slate-500">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise rounded-lg border border-border bg-card p-2 shadow-[0_30px_60px_-40px_rgba(33,31,24,0.45)] [animation-delay:320ms]">
            <div className="flex items-center justify-between px-1.5 pb-2 pt-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Student dashboard</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Preview</span>
            </div>
            <DashboardPreview />
          </div>
        </div>
      </section>

      <HeroMarquee />

      {/* Try a question */}
      <section className="stage grid gap-8 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14 lg:py-16">
        <div>
          <p className="label-meta">Feel it first</p>
          <h2 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            Answer one question. That is the whole idea.
          </h2>
          <p className="mt-3 max-w-md text-[0.875rem] leading-relaxed text-slate-600">
            Every topic asks you to produce an answer before it shows you one, then tells you which marks you earned and
            which you lost. Try a real question here — no account needed.
          </p>
        </div>
        <div className="animate-rise">
          <QuickQuiz />
        </div>
      </section>

      {/* Open now */}
      <section className="border-b border-border bg-surface">
        <div className="stage flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-1.5 h-2 w-2 shrink-0 bg-mastery" aria-hidden="true" />
            <div>
              <p className="text-[0.9375rem] font-semibold text-ink">
                Two T Level courses are open: Management and Administration, and Accounting and Finance
              </p>
              <p className="mt-0.5 max-w-2xl text-[0.8125rem] leading-relaxed text-slate-600">
                Both are specification-aligned end to end — core content, employer-set project and occupational
                specialisms, with lessons, flashcards, practice, exam-style marking and per-paper dates. Every other
                qualification shows as coming soon until its content is finished.
              </p>
            </div>
          </div>
          <Link
            to="/qualifications/t-level"
            className="inline-flex shrink-0 items-center gap-1.5 text-[0.8125rem] font-semibold text-ink hover:underline"
          >
            See the courses
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Qualifications */}
      <section className="stage py-16 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="label-meta">Qualifications</p>
            <h2 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              Three qualification types. One account.
            </h2>
          </div>
          <p className="max-w-xl self-end text-[0.875rem] leading-relaxed text-slate-600">
            Study one qualification or several. Each specification stays separate, so the content you see always matches
            the course you are actually sitting — including when you mix an A Level with a T Level.
          </p>
        </div>

        <div className="mt-10 border-t border-border">
          {QUALIFICATIONS.map((q) => (
            <Link
              key={q.name}
              to={q.to}
              className="group grid gap-2 border-b border-border py-6 transition-colors hover:bg-card md:grid-cols-[0.9fr_1.8fr_auto] md:items-center md:gap-10"
            >
              <div>
                <p className="font-display text-[1.3rem] font-semibold tracking-[-0.01em] text-ink">{q.name}</p>
                <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-slate-500">{q.meta}</p>
              </div>
              <p className="max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">{q.detail}</p>
              <span className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-slate-600 md:justify-self-end">
                {q.status}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-surface">
        <div className="stage py-16 lg:py-20">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="label-meta">How it works</p>
              <h2 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
                From sign-up to your first session
              </h2>
            </div>
            <p className="max-w-xl self-end text-[0.875rem] leading-relaxed text-slate-600">
              No uploading your own notes, and no guessing which topics matter for your paper. Four steps, then you are
              working.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-t border-slate-300 pt-4">
                <span className="font-mono text-[11px] font-semibold text-slate-500">0{i + 1}</span>
                <h3 className="mt-2 text-[1rem] font-semibold leading-snug text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="stage py-16 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="label-meta">What is inside</p>
            <h2 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              Tools that make you retrieve, apply and check
            </h2>
          </div>
          <p className="max-w-xl self-end text-[0.875rem] leading-relaxed text-slate-600">
            Everything here exists to make you produce an answer rather than recognise one. Nothing is decorative, and
            nothing is there to fill space.
          </p>
        </div>

        <div className="mt-10 grid gap-x-10 md:grid-cols-2">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="flex gap-3.5 border-t border-border py-5">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div>
                  <h3 className="text-[0.9375rem] font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{f.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mixed qualifications */}
      <section className="bg-ink">
        <div className="stage grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">Mixed qualifications</p>
            <h2 className="mt-4 font-display text-[clamp(1.65rem,2.8vw,2.3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              A Levels and a T Level, side by side
            </h2>
            <p className="mt-4 max-w-xl text-[0.875rem] leading-relaxed text-slate-300">
              Plenty of students mix qualifications — two A Levels and a T Level, or three A Levels across different
              boards. Most revision sites make you choose one type. Here each qualification keeps its own structure,
              content and exam dates, and they all appear in the same dashboard.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                "One dashboard for every subject, whichever qualification it belongs to.",
                "Separate topic structures — T Level core content is never squeezed into an A Level layout.",
                "Exam countdowns per paper, per board, per series.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[0.8125rem] leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8 h-11 rounded-md px-6 font-semibold">
              <Link to="/register">
                Build your combination
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="border border-white/15">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Example account</p>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">3 qualifications</span>
            </div>
            {MIX.map((m) => (
              <div key={m.label} className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-[0.8125rem] font-semibold text-white">{m.label}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{m.code}</p>
                </div>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">Enrolled</span>
              </div>
            ))}
            <div className="grid grid-cols-3">
              {MIX_STATS.map((s) => (
                <div key={s.label} className="border-r border-white/10 px-4 py-3 last:border-r-0">
                  <p className="font-display text-lg font-semibold text-white">{s.value}</p>
                  <p className="text-[10px] leading-tight text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>
            <p className="border-t border-white/10 px-4 py-3 text-[10.5px] leading-relaxed text-slate-500">
              Example account. Coverage figures describe study, not predicted grades.
            </p>
          </div>
        </div>
      </section>

      {/* Science-backed */}
      <section className="border-b border-border bg-card">
        <div className="stage grid gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
          <div>
            <p className="label-meta">Science-backed learning</p>
            <h2 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              Built on techniques with real evidence behind them
            </h2>
            <p className="mt-4 text-[0.875rem] leading-relaxed text-slate-600">
              Rereading and highlighting feel productive and are among the weakest ways to revise. The platform is
              organised around five methods that consistently outperform them.
            </p>
            <div className="mt-6 flex items-start gap-3 border-l-2 border-primary pl-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <p className="text-[0.8125rem] leading-relaxed text-slate-600">
                Short sessions are the default. Your day is built around the time you say you have, not around how long
                someone else says you should study.
              </p>
            </div>
          </div>

          <ol className="border-t border-border">
            {METHODS.map((m, i) => (
              <li key={m.title} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[auto_1fr] sm:gap-5">
                <span className="font-mono text-[11px] font-semibold text-slate-400">0{i + 1}</span>
                <div>
                  <h3 className="text-[0.9375rem] font-semibold text-ink">{m.title}</h3>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{m.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Schools */}
      <section className="stage py-12">
        <div className="flex flex-col items-start justify-between gap-5 border border-border bg-card p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
            <div>
              <h2 className="text-[1rem] font-semibold text-ink">For schools and colleges</h2>
              <p className="mt-1 max-w-xl text-[0.8125rem] leading-relaxed text-slate-600">
                Students can use the platform independently today. Institution accounts for teachers and administrators
                are being prepared — register your interest and we will share what is available.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="shrink-0 rounded-md border-border bg-card text-ink hover:bg-secondary">
            <Link to="/for-schools">Find out more</Link>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink">
        <div className="stage flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              Start with the qualification you are actually sitting
            </h2>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-slate-300">
              Pick your board and specification, and your dashboard fills with the right topics, cards and papers.
            </p>
            <p className="mt-4 flex items-center gap-2 text-[11px] text-slate-400">
              <CheckCircle2 className="h-3.5 w-3.5 text-sun" aria-hidden="true" />
              Free to create an account. No school email required.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Button asChild className="h-11 rounded-md px-6 font-semibold">
              <Link to="/register">Create your account</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-md border-white/25 bg-transparent px-6 font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/qualifications">Browse the catalogue</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}