import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpenCheck,
  Brain,
  CalendarClock,
  CalendarRange,
  ClipboardCheck,
  FileText,
  Flame,
  Layers,
  LineChart,
  MessageSquare,
  Repeat,
  ShieldCheck,
  Timer,
  Users,
} from "lucide-react";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/_site/features")({
  head: () => ({
    meta: [
      { title: "Features — lessons, spaced repetition, interleaved practice and exam prep | AVT Study" },
      {
        name: "description",
        content:
          "Specification-aligned lessons, active recall flashcards with spaced repetition, interleaved multiple-choice practice, marked exam-style answers, official past papers, per-paper countdowns and a week planner.",
      },
    ],
  }),
  component: FeaturesPage,
});

const GROUPS = [
  {
    title: "Learning",
    lede: "Retrieval, not rereading. Every tool here makes you produce an answer before it shows you one.",
    items: [
      {
        icon: BookOpenCheck,
        title: "Specification-aligned lessons",
        body: "Understand, example, practise, check. Every topic keeps its official title and section reference, so you always know where you are in the specification.",
      },
      {
        icon: Brain,
        title: "Active recall flashcards",
        body: "Reveal only after you have tried to remember. Rate how it felt and the schedule decides when the card returns.",
      },
      {
        icon: Repeat,
        title: "Spaced repetition",
        body: "Reviews are scheduled from your own performance, not a fixed timetable. Cards you find hard come back in a day or two; cards you know move weeks out.",
      },
      {
        icon: Layers,
        title: "Interleaved practice",
        body: "Ten multiple-choice questions drawn across the topics you have studied, so you rehearse choosing the right method — the thing an exam paper actually tests.",
      },
      {
        icon: ClipboardCheck,
        title: "Marked written answers",
        body: "Extended answers are marked against the points a strong answer needs, with the marks earned, the points missed and one thing to fix next time.",
      },
      {
        icon: MessageSquare,
        title: "Study assistant",
        body: "Ask for a simpler explanation, a worked example or a test. It answers within your subject and topic, and says when it is unsure.",
      },
    ],
  },
  {
    title: "Exam preparation",
    lede: "The end of the course, taken seriously: real papers, real marks, real dates.",
    items: [
      {
        icon: CalendarClock,
        title: "Paper-specific exam dates",
        body: "Each paper in each series has its own entry. Confirmed, provisional and not-yet-published are clearly distinguished — we never estimate a date.",
      },
      {
        icon: FileText,
        title: "Official past papers",
        body: "Links straight to the awarding organisation's own papers and mark schemes. We never reproduce them, so you are always reading the real thing.",
      },
      {
        icon: ClipboardCheck,
        title: "Marked mock papers",
        body: "Sit a paper end to end and get a final mark for the whole paper, plus every point you lost — not just a percentage.",
      },
      {
        icon: LineChart,
        title: "Progress that means something",
        body: "Coverage, accuracy and cards reviewed. Never a predicted grade, because that would be a guess wearing a number.",
      },
    ],
  },
  {
    title: "Planning and habit",
    lede: "What is coming, when it is, and what to do today.",
    items: [
      {
        icon: CalendarRange,
        title: "A week planner you control",
        body: "Suggestions appear in the week grid based on what you have not touched; you decide what goes in and when.",
      },
      {
        icon: Timer,
        title: "Real study minutes",
        body: "Time is measured from the session you actually did, so your weekly total is a fact rather than an estimate.",
      },
      {
        icon: Flame,
        title: "Streaks and achievements",
        body: "Earned for revision you actually completed: sessions logged, cards reviewed, questions answered. Off switch included.",
      },
      {
        icon: Users,
        title: "Leaderboards, optional",
        body: "Off by default. If you turn it on, you appear with your study activity — never your notes or your answers.",
      },
    ],
  },
];

const TRUST = [
  {
    icon: ShieldCheck,
    title: "Private by default",
    body: "No public profiles, no messages between students, no image uploads. Your notes and answers are visible only to you.",
  },
  {
    icon: BookOpenCheck,
    title: "Labelled, not faked",
    body: "A topic that is still being written says so. A paper without a published date says so. Nothing is padded out.",
  },
];

function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="The tools that make revision active"
        body="Reading notes is the easy part. These are the tools that make you retrieve, apply and check your understanding — and then show you what to do next."
      >
        <Link
          to="/register"
          className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-[0.875rem] font-semibold text-ink hover:bg-primary/90"
        >
          Create your account
        </Link>
      </PageHero>

      {GROUPS.map((group, index) => (
        <section key={group.title} className={index % 2 === 1 ? "border-y border-border bg-surface" : ""}>
          <div className="stage py-14 lg:py-16">
            <Reveal>
              <SectionHead label={`0${index + 1} · ${group.title}`} title={group.title} lede={group.lede} />
            </Reveal>
            <div className="mt-10 grid gap-x-10 md:grid-cols-2">
              {group.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={i * 0.05}>
                    <div className="group flex h-full gap-3.5 border-t border-slate-300 py-5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary transition-colors group-hover:bg-primary">
                        <Icon className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                        <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="stage py-14 lg:py-16">
        <div className="grid gap-8 border border-border bg-card p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:gap-10">
          <MessageSquare className="h-6 w-6 text-slate-400" aria-hidden="true" />
          <div>
            <h2 className="font-display text-[1.25rem] font-semibold tracking-[-0.01em] text-ink">
              The study assistant, scoped to your course
            </h2>
            <p className="mt-2 max-w-3xl text-[0.875rem] leading-relaxed text-slate-600">
              It answers within the subject, specification and topic you have open. Ask for a simpler explanation, a worked
              example, or a test. It is instructed to say when it is unsure rather than invent a specification requirement, and
              it never claims to give an official mark. Conversations are private to your account.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {TRUST.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex h-full items-start gap-3 rounded-md border border-border bg-surface p-4">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <div>
                    <p className="text-[0.875rem] font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-ink">
        <div className="stage flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              Ready to start with your own specification?
            </h2>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-slate-300">
              Add your subjects and your dashboard is built around them in under a minute. BTEC units are next in the queue.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Link
              to="/register"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-[0.875rem] font-semibold text-ink hover:bg-primary/90"
            >
              Start revising
            </Link>
            <Link
              to="/login"
              className="inline-flex h-11 items-center justify-center rounded-md border border-white/25 px-6 text-[0.875rem] font-semibold text-white hover:bg-white/10"
            >
              Log in
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}