import { asItems, addDaysISO, LEVEL_BONUS, todayISO, XP_PER_LEVEL } from "@/lib/study";

/**
 * Awards XP on the server, for one piece of work the server has already judged.
 *
 * The amount is decided by the caller from the verified result — a correct
 * check, a marked answer — never taken from the browser. StudentProfile now
 * refuses student writes to `xp` and `streak_count` at the entity level, so this
 * is the only way either field moves.
 */
export async function grantXp(service, userId, xp) {
  if (!userId || !xp) return null;

  const page = await service.entities.StudentProfile.filter({ user_id: userId }, { limit: 1 });
  const profile = asItems(page)[0];
  if (!profile?.id) return null;

  const today = todayISO();
  let streak = profile.streak_count || 0;

  if (profile.last_study_date !== today) {
    streak = profile.last_study_date === addDaysISO(-1) ? streak + 1 : 1;
  }

  // Crossing a level pays a 100 XP bonus on top, so progress always feels like it lands.
  const before = profile.xp || 0;
  const levelsGained = Math.floor((before + xp) / XP_PER_LEVEL) - Math.floor(before / XP_PER_LEVEL);
  const bonus = levelsGained > 0 ? levelsGained * LEVEL_BONUS : 0;

  await service.entities.StudentProfile.update(profile.id, {
    xp: before + xp + bonus,
    streak_count: streak,
    last_study_date: today,
  });

  return { xp: xp + bonus, streak, levelledUp: levelsGained > 0, bonus };
}