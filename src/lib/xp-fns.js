import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { xpForResult } from "@/lib/study";
import { recordCall } from "@/lib/rateLimit.server";
import { grantXp } from "@/lib/xp.server";

/**
 * XP for one flashcard review.
 *
 * A card review is not marked by the server (the student rates their own
 * recall), so the award is a fixed amount per review and draws on the same
 * hourly budget as every other check — a loop cannot turn it into unlimited XP.
 */
export const awardCardXp = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ known: z.boolean() }))
  .handler(async ({ data, context }) => {
    const service = context.getBase44().asServiceRole;

    if (!(await recordCall(service, context.user.id, "check"))) {
      throw Object.assign(new Error("You have reviewed a lot of cards in the last hour. Take a short break."), { status: 429 });
    }

    return { award: await grantXp(service, context.user.id, xpForResult(data.known)) };
  });