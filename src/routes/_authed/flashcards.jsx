import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Layers, Loader2, Plus, Trash2, X } from "lucide-react";
import { CardsSkeleton } from "@/components/app/Skeletons";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems, todayISO } from "@/lib/study";
import { filterBySpecialism } from "@/lib/specialisms";
import { buildQueue, recordReview } from "@/lib/practice";
import { logStudy } from "@/lib/session";
import { awardCardXp } from "@/lib/xp-fns";
import { useActivityTimer } from "@/lib/timer";
import { getFlashcards } from "@/lib/card-fns";
import FlashcardRunner from "@/components/app/FlashcardRunner";
import DeckSummary from "@/components/app/DeckSummary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/_authed/flashcards")({
  validateSearch: (search) => ({
    enrolment: search.enrolment || undefined,
    topic: search.topic || undefined,
  }),
  component: FlashcardsPage,
});

function FlashcardsPage() {
  const search = Route.useSearch();
  const { user } = useAuth();
  const { profile, enrolments } = useStudy();
  const queryClient = useQueryClient();
  const timer = useActivityTimer();
  const sessionLogged = useRef(false);
  const fetchCards = useServerFn(getFlashcards);

  const [enrolmentId, setEnrolmentId] = useState(search.enrolment || "");
  const [topicId, setTopicId] = useState(search.topic || "");
  const [reviews, setReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ front: "", back: "", topicId: "" });
  const [saving, setSaving] = useState(false);
  // Holds this sitting's tallies once every card has been rated; null while the
  // deck is still in progress.
  const [summary, setSummary] = useState(null);

  const activeEnrolment = enrolments.find((e) => e.id === enrolmentId) || enrolments[0];
  const specIds = enrolmentId ? [activeEnrolment?.specification_id].filter(Boolean) : enrolments.map((e) => e.specification_id);
  const specKey = specIds.join(",");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["flashcard-deck", user?.id, specKey, topicId],
    enabled: !!user && specIds.length > 0,
    queryFn: async () => {
      const [cardResult, reviewPage, topicPage, specPage] = await Promise.all([
        // Curriculum cards come from the server, which withholds any that belong
        // to an unpublished topic.
        fetchCards({ data: { specificationIds: specIds, topicId: topicId || undefined } }).then(
          (result) => result.cards,
        ),
        base44.entities.CardReview.filter({ user_id: user.id }, { limit: 500 }),
        base44.entities.Topic.filter({ specification_id: { $in: specIds }, status: "published" }, { sort: "sort_order", limit: 300 }),
        base44.entities.Specification.filter({ id: { $in: specIds } }, { limit: 40 }),
      ]);
      return {
        cards: cardResult,
        reviews: asItems(reviewPage),
        topics: asItems(topicPage),
        specs: asItems(specPage),
      };
    },
  });

  useEffect(() => {
    if (data) setReviews(data.reviews);
  }, [data]);

  // A different deck starts a different sitting, so the previous summary is gone.
  useEffect(() => {
    setSummary(null);
  }, [enrolmentId, topicId]);

  const topics = filterBySpecialism(data?.topics || [], data?.specs || [], enrolments);
  const visibleTopicIds = new Set(topics.map((t) => t.id));
  const cards = (data?.cards || []).filter((c) => visibleTopicIds.has(c.topic_id));
  const queue = useMemo(() => buildQueue(cards, reviews), [cards, reviews]);
  const myCards = cards.filter((c) => c.is_custom);
  const reviewedToday = reviews.filter((r) => (r.last_reviewed || "").slice(0, 10) === todayISO()).length;

  const onRate = async (card, rating) => {
    const prev = reviews.find((r) => r.flashcard_id === card.id);
    const next = await recordReview({
      userId: user.id,
      card,
      rating,
      prev,
      enrolmentId: activeEnrolment?.id,
      topicId: card.topic_id,
    });
    setReviews((list) => [...list.filter((r) => r.flashcard_id !== card.id), { ...(prev || {}), flashcard_id: card.id, due_date: next.due_date, rating }]);
    queryClient.invalidateQueries({ queryKey: ["dashboard"] });

    // Each card earns XP on its own rating — 10 for knowing it, 5 for needing it
    // again — and that is also what keeps the streak alive.
    if (user) await awardCardXp({ data: { known: rating === "good" || rating === "easy" } });

    // One study session per deck visit, timed from when the deck opened, so the
    // minutes recorded are the minutes actually spent here.
    if (!sessionLogged.current && user) {
      sessionLogged.current = true;
      await logStudy({
        userId: user.id,
        profile,
        enrolment: activeEnrolment,
        topic: { id: card.topic_id },
        activity: "flashcards",
        minutes: timer.stop(),
      });
      queryClient.invalidateQueries({ queryKey: ["study"] });
    }
  };

  const addCard = async () => {
    if (!form.front.trim() || !form.back.trim() || !activeEnrolment) return;
    setSaving(true);
    try {
      const topic = topics.find((t) => t.id === form.topicId);
      await base44.entities.Flashcard.create({
        specification_id: activeEnrolment.specification_id,
        topic_id: form.topicId || "",
        topic_title: topic?.title || "",
        front: form.front.trim(),
        back: form.back.trim(),
        difficulty: "medium",
        spec_ref: topic?.spec_ref || "",
        is_custom: true,
      });
      setForm({ front: "", back: "", topicId: form.topicId });
      setShowForm(false);
      await refetch();
    } finally {
      setSaving(false);
    }
  };

  const deleteCard = async (id) => {
    await base44.entities.Flashcard.delete(id);
    await refetch();
  };

  if (!enrolments.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <Layers className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">Add a subject first</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">Flashcards are tied to your specifications.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold text-slate-900">Flashcards</h1>
          <p className="mt-1 text-[0.875rem] text-slate-600">
            Retrieve before you reveal. Your ratings decide when each card comes back.
          </p>
        </div>
        <Button onClick={() => setShowForm((v) => !v)} variant="outline" className="h-10 rounded-full">
          {showForm ? <X className="mr-1.5 h-4 w-4" aria-hidden="true" /> : <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />}
          {showForm ? "Close" : "Add your own card"}
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="label-meta">Subject</span>
          <select
            value={activeEnrolment?.id || ""}
            onChange={(e) => {
              setEnrolmentId(e.target.value);
              setTopicId("");
            }}
            className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {enrolments.map((e) => (
              <option key={e.id} value={e.id}>
                {e.subject_name} — {e.awarding_body}
                {e.spec_code ? ` ${e.spec_code}` : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="label-meta">Topic</span>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">All topics</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-[0.9375rem] font-semibold text-slate-900">New card</h2>
          <div className="mt-3 grid gap-3">
            <div>
              <Label htmlFor="card-topic">Topic</Label>
              <select
                id="card-topic"
                value={form.topicId}
                onChange={(e) => setForm({ ...form, topicId: e.target.value })}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Choose a topic</option>
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="card-front">Front (question)</Label>
              <Input id="card-front" value={form.front} onChange={(e) => setForm({ ...form, front: e.target.value })} className="mt-1.5 h-11" />
            </div>
            <div>
              <Label htmlFor="card-back">Back (answer)</Label>
              <Textarea id="card-back" value={form.back} onChange={(e) => setForm({ ...form, back: e.target.value })} className="mt-1.5" />
            </div>
            <div className="flex justify-end">
              <Button onClick={addCard} disabled={saving || !form.front.trim() || !form.back.trim() || !form.topicId} className="h-10 rounded-full px-5">
                {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
                Add card
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {isLoading ? (
            <CardsSkeleton />
          ) : summary ? (
            <DeckSummary
              tallies={summary}
              onBack={() => setSummary(null)}
              enrolmentId={activeEnrolment?.id}
              topicId={topicId}
            />
          ) : (
            <FlashcardRunner
              key={specKey + topicId}
              cards={queue}
              onRate={onRate}
              onFinished={setSummary}
            />
          )}
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="label-meta">Today</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-display text-xl font-semibold text-slate-900">{queue.length}</p>
                <p className="text-[11px] text-slate-500">cards due</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-display text-xl font-semibold text-slate-900">{reviewedToday}</p>
                <p className="text-[11px] text-slate-500">reviewed today</p>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
              Cards you rate <strong>Again</strong> come back today. <strong>Good</strong> and <strong>Easy</strong> push the next review
              further out.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="label-meta">Your own cards ({myCards.length})</p>
            {myCards.length ? (
              <ul className="mt-2 space-y-1.5">
                {myCards.map((c) => (
                  <li key={c.id} className="flex items-start justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-[0.8125rem] font-medium text-slate-800">{c.front}</p>
                      <p className="truncate text-[11px] text-slate-500">{c.topic_title || "No topic"}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCard(c.id)}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-600"
                      aria-label={`Delete card ${c.front}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[0.8125rem] text-slate-500">You have not written any cards yet.</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}