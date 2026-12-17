import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { verifyTurnstile } from "@/lib/turnstile.server";

const Input = z.object({
  email: z.string().trim().email().max(200),
  // The page sends the subject the visitor chose, or the catch-all label.
  qualificationName: z.string().trim().max(120).optional(),
  // Turnstile token, sent only when the challenge is configured.
  turnstileToken: z.string().max(2048).optional(),
});

/**
 * Records a V Level interest registration.
 *
 * The form is public, so the record is written here rather than from the
 * browser: the entity itself is admin-only, which means a script cannot post
 * arbitrary rows into it. A repeat from the same address is treated as success
 * and writes nothing, so a double tap or a retry never creates a second row,
 * and the hourly caps stop one source filling the table.
 *
 * Because this writes with the service role while being callable by anyone, the
 * caller must also pass the same bot challenge the enquiry form uses. The check
 * runs before any database read, so a script cannot probe which addresses are
 * already on the list by watching which submissions come back as existing.
 */
export const registerVLevelInterest = createServerFn({ method: "POST" })
  .validator(Input)
  .handler(async ({ data, context }) => {
    if (!(await verifyTurnstile(data.turnstileToken))) return { saved: false };

    const service = context.getBase44().asServiceRole;
    const email = data.email.toLowerCase();
    const qualification_name = data.qualificationName || "All V Levels";

    const existingPage = await service.entities.VLevelInterest.filter(
      { email, qualification_name },
      { limit: 1 },
    );
    const existing = (Array.isArray(existingPage) ? existingPage : existingPage?.items || [])[0];
    if (existing) return { saved: true };

    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const [fromSender, total] = await Promise.all([
      service.entities.VLevelInterest.count({ email, created_date: { $gte: since } }),
      service.entities.VLevelInterest.count({ created_date: { $gte: since } }),
    ]);
    if (fromSender >= 3 || total >= 100) return { saved: false };

    await service.entities.VLevelInterest.create({
      email,
      qualification_name,
      note: "Registered from the V Level page",
    });

    return { saved: true };
  });