import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Users } from
"lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import DashboardPreview from "@/components/site/DashboardPreview";
import HeroMarquee from "@/components/site/HeroMarquee";
import QuickQuiz from "@/components/site/QuickQuiz";
import QuickAnswers from "@/components/site/QuickAnswers";
import Reveal from "@/components/site/Reveal";
import ScienceSection from "@/components/site/ScienceSection";
import DiagramStrip from "@/components/site/Diagrams";
import LiveDiagramStrip from "@/components/site/LiveDiagrams";
import ScrollStory from "@/components/site/ScrollStory";
import HomeFeatures from "@/components/site/HomeFeatures";
import { useAuth } from "@/lib/AuthContext";
import Ornaments from "@/components/christmas/Ornaments";
import FrostWord from "@/components/christmas/FrostWord";
import FestivePals from "@/components/christmas/FestivePals";

const QUALIFICATIONS = [
{
  name: "T Levels",
  to: "/qualifications/t-level",
  meta: "Core · Employer-set project · Occupational specialism",
  detail:
  "Built around the real T Level architecture, so core content, the ESP and your specialism stay separate — Management and Administration is open now. Accounting and Finance are separate T Levels, both coming soon, as are the other routes.",
  status: "One course open",
  tone: "open"
},
{
  name: "A Levels",
  to: "/qualifications/a-level",
  meta: "AQA · Pearson Edexcel · OCR · WJEC · CCEA",
  detail:
  "Pick your exact board and specification code — AQA 7357 is not the same course as OCR H240 — and every topic carries its official title and reference.",
  status: "Coming soon",
  tone: "soon"
},
{
  name: "BTEC",
  to: "/qualifications/btec",
  meta: "Nationals · Tech Awards",
  detail:
  "BTEC Nationals and Tech Awards are being written now. The subjects we are preparing are listed in the catalogue, marked coming soon until their content is finished.",
  status: "Coming soon",
  tone: "soon"
},
{
  name: "V Levels",
  to: "/qualifications/v-level",
  meta: "First teaching September 2027",
  detail:
  "Accounting and Finance, Digital Systems and Data, and Education. Register your interest and we will tell you when revision material opens.",
  status: "Coming soon",
  tone: "soon"
}];


const FACTS = [
{ value: "Specification-level", label: "Board, code and version, not a generic course" },
{ value: "Per paper", label: "Exam countdowns from published timetables" },
{ value: "Mixed routes", label: "A Levels, BTEC and a T Level in one account" }];


const MIX = [
{ label: "A Level Mathematics", code: "AQA 7357" },
{ label: "BTEC National Business", code: "Pearson" },
{ label: "T Level Management and Administration", code: "City & Guilds 8715" }];


const MIX_STATS = [
{ label: "Topics studied", value: "25" },
{ label: "Cards reviewed", value: "412" },
{ label: "Accuracy", value: "74%" }];


export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
    { title: "AVT Study — T Level Management and Administration revision" },
    {
      name: "description",
      content:
      "Revision built around the course you are actually studying. Specification-aligned topics, guided lessons, flashcards and marked practice for T Level Management and Administration, open now in controlled beta. Accounting and Finance are separate courses, both coming soon, as are the other T Levels, A Levels, BTEC and V Levels."
    }]

  }),
  component: HomePage
});

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[26rem] w-[26rem] rounded-full bg-primary/[0.13] blur-3xl"
          aria-hidden="true" />
        <Ornaments className="hidden sm:block" />

        <div className="stage relative grid gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <p className="flex animate-rise items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              <span className="h-[3px] w-6 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              Controlled beta · T Level Management and Administration open now
            </p>
            <h1 className="mt-4 animate-rise font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink [animation-delay:80ms] sm:mt-5">
              Revision built around
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">
                  <FrostWord>the course you&rsquo;re actually studying.</FrostWord>
                </span>
                <span className="absolute inset-x-0 bottom-[0.12em] z-0 h-[0.34em] bg-primary" aria-hidden="true" />
              </span>
            </h1>
            <p className="mt-6 max-w-xl animate-rise text-[0.9375rem] leading-relaxed text-slate-600 [animation-delay:160ms] sm:text-base">Learn your specification, practise what you remember and understand what to improve next. T Level Management and Administration is open now, with the topics, cards, questions and exam dates that belong to it. Accounting and Finance are separate courses, both coming soon, as are the other T Levels, A Levels, BTEC and V Levels.



            </p>
            <div className="mt-8 flex animate-rise flex-col gap-2.5 [animation-delay:240ms] sm:flex-row">
              <Button asChild className="h-11 rounded-md px-6 text-[0.9375rem] font-semibold">
                <Link to={isAuthenticated ? "/dashboard" : "/qualifications/t-level"}>
                  Explore Management &amp; Administration
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-md border-border bg-card px-6 text-[0.9375rem] font-semibold text-ink hover:bg-secondary">
                
                <Link to="/how-it-works">How it works</Link>
              </Button>
            </div>

            <FestivePals className="mt-7 animate-rise [animation-delay:300ms]" />

            <dl className="mt-8 grid gap-px border-t border-border pt-5 sm:grid-cols-3 lg:mt-10">
              {FACTS.map((fact) =>
              <div key={fact.value} className="pr-4">
                  <dt className="text-[0.8125rem] font-semibold text-ink">{fact.value}</dt>
                  <dd className="mt-0.5 text-[11.5px] leading-snug text-slate-500">{fact.label}</dd>
                </div>
              )}
            </dl>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-lg border border-border bg-card p-2 shadow-[0_30px_60px_-40px_rgba(33,31,24,0.45)]">
            
            <div className="flex items-center justify-between px-1.5 pb-2 pt-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Student dashboard</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Preview</span>
            </div>
            <DashboardPreview />
          </motion.div>
        </div>

      </section>

      <HeroMarquee />

      {/* Try a question */}
      <section className="stage grid gap-8 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14 lg:py-16">
        <Reveal>
          <p className="label-meta">Feel it first</p>
          <h2 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            Answer one question. That is the whole idea.
          </h2>
          <p className="mt-3 max-w-md text-[0.875rem] leading-relaxed text-slate-600">
            Every topic asks you to produce an answer before it shows you one, then tells you which marks you earned and
            which you lost. Try a real question here — no account needed.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <QuickQuiz />
        </Reveal>
      </section>

      {/* Qualification availability */}
      <section className="border-b border-border bg-surface">
        <div className="stage py-8 lg:py-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="label-meta">Qualification availability</p>
            <Link
              to="/qualifications/t-level"
              className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ink hover:underline">
              All T Levels
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
            <div className="bg-card p-5">
              <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-mastery">
                <span className="h-2 w-2 rounded-full bg-mastery" aria-hidden="true" />
                Available now
              </p>
              <p className="mt-2.5 text-[1rem] font-semibold leading-snug text-ink">
                T Level Management and Administration
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.08em] text-slate-500">
                City &amp; Guilds · 8715
              </p>
              <Link
                to={isAuthenticated ? "/dashboard" : "/register"}
                className="mt-3.5 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ink underline decoration-primary decoration-2 underline-offset-4 hover:decoration-ink">
                {isAuthenticated ? "Go to your dashboard" : "Create an account"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {[
              {
                name: "T Level Accounting",
                meta: "Pearson · 610/0007/9",
                note: "A separate qualification with its own specification. Not open for enrolment in the beta.",
              },
              {
                name: "T Level Finance",
                meta: "Qualification details being verified",
                note: "A separate qualification from Accounting. Not open for enrolment in the beta.",
              },
            ].map((course) => (
              <div key={course.name} className="bg-card/50 p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-500">Coming soon</p>
                <p className="mt-2.5 text-[0.9375rem] font-semibold leading-snug text-ink">{course.name}</p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.08em] text-slate-500">{course.meta}</p>
                <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-600">{course.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll story: pinned on desktop, a plain stacked section on mobile */}
      <ScrollStory />

      {/* Qualifications */}
      <section className="defer-render stage py-12 lg:py-20">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="label-meta">Qualifications</p>
              <h2 className="mt-3 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
                Four qualification types. One account.
              </h2>
            </div>
            <p className="max-w-xl self-end text-[0.875rem] leading-relaxed text-slate-600">
              Study one qualification or several. Each specification stays separate, so the content you see always matches
              the course you are actually sitting — including when you mix A Levels with a T Level or a BTEC.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-border">
          {QUALIFICATIONS.map((q, i) =>
          <motion.div
            key={q.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, delay: i * 0.06 }}>
            
              <Link
              to={q.to}
              className="group grid gap-2 border-b border-border py-6 transition-colors hover:bg-card md:grid-cols-[0.9fr_1.8fr_auto] md:items-center md:gap-10">
              
                <div>
                  <p className="font-display text-[1.3rem] font-semibold tracking-[-0.01em] text-ink">{q.name}</p>
                  <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-slate-500">{q.meta}</p>
                </div>
                <p className="max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">{q.detail}</p>
                <span
                className={`flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] md:justify-self-end ${
                q.tone === "open" ? "text-mastery" : "text-slate-600"}`
                }>
                
                  {q.status}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* Features */}
      <HomeFeatures />

      {/* Science */}
      <section className="defer-render stage pb-12 lg:pb-16">
        <LiveDiagramStrip variant="home" className="mb-4" />
        <DiagramStrip />
      </section>

      <ScienceSection />

      {/* Mixed qualifications */}
      <section className="defer-render bg-ink">
        <div className="stage grid gap-8 py-12 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-20">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">Mixed qualifications</p>
            <h2 className="mt-4 font-display text-[clamp(1.65rem,2.8vw,2.3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              A Levels, a BTEC and a T Level, side by side
            </h2>
            <p className="mt-4 max-w-xl text-[0.875rem] leading-relaxed text-slate-300">
              Plenty of students mix qualifications — two A Levels and a BTEC, or a T Level with an A Level. Most revision
              sites make you choose one type. Here each qualification keeps its own structure, content and exam dates, and
              they all appear in the same dashboard.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
              "One dashboard for every subject, whichever qualification it belongs to.",
              "Separate topic structures — T Level core content is never squeezed into an A Level layout.",
              "Exam countdowns per paper, per board, per series."].
              map((item) =>
              <li key={item} className="flex gap-3 text-[0.8125rem] leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden="true" />
                  {item}
                </li>
              )}
            </ul>
            <Button asChild className="mt-8 h-11 rounded-md px-6 font-semibold">
              <Link to="/register">
                Build your combination
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>

          <Reveal delay={0.12} className="border border-white/15">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Example account</p>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">3 qualifications</span>
            </div>
            {MIX.map((m) =>
            <div key={m.label} className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-[0.8125rem] font-semibold text-white">{m.label}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{m.code}</p>
                </div>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">Enrolled</span>
              </div>
            )}
            <div className="grid grid-cols-3">
              {MIX_STATS.map((s) =>
              <div key={s.label} className="border-r border-white/10 px-4 py-3 last:border-r-0">
                  <p className="font-display text-lg font-semibold text-white">{s.value}</p>
                  <p className="text-[10px] leading-tight text-slate-400">{s.label}</p>
                </div>
              )}
            </div>
            <p className="border-t border-white/10 px-4 py-3 text-[10.5px] leading-relaxed text-slate-400">
              Example account, shown for illustration: only T Level Management and Administration is open in the beta.
              Coverage figures describe study, not predicted grades.
            </p>
          </Reveal>
        </div>
      </section>

      {/* BTEC next */}
      <section className="defer-render stage py-10 lg:py-14">
        <Reveal>
          <div className="grid gap-6 border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex items-start gap-4">
              <BookOpenCheck className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
              <div>
                <h2 className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">
                  BTEC is being written now
                </h2>
                <p className="mt-1.5 max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">
                  BTEC Nationals and Tech Awards join the catalogue next, using the same structure: specification-level
                  topics, guided lessons, spaced cards and interleaved practice. Until a unit is finished it is labelled
                  coming soon rather than filled with placeholder content.
                </p>
              </div>
            </div>
            <Link
              to="/qualifications/btec"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md border border-border bg-background px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary">
              
              See what is planned
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Quick answers */}
      <QuickAnswers />

      {/* Schools */}
      <section className="stage py-12">
        <Reveal>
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
        </Reveal>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-surface">
        <div className="stage grid gap-6 py-10 sm:grid-cols-3">
          {[
          {
            icon: CalendarClock,
            title: "No invented dates",
            body: "A paper shows a date only once the awarding organisation has published it."
          },
          {
            icon: MessageSquare,
            title: "Answers marked honestly",
            body: "Marks come from the points your answer made — never a percentage of recognition."
          },
          {
            icon: ShieldCheck,
            title: "Private by default",
            body: "Your notes, answers and progress are visible only to you. Leaderboards are opt-in."
          }].
          map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex gap-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <div>
                    <p className="text-[0.875rem] font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                  </div>
                </div>
              </Reveal>);

          })}
        </div>
      </section>

      {/* CTA */}
      <section className="defer-render bg-ink">
        <div className="stage flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center lg:py-14">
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
              className="h-11 rounded-md border-white/25 bg-transparent px-6 font-semibold text-white hover:bg-white/10 hover:text-white">
              
              <Link to="/qualifications">Browse the catalogue</Link>
            </Button>
          </div>
        </div>
      </section>
    </>);

}