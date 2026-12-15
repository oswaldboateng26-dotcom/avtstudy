import { Link } from "@tanstack/react-router";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMPTY = { again: 0, hard: 0, good: 0, easy: 0 };

/**
 * What this sitting just did, taken from the ratings the student gave in it —
 * never lifetime totals.
 *
 * "Recalled" is Good plus Easy; "coming back" is Hard plus Again, which are the
 * two the scheduler pushes out least far. The wording claims nothing more than
 * that, and repeats the rule the deck already states beside it: cards rated
 * Again return today, Good and Easy move further out.
 */
export default function DeckSummary({ tallies = EMPTY, onBack, enrolmentId, topicId }) {
  const reviewed = tallies.again + tallies.hard + tallies.good + tallies.easy;
  const recalled = tallies.good + tallies.easy;
  const toReview = tallies.again + tallies.hard;

  const message =
    toReview === 0
      ? "Every card came back to you. Those now sit further out before they are due again."
      : recalled === 0
        ? "None came back easily this time, which is useful to know. These cards are already scheduled to return sooner — rereading the topic first will help more than repeating the deck."
        : "The cards you could not recall are scheduled to come back sooner than the ones you knew.";

  return (
    <section
      role="status"
      aria-labelledby="deck-finished"
      className="rounded-2xl border border-slate-200 bg-white p-6"
    >
      <p className="label-meta">Deck finished</p>
      <h2 id="deck-finished" className="mt-2 font-display text-3xl font-semibold text-slate-900">
        {reviewed}
        <span className="ml-2 text-[0.9375rem] font-semibold text-slate-500">
          card{reviewed === 1 ? "" : "s"} reviewed
        </span>
      </h2>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="flex items-center gap-1 font-display text-xl font-semibold text-slate-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            {recalled}
          </p>
          <p className="text-[11px] text-slate-500">recalled</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="flex items-center gap-1 font-display text-xl font-semibold text-slate-900">
            <RotateCcw className="h-4 w-4 text-amber-600" aria-hidden="true" />
            {toReview}
          </p>
          <p className="text-[11px] text-slate-500">coming back</p>
        </div>
      </div>

      <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-600">{message}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={onBack} className="h-10 rounded-full px-5">
          Back to the deck
        </Button>
        <Button asChild variant="outline" className="h-10 rounded-full px-5">
          <Link to="/practice" search={{ enrolment: enrolmentId, topic: topicId || undefined }}>
            Practise questions
          </Link>
        </Button>
      </div>
    </section>
  );
}