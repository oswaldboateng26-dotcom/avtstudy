import { useState } from "react";
import { Eye, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/app/Badges";

const RATINGS = [
  { key: "again", label: "Again", hint: "Could not recall", tone: "border-red-200 bg-red-50 text-red-700 hover:bg-red-100" },
  { key: "hard", label: "Hard", hint: "Took a while", tone: "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100" },
  { key: "good", label: "Good", hint: "Recalled it", tone: "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100" },
  { key: "easy", label: "Easy", hint: "Instant", tone: "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100" },
];

export default function FlashcardRunner({ cards, onRate, onFinished, emptyMessage }) {
  const [revealed, setRevealed] = useState(false);
  // Which cards have been rated in this sitting. The deck loses a card as soon
  // as it is rated, so advancing a position through it slid past the card the
  // student had not seen yet. Tracking identity instead means the card on screen
  // is always the next one genuinely left to do, however the deck shifts.
  const [rated, setRated] = useState(() => new Set());
  // This sitting's ratings, so the completion screen can describe this deck and
  // not the student's history.
  const [tallies, setTallies] = useState({ again: 0, hard: 0, good: 0, easy: 0 });

  const remaining = cards.filter((c) => !rated.has(c.id));
  const card = remaining[0];

  if (!card) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <Sparkles className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">Nothing due right now</p>
        <p className="mx-auto mt-1 max-w-sm text-[0.8125rem] text-slate-600">
          {emptyMessage || "Cards come back when they are due for review. Add your own cards or practise questions instead."}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Card {rated.size + 1} of {rated.size + remaining.length}
        </p>
        <div className="flex items-center gap-1.5">
          {card.spec_ref && <Pill className="bg-slate-100 text-slate-600 ring-slate-200">{card.spec_ref}</Pill>}
          <Pill className="bg-slate-100 text-slate-600 ring-slate-200">{card.difficulty || "medium"}</Pill>
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="label-meta">{card.topic_title}</p>
        <p className="mt-3 text-[1.125rem] font-semibold leading-snug text-slate-900 sm:text-[1.25rem]">{card.front}</p>

        {revealed ? (
          <div className="mt-5 border-t border-slate-200 pt-5">
            <p className="label-meta">Answer</p>
            <p className="mt-2 whitespace-pre-line text-[0.9375rem] leading-relaxed text-slate-700">{card.back}</p>
          </div>
        ) : (
          <p className="mt-5 text-[0.8125rem] text-slate-500">
            Try to recall the answer before revealing it — retrieving it is what makes it stick.
          </p>
        )}
      </div>

      {!revealed ? (
        <Button onClick={() => setRevealed(true)} className="mt-4 h-11 w-full rounded-full" size="lg">
          <Eye className="mr-1.5 h-4 w-4" aria-hidden="true" />
          Reveal answer
        </Button>
      ) : (
        <div className="mt-4">
          <p className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">How well did you know it?</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {RATINGS.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => {
                  onRate && onRate(card, r.key);
                  setRevealed(false);
                  const next = { ...tallies, [r.key]: tallies[r.key] + 1 };
                  setTallies(next);
                  setRated((prev) => new Set(prev).add(card.id));
                  // Fires once, on the last card: the deck is then empty, so no
                  // further rating can reach this branch.
                  if (remaining.length === 1) onFinished && onFinished(next);
                }}
                className={"min-h-[44px] rounded-xl border px-3 py-2.5 text-left transition-colors " + r.tone}
              >
                <span className="block text-[0.8125rem] font-semibold">{r.label}</span>
                <span className="block text-[11.5px] opacity-90">{r.hint}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}