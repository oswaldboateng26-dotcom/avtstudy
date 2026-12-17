import { CHECK_LIMIT_PER_HOUR, MARK_LIMIT_PER_HOUR, isOverLimit } from "@/lib/questionLogic";

/**
 * Counts this student's recent calls and records a new one.
 *
 * A server function keeps no state between requests, so the count has to live
 * in the database: without it a script could loop an endpoint and walk a whole
 * bank of answers. Marking is capped far lower than a lookup because each mark
 * spends AI credits.
 *
 * Shared by the question and lesson endpoints, so a student cannot sidestep one
 * limit by moving to the other — both draw on the same hourly budget.
 */
export async function recordCall(service, userId, kind) {
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const [total, marks] = await Promise.all([
    service.entities.MarkEvent.count({ user_id: userId, created_date: { $gte: since } }),
    kind === "mark"
      ? service.entities.MarkEvent.count({ user_id: userId, kind: "mark", created_date: { $gte: since } })
      : Promise.resolve(0),
  ]);

  if (isOverLimit(total, CHECK_LIMIT_PER_HOUR)) return false;
  if (kind === "mark" && isOverLimit(marks, MARK_LIMIT_PER_HOUR)) return false;

  await service.entities.MarkEvent.create({ user_id: userId, kind });
  return true;
}