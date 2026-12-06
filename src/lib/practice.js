import { base44 } from "@/api/base44Client";
import { addDaysISO, scheduleNext, todayISO } from "@/lib/study";

/** Records a flashcard rating and keeps the topic's review date in step. */
export async function recordReview({ userId, card, rating, prev, enrolmentId, topicId, progress }) {
  const next = scheduleNext(rating, prev || {});

  let row = progress;
  if (row === undefined && topicId) {
    const page = await base44.entities.TopicProgress.filter({ user_id: userId, topic_id: topicId }, { limit: 1 });
    row = (Array.isArray(page) ? page : page.items || [])[0] || null;
  }

  if (prev?.id) {
    await base44.entities.CardReview.update(prev.id, {
      ...next,
      rating,
      last_reviewed: new Date().toISOString(),
      review_count: (prev.review_count || 0) + 1,
    });
  } else {
    await base44.entities.CardReview.create({
      user_id: userId,
      flashcard_id: card.id,
      topic_id: topicId || card.topic_id || "",
      enrolment_id: enrolmentId || "",
      specification_id: card.specification_id || "",
      rating,
      ...next,
      last_reviewed: new Date().toISOString(),
      review_count: 1,
    });
  }

  const patch = {
    cards_reviewed: (row?.cards_reviewed || 0) + 1,
    last_studied: new Date().toISOString(),
    review_due: next.due_date,
  };

  if (row?.id) {
    await base44.entities.TopicProgress.update(row.id, patch);
  } else if (topicId) {
    await base44.entities.TopicProgress.create({
      user_id: userId,
      enrolment_id: enrolmentId || "",
      specification_id: card.specification_id || "",
      topic_id: topicId,
      topic_title: card.topic_title || "",
      status: "learning",
      ...patch,
    });
  }

  return next;
}

/** Records a practice answer and moves the topic status on performance, not page views. */
export async function recordAnswer({ userId, question, correct, enrolmentId, topicId, progress }) {
  const attempted = (progress?.questions_attempted || 0) + 1;
  const correctCount = (progress?.questions_correct || 0) + (correct ? 1 : 0);
  const accuracy = correctCount / attempted;

  let status = progress?.status || "learning";
  if (status === "not_started") status = "learning";
  if (attempted >= 3) {
    if (accuracy >= 0.8) status = attempted >= 6 ? "mastered" : "confident";
    else if (accuracy >= 0.5) status = "learning";
    else status = "needs_practice";
  }

  const patch = {
    questions_attempted: attempted,
    questions_correct: correctCount,
    status,
    last_studied: new Date().toISOString(),
    review_due: addDaysISO(accuracy >= 0.8 ? 5 : 2),
  };

  if (progress?.id) {
    await base44.entities.TopicProgress.update(progress.id, patch);
  } else {
    await base44.entities.TopicProgress.create({
      user_id: userId,
      enrolment_id: enrolmentId || "",
      specification_id: question.specification_id || "",
      topic_id: topicId || question.topic_id || "",
      topic_title: question.topic_title || "",
      ...patch,
    });
  }

  return { status, accuracy: Math.round(accuracy * 100) };
}

/** Cards are due when they have never been reviewed, or their due date has passed. */
export function buildQueue(cards, reviews) {
  const byCard = {};
  reviews.forEach((r) => {
    byCard[r.flashcard_id] = r;
  });
  const today = todayISO();
  return cards
    .filter((c) => {
      const r = byCard[c.id];
      return !r || !r.due_date || r.due_date <= today;
    })
    .sort((a, b) => {
      const ra = byCard[a.id];
      const rb = byCard[b.id];
      if (!ra && !rb) return 0;
      if (!ra) return -1;
      if (!rb) return 1;
      return (ra.due_date || "").localeCompare(rb.due_date || "");
    });
}