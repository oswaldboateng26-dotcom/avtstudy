/**
 * Who appears on a leaderboard.
 *
 * Privacy is opt-in, not opt-out: a student is listed only when they have
 * explicitly turned it on. The old behaviour treated a missing or unset value
 * as consent, which put every new student's first name and school in front of
 * their peers without them choosing it.
 *
 * Kept as a pure function so the rule is tested directly rather than inferred
 * from the leaderboard handler.
 */
export function isLeaderboardVisible(profile) {
  return profile?.leaderboard_opt_in === true;
}

/**
 * How a student is named on a leaderboard: first name and the initial of their
 * surname only. Never a full surname, never an email.
 */
export function leaderboardName(profile) {
  const first = String(profile?.first_name || "").trim();
  const last = String(profile?.last_name || "").trim();
  const initial = last ? `${last.slice(0, 1).toUpperCase()}.` : "";
  return [first, initial].filter(Boolean).join(" ") || "Student";
}

/**
 * The only profile fields a leaderboard row carries.
 *
 * Named one by one rather than spread, so a field added to the profile later
 * (an email, a country, a daily target) cannot reach another student's browser
 * by default. `user_id` is included solely so the browser can mark its own row.
 */
export function toLeaderboardRow(profile) {
  return {
    id: profile?.id,
    user_id: profile?.user_id,
    name: leaderboardName(profile),
    school: profile?.school || "",
    year: profile?.study_year || "",
    xp: profile?.xp || 0,
    streak: profile?.streak_count || 0,
    avatar_url: profile?.avatar_url || "",
  };
}