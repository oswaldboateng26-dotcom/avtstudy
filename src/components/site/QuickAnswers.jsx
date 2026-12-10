import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const QUESTIONS = [
  {
    q: "Which qualifications can I actually use today?",
    a: "One course is open now: T Level Management and Administration (City & Guilds 8715). T Level Accounting and T Level Finance are separate qualifications and both are coming soon, as are the other T Levels, the A Levels, BTEC and the V Levels. Everything unavailable is in the catalogue and clearly labelled coming soon — we would rather show you an honest status than a page that pretends to be ready.",
  },
  {
    q: "Do I need a school email address?",
    a: "No. Any email address works, and the platform is used independently of your school or college. If you are under 16, use it with a parent or guardian's agreement.",
  },
  {
    q: "Is this the same as past papers?",
    a: "No. We never reproduce past papers or mark schemes — we link to the awarding organisation's own papers. The questions on the platform are written against the specification reference, and exam-style answers are marked against mark points, so you get a real mark rather than a percentage of recognition.",
  },
  {
    q: "How does spaced repetition actually work here?",
    a: "Every flashcard you rate sets its next review date. Cards you find hard come back in a day or two; cards you know move further out. Topics you have not touched recently also rise back up the plan, so nothing you learned in September is left unvisited until May.",
  },
  {
    q: "What is interleaving, and why does it matter?",
    a: "Interleaving means mixing topics and question types in one practice session instead of drilling a single topic for an hour. It feels harder — and that is the point: exam papers do not tell you which topic a question belongs to, so practising the switch is part of the skill.",
  },
  {
    q: "Do you predict my grade?",
    a: "Never. Progress shows the coverage of your specification, your accuracy, and how many cards you have reviewed. Those are facts about your study. A predicted grade would be a guess dressed up as data.",
  },
  {
    q: "Is my work private?",
    a: "Your notes, answers, flashcard history and progress are visible only to you. Leaderboards are off by default, and turning one on shares your study activity — never your notes or answers.",
  },
];

export default function QuickAnswers() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="stage grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
        <div>
          <p className="label-meta">Quick answers</p>
          <h2 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            The questions students ask before signing up
          </h2>
          <p className="mt-4 max-w-sm text-[0.875rem] leading-relaxed text-slate-600">
            Short, direct answers. If yours is not here, the help centre covers the rest — or send us a message and a person
            will reply.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/info/help"
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-card px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
            >
              Help centre
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/info/contact"
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-card px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary"
            >
              Ask us directly
            </Link>
          </div>
        </div>

        <Accordion type="single" collapsible className="border-t border-border">
          {QUESTIONS.map((item, i) => (
            <AccordionItem key={item.q} value={`q-${i}`} className="border-b border-border">
              <AccordionTrigger className="py-4 text-left text-[0.9375rem] font-semibold text-ink hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-[0.8125rem] leading-relaxed text-slate-600">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}