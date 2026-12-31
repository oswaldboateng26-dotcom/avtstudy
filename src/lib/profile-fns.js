import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { asItems } from "@/lib/study";

/**
 * Saving a student's own profile.
 *
 * The profile entity no longer accepts student writes to `xp` or `streak_count`,
 * and it accepts no student writes at all except its own creation, so every
 * profile edit goes through here. Only the fields named below can be changed:
 * XP, the streak and the owning user id are not among them.
 */
const ProfileFields = z.object({
  first_name: z.string().max(60).optional(),
  last_name: z.string().max(60).optional(),
  avatar_url: z.string().max(600).optional(),
  country: z.string().max(60).optional(),
  study_year: z.string().max(40).optional(),
  school: z.string().max(120).optional(),
  daily_minutes: z.number().int().min(5).max(600).optional(),
  onboarding_complete: z.boolean().optional(),
  leaderboard_opt_in: z.boolean().optional(),
  achievements_visible: z.boolean().optional(),
  text_scale: z.enum(["default", "large"]).optional(),
});

export const saveMyProfile = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(ProfileFields)
  .handler(async ({ data, context }) => {
    const service = context.getBase44().asServiceRole;

    const page = await service.entities.StudentProfile.filter(
      { user_id: context.user.id },
      { limit: 1 },
    );
    const profile = asItems(page)[0];
    if (!profile?.id) throw Object.assign(new Error("Your student profile has not been created yet."), { status: 404 });

    const patch = {};
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined) patch[key] = value;
    }

    const saved = await service.entities.StudentProfile.update(profile.id, patch);
    return { ok: true, profile: saved };
  });