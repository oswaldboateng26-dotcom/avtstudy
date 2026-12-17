import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { asItems } from "@/lib/study";
import {
  isAdmin,
  normaliseProvisionInput,
  postLoginOutcome,
  provisionProblems,
  settingsProblems,
  teacherAccess,
} from "@/lib/teacherAccess";

/**
 * Teacher account infrastructure.
 *
 * Every handler here is a public endpoint that anyone can call with any input, so
 * each one verifies the caller itself:
 *
 * - `requireUser` rejects anonymous callers and sets `context.user`.
 * - Administrator-only operations re-check `role === "admin"` in the handler. The
 *   role check is never left to the screen.
 * - Where a teacher's own record is written, the handler confirms the record
 *   belongs to the caller before touching it, and the patch is built from named
 *   fields so no extra property can be slipped in.
 */

/** Sets the HTTP status the caller should see and still returns a structured outcome. */
const refuse = (status, error, extra = {}) => {
  setResponseStatus(status);
  return { ok: false, error, ...extra };
};

/**
 * The signed-in user's own teacher account, for the dashboard shell.
 *
 * Reads the caller's profile with the visitor client, so the entity's own access
 * rule applies. The institution name is read with the service role because the
 * Institution entity is administrator-only — scoped to this caller's own profile,
 * and only the three fields a teacher may see are returned.
 */
export const getTeacherContext = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const mine = await context
      .getBase44()
      .entities.TeacherProfile.filter({ user_id: context.user.id }, { limit: 1 });
    const profile = asItems(mine)[0] || null;

    if (!profile) {
      return { profile: null, institution: null, access: teacherAccess(null) };
    }

    let institution = null;
    if (profile.institution_id) {
      try {
        const record = await context
          .getBase44()
          .asServiceRole.entities.Institution.get(profile.institution_id);
        institution = record
          ? { id: record.id, name: record.name || "", kind: record.kind || "" }
          : null;
      } catch {
        // A missing institution is shown as unknown rather than breaking the
        // whole dashboard — the account itself is still valid.
        institution = null;
      }
    }

    return {
      profile: {
        id: profile.id,
        display_name: profile.display_name || "",
        department: profile.department || "",
        status: profile.status || "pending",
        institution_id: profile.institution_id || "",
      },
      institution,
      access: teacherAccess(profile),
    };
  });

/**
 * Where a just-signed-in visitor belongs, decided on the server from their own
 * teacher profile so the browser cannot choose it.
 *
 * Returns `{ state, destination }`: an active teacher goes to /teacher, a pending
 * or suspended one to the screen that shows their state, and a login with no
 * teacher profile (student or administrator) keeps the dashboard.
 */
export const resolvePostLoginDestination = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const mine = await context
      .getBase44()
      .entities.TeacherProfile.filter({ user_id: context.user.id }, { limit: 1 });
    return postLoginOutcome(context.user, asItems(mine)[0] || null);
  });

const ProvisionInput = z.object({
  institution_id: z.string().min(1).max(64),
  email: z.string().min(3).max(200),
  display_name: z.string().max(120),
  department: z.string().max(120).optional(),
});

/**
 * Administrator-only: invite a teacher and create their profile.
 *
 * Order matters. The profile is written **last**, only once a real user id
 * exists, so a failed invitation can never leave an orphaned teacher record. A
 * retry of the same email either links the account the invitation created or
 * reports that the person already has a teacher account — never a duplicate.
 */
export const provisionTeacher = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(ProvisionInput)
  .handler(async ({ data, context }) => {
    if (!isAdmin(context.user)) return refuse(403, "Administrators only.");

    const input = normaliseProvisionInput(data);
    // The administrator's own client, not the service role: the platform then
    // enforces who is allowed to invite, on top of the check above.
    const client = context.getBase44();

    let institution = null;
    try {
      institution = await client.entities.Institution.get(input.institution_id);
    } catch {
      institution = null;
    }

    // The built-in User entity accepts only the positional read forms —
    // filter(query, sort, limit, skip) — and rejects an options object outright.
    const findUser = async () => {
      const rows = await client.entities.User.filter({ email: input.email }, "-created_date", 1, 0);
      return Array.isArray(rows) ? rows[0] || null : null;
    };

    let targetUser = await findUser();
    let existingProfile = null;
    if (targetUser) {
      const page = await client.entities.TeacherProfile.filter(
        { user_id: targetUser.id },
        { limit: 1 },
      );
      existingProfile = asItems(page)[0] || null;
    }

    const problems = provisionProblems({
      ...input,
      institution,
      existingProfile,
      targetUser,
    });
    if (problems.length) return refuse(400, problems[0], { problems });

    let invited = false;
    if (!targetUser) {
      try {
        await client.users.inviteUser(input.email, "user");
        invited = true;
      } catch {
        return refuse(
          502,
          "The invitation could not be sent, so nothing was saved. Please try again.",
        );
      }

      // The invitation creates the account. Look it up before writing anything.
      for (let attempt = 0; attempt < 4 && !targetUser; attempt += 1) {
        if (attempt) await new Promise((resolve) => setTimeout(resolve, 500));
        targetUser = await findUser();
      }

      if (!targetUser) {
        return refuse(
          202,
          "The invitation was sent, but the account is not ready yet. Submit the same email again in a moment to link the teacher profile — no duplicate will be created.",
          { retryable: true },
        );
      }
    }

    const created = await client.entities.TeacherProfile.create({
      user_id: targetUser.id,
      institution_id: input.institution_id,
      display_name: input.display_name,
      department: input.department || "",
      status: "pending",
    });

    return {
      ok: true,
      invited,
      teacher: {
        id: created.id,
        user_id: created.user_id,
        display_name: created.display_name,
        department: created.department || "",
        status: created.status,
        email: input.email,
      },
    };
  });

/** Administrator-only: activate, suspend, or return an account to pending. */
export const setTeacherStatus = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      teacher_id: z.string().min(1).max(64),
      status: z.enum(["pending", "active", "suspended"]),
    }),
  )
  .handler(async ({ data, context }) => {
    if (!isAdmin(context.user)) return refuse(403, "Administrators only.");

    const client = context.getBase44();
    let profile;
    try {
      profile = await client.entities.TeacherProfile.get(data.teacher_id);
    } catch {
      profile = null;
    }
    if (!profile) return refuse(404, "That teacher account no longer exists.");

    if (profile.status === data.status) return { ok: true, status: profile.status };

    await client.entities.TeacherProfile.update(data.teacher_id, { status: data.status });
    return { ok: true, status: data.status };
  });

/** Administrator-only: the teacher list, with the account email and institution name. */
export const listTeachers = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    if (!isAdmin(context.user)) return refuse(403, "Administrators only.");

    const client = context.getBase44();
    const [profilePage, institutionPage] = await Promise.all([
      client.entities.TeacherProfile.list({ sort: "-created_date", limit: 200 }),
      client.entities.Institution.list({ limit: 400 }),
    ]);

    const profiles = asItems(profilePage);
    const institutions = asItems(institutionPage);
    const byId = new Map(institutions.map((institution) => [institution.id, institution]));

    // Emails live on the user record. One page read rather than one request per
    // teacher, and a failure here leaves the email blank instead of failing the
    // whole list.
    const emails = new Map();
    try {
      const userRows = await client.entities.User.list("-created_date", 500, 0);
      (Array.isArray(userRows) ? userRows : []).forEach((user) => emails.set(user.id, user.email));
    } catch {
      // Shown as unknown below.
    }

    return {
      ok: true,
      institutions: institutions.map((institution) => ({
        id: institution.id,
        name: institution.name,
        status: institution.status || "prospect",
      })),
      teachers: profiles.map((profile) => ({
        id: profile.id,
        user_id: profile.user_id,
        display_name: profile.display_name || "",
        department: profile.department || "",
        status: profile.status || "pending",
        institution_id: profile.institution_id || "",
        institution: byId.get(profile.institution_id)?.name || "Unknown institution",
        email: emails.get(profile.user_id) || "",
        created_date: profile.created_date || "",
      })),
    };
  });

/**
 * A teacher editing their own display name and department.
 *
 * TeacherProfile is administrator-writable only, which is what stops a teacher
 * setting their own status or institution. These two fields are therefore written
 * here with the service role — after this handler has confirmed the record
 * belongs to the caller, that the account is active, and that the patch contains
 * nothing else.
 */
export const updateTeacherSettings = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      display_name: z.string().max(120),
      department: z.string().max(120).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const mine = await context
      .getBase44()
      .entities.TeacherProfile.filter({ user_id: context.user.id }, { limit: 1 });
    const profile = asItems(mine)[0] || null;

    if (!profile) return refuse(403, "No teacher account is linked to this login.");
    if (!teacherAccess(profile).allowed) {
      return refuse(403, "This teacher account is not active.");
    }

    const patch = {
      display_name: String(data.display_name ?? "").trim(),
      department: String(data.department ?? "").trim(),
    };

    const problems = settingsProblems(patch);
    if (problems.length) return refuse(400, problems[0], { problems });

    await context
      .getBase44()
      .asServiceRole.entities.TeacherProfile.update(profile.id, patch);

    return { ok: true, display_name: patch.display_name, department: patch.department };
  });