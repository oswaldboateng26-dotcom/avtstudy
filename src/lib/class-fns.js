import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { asItems, todayISO } from "@/lib/study";
import { requireActiveTeacher, requireOwnedClass, httpError } from "@/lib/teacherAuth.server";
import { generateJoinCode, hashJoinCode } from "@/lib/joinCodes.server";
import { allowJoinAttempt } from "@/lib/joinCodeRateLimit.server";
import {
  CLASS_NOTICE_VERSION,
  CLASS_STATUS,
  CONSENT_PROBLEM_MESSAGE,
  JOIN_CODE_PROBLEM_MESSAGE,
  MEMBERSHIP_STATUS,
  NOTICE_AUDIENCE,
  NOT_SHARED,
  SHARED_WITH_TEACHER,
  canViewMemberProgress,
  classProjection,
  consentProblem,
  isJoinCodeFormat,
  joinCodeOptions,
  joinCodeProblem,
  joinCodeProjection,
  memberSummary,
  membershipProjection,
  mergeTopicRows,
  normaliseJoinCode,
  summariseTopicRows,
  topicProjection,
} from "@/lib/classLogic";

/**
 * Teacher class management.
 *
 * Every handler here is a public endpoint that anyone can call with any input, so
 * each one verifies the caller itself:
 *
 * - `requireUser` rejects anonymous callers and sets `context.user`.
 * - Teacher operations pass `requireActiveTeacher` / `requireOwnedClass`, which
 *   read the caller's own profile and the class record on the server.
 * - The service role is used only after those checks, because the three class
 *   entities are closed to everyone but administrators at the entity level.
 * - Responses are projections. A teacher receives the fields named in
 *   `classLogic`, never a raw student record.
 */

const ClassName = z.string().max(80);

/** Teacher: create a class. */
export const createClass = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      name: ClassName,
      subject_name: z.string().max(120).optional(),
      specification_id: z.string().max(64).optional(),
      year_group: z.string().max(40).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const { user, teacher } = await requireActiveTeacher(context);

    const name = String(data.name || "").trim();
    if (!name) throw httpError(400, "Give the class a name.");

    const created = await context.getBase44().asServiceRole.entities.TeacherClass.create({
      teacher_user_id: user.id,
      teacher_profile_id: teacher.id,
      institution_id: teacher.institution_id,
      name,
      subject_name: String(data.subject_name || "").trim(),
      specification_id: data.specification_id || "",
      year_group: String(data.year_group || "").trim(),
      status: CLASS_STATUS.ACTIVE,
    });

    return { ok: true, class: classProjection(created, 0) };
  });

/** Teacher: their own classes, with a live member count each. */
export const listMyClasses = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const { user } = await requireActiveTeacher(context);
    const service = context.getBase44().asServiceRole;

    const [page, counts] = await Promise.all([
      service.entities.TeacherClass.filter({ teacher_user_id: user.id }, { sort: "-created_date", limit: 100 }),
      service.entities.ClassMembership.aggregate({
        query: { teacher_user_id: user.id, status: MEMBERSHIP_STATUS.ACTIVE },
        groupBy: "class_id",
      }),
    ]);

    const byClass = new Map((counts?.rows || []).map((row) => [row.class_id, row.count || 0]));

    return {
      ok: true,
      classes: asItems(page).map((record) => classProjection(record, byClass.get(record.id) || 0)),
    };
  });

/** Teacher: rename or archive a class they own. */
export const updateClass = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      class_id: z.string().min(1).max(64),
      name: ClassName.optional(),
      subject_name: z.string().max(120).optional(),
      year_group: z.string().max(40).optional(),
      status: z.enum([CLASS_STATUS.ACTIVE, CLASS_STATUS.ARCHIVED]).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const { klass } = await requireOwnedClass(context, data.class_id);

    // Built from named fields, so no other property can be slipped in.
    const patch = {};
    if (typeof data.name === "string") {
      const name = data.name.trim();
      if (!name) throw httpError(400, "Give the class a name.");
      patch.name = name;
    }
    if (typeof data.subject_name === "string") patch.subject_name = data.subject_name.trim();
    if (typeof data.year_group === "string") patch.year_group = data.year_group.trim();
    if (data.status) patch.status = data.status;

    if (!Object.keys(patch).length) return { ok: true, class: classProjection(klass) };

    const updated = await context
      .getBase44()
      .asServiceRole.entities.TeacherClass.update(klass.id, patch);

    return { ok: true, class: classProjection(updated || { ...klass, ...patch }) };
  });

/** Teacher: mint a join code for a class they own. The code is shown once. */
export const createJoinCode = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      class_id: z.string().min(1).max(64),
      expires_in_days: z.number().int().min(1).max(30).optional(),
      max_uses: z.number().int().min(1).max(200).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const { user, klass } = await requireOwnedClass(context, data.class_id);
    if (klass.status !== CLASS_STATUS.ACTIVE) throw httpError(400, "Archived classes cannot be joined.");

    const options = joinCodeOptions(data);
    const code = generateJoinCode();
    const expiresAt = new Date(Date.now() + options.expires_in_days * 86400000).toISOString();

    await context.getBase44().asServiceRole.entities.ClassJoinCode.create({
      class_id: klass.id,
      teacher_user_id: user.id,
      code_hash: await hashJoinCode(code),
      expires_at: expiresAt,
      max_uses: options.max_uses,
      uses: 0,
      revoked: false,
    });

    // The plaintext code exists only in this response.
    return { ok: true, code, expires_at: expiresAt, max_uses: options.max_uses };
  });

/**
 * Teacher: the join codes for a class they own.
 *
 * Only the owner reaches this, because `requireOwnedClass` answers a foreign or
 * missing class id with the same 404. Codes are projected without their hash, so
 * the browser can show a code's state without ever holding the material that
 * would let it be redeemed.
 */
export const listJoinCodes = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ class_id: z.string().min(1).max(64) }))
  .handler(async ({ data, context }) => {
    const { klass } = await requireOwnedClass(context, data.class_id);

    const page = await context
      .getBase44()
      .asServiceRole.entities.ClassJoinCode.filter(
        { class_id: klass.id },
        { sort: "-created_date", limit: 50 },
      );

    return {
      ok: true,
      codes: asItems(page).map((record) => joinCodeProjection(record)).filter(Boolean),
    };
  });

/** Teacher: withdraw a code immediately. */
export const revokeJoinCode = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ code_id: z.string().min(1).max(64) }))
  .handler(async ({ data, context }) => {
    const { user } = await requireActiveTeacher(context);
    const service = context.getBase44().asServiceRole;

    let record = null;
    try {
      record = await service.entities.ClassJoinCode.get(data.code_id);
    } catch {
      record = null;
    }

    if (!record || record.teacher_user_id !== user.id) throw httpError(404, "That code was not found.");

    await service.entities.ClassJoinCode.update(record.id, { revoked: true });
    return { ok: true };
  });

/** Teacher: the consented members of a class they own, projected. */
export const listClassMembers = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ class_id: z.string().min(1).max(64) }))
  .handler(async ({ data, context }) => {
    const { user, klass } = await requireOwnedClass(context, data.class_id);
    const service = context.getBase44().asServiceRole;

    const membershipPage = await service.entities.ClassMembership.filter(
      { class_id: klass.id, status: MEMBERSHIP_STATUS.ACTIVE },
      { limit: 500 },
    );
    const memberships = asItems(membershipPage);
    const ids = memberships.map((membership) => membership.student_user_id).filter(Boolean);

    if (!ids.length) return { ok: true, class: classProjection(klass, 0), members: [] };

    const [profilePage, stats] = await Promise.all([
      service.entities.StudentProfile.filter({ user_id: { $in: ids } }, { limit: 500 }),
      service.entities.TopicProgress.aggregate({
        query: { user_id: { $in: ids } },
        groupBy: "user_id",
        sum: ["minutes_studied", "cards_reviewed", "questions_attempted", "questions_correct"],
      }),
    ]);

    const profiles = new Map(asItems(profilePage).map((profile) => [profile.user_id, profile]));
    const statsByUser = new Map((stats?.rows || []).map((row) => [row.user_id, row]));

    const seenStudents = new Set();
    const members = memberships
      .filter((membership) => canViewMemberProgress({ teacherUserId: user.id, klass, membership }))
      // One row per student, even if a concurrent join once wrote two.
      .filter((membership) => {
        if (seenStudents.has(membership.student_user_id)) return false;
        seenStudents.add(membership.student_user_id);
        return true;
      })
      .map((membership) => {
        const row = statsByUser.get(membership.student_user_id) || {};
        const summary = memberSummary({
          profile: profiles.get(membership.student_user_id),
          stats: {
            minutes: row.sum_minutes_studied || 0,
            cards_reviewed: row.sum_cards_reviewed || 0,
            topics_studied: row.count || 0,
            accuracy:
              row.sum_questions_attempted > 0
                ? Math.round((row.sum_questions_correct / row.sum_questions_attempted) * 100)
                : null,
          },
        });
        return {
          ...summary,
          // The opaque id is needed so the teacher can remove this member; the
          // summary above is still the only student detail that leaves the server.
          student_user_id: membership.student_user_id,
          status: membership.status,
          joined_date: membership.joined_date || "",
        };
      })
      .sort((a, b) => a.display_name.localeCompare(b.display_name));

    return { ok: true, class: classProjection(klass, members.length), members };
  });

/** Teacher: one consented member's topic-level progress. */
export const getMemberProgress = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      class_id: z.string().min(1).max(64),
      student_user_id: z.string().min(1).max(64),
    }),
  )
  .handler(async ({ data, context }) => {
    const { user, klass } = await requireOwnedClass(context, data.class_id);
    const service = context.getBase44().asServiceRole;

    // Active only: a student who left and rejoined can have an older inactive row,
    // and reading that one would report a current member as "not in this class".
    const membershipPage = await service.entities.ClassMembership.filter(
      { class_id: klass.id, student_user_id: data.student_user_id, status: MEMBERSHIP_STATUS.ACTIVE },
      { limit: 1 },
    );
    const membership = asItems(membershipPage)[0] || null;

    // The same check the roster uses: own class, active membership, recorded consent.
    if (!canViewMemberProgress({ teacherUserId: user.id, klass, membership })) {
      throw httpError(404, "That student is not in this class.");
    }

    const [profilePage, topicPage] = await Promise.all([
      service.entities.StudentProfile.filter({ user_id: data.student_user_id }, { limit: 1 }),
      service.entities.TopicProgress.filter(
        { user_id: data.student_user_id },
        { sort: "-last_studied", limit: 200 },
      ),
    ]);

    const rows = mergeTopicRows(asItems(topicPage));

    return {
      ok: true,
      student: {
        display_name: memberSummary({ profile: asItems(profilePage)[0] || null }).display_name,
        joined_date: membership.joined_date || "",
      },
      summary: memberSummary({ stats: summariseTopicRows(rows) }),
      topics: rows.map(topicProjection),
    };
  });

/**
 * Teacher: remove a student from a class they own.
 *
 * Removal sets the membership to "removed" instead of deleting the record, so the
 * history survives while every read of that student's progress fails the same
 * `canViewMemberProgress` check on its very next request. `redeemJoinCode` also
 * refuses a removed student, so a new code cannot quietly let them back in. The
 * consent record is kept as an audit trail; the status is what revokes access.
 */
export const removeClassMember = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      class_id: z.string().min(1).max(64),
      student_user_id: z.string().min(1).max(64),
    }),
  )
  .handler(async ({ data, context }) => {
    const { user, klass } = await requireOwnedClass(context, data.class_id);
    const service = context.getBase44().asServiceRole;

    const membershipPage = await service.entities.ClassMembership.filter(
      { class_id: klass.id, student_user_id: data.student_user_id, status: MEMBERSHIP_STATUS.ACTIVE },
      { limit: 1 },
    );
    const membership = asItems(membershipPage)[0] || null;

    // The same gate as the roster and the progress read: own class, active, consented.
    if (!canViewMemberProgress({ teacherUserId: user.id, klass, membership })) {
      throw httpError(404, "That student is not in this class.");
    }

    await service.entities.ClassMembership.update(membership.id, {
      status: MEMBERSHIP_STATUS.REMOVED,
    });

    return { ok: true };
  });

/**
 * Student: look a code up, and join with it.
 *
 * `preview` returns the class and the exact sharing notice without joining, so
 * consent is given to something the student has actually read. Joining requires
 * that consent, is idempotent, and is refused for a class the caller teaches.
 */
export const redeemJoinCode = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      code: z.string().min(4).max(40),
      consent: z.boolean().optional(),
      consent_version: z.string().max(40).optional(),
      preview: z.boolean().optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const user = context.user;
    if (!allowJoinAttempt(user.id)) {
      throw httpError(429, "Too many attempts. Wait a few minutes and try again.");
    }

    const normalised = normaliseJoinCode(data.code);
    if (!isJoinCodeFormat(normalised)) throw httpError(400, JOIN_CODE_PROBLEM_MESSAGE.missing);

    const service = context.getBase44().asServiceRole;

    const codePage = await service.entities.ClassJoinCode.filter(
      { code_hash: await hashJoinCode(normalised) },
      { limit: 1 },
    );
    const codeRecord = asItems(codePage)[0] || null;

    const problem = joinCodeProblem({ code: codeRecord });
    if (problem) throw httpError(400, JOIN_CODE_PROBLEM_MESSAGE[problem]);

    let klass = null;
    try {
      klass = await service.entities.TeacherClass.get(codeRecord.class_id);
    } catch {
      klass = null;
    }
    if (!klass || klass.status !== CLASS_STATUS.ACTIVE) {
      throw httpError(410, "This class is no longer open to new students.");
    }
    if (klass.teacher_user_id === user.id) throw httpError(400, "You cannot join your own class.");

    let teacherName = "";
    try {
      const profile = await service.entities.TeacherProfile.get(klass.teacher_profile_id);
      teacherName = profile?.display_name || "";
    } catch {
      teacherName = "";
    }

    // The institution the invitation belongs to, so the student can recognise it.
    let institutionName = "";
    try {
      const institution = klass.institution_id
        ? await service.entities.Institution.get(klass.institution_id)
        : null;
      institutionName = institution?.name || "";
    } catch {
      institutionName = "";
    }

    const notice = {
      version: CLASS_NOTICE_VERSION,
      audience: NOTICE_AUDIENCE,
      shared: SHARED_WITH_TEACHER,
      not_shared: NOT_SHARED,
    };
    const classInfo = { id: klass.id, name: klass.name || "", subject_name: klass.subject_name || "" };

    // A read of the caller's own membership, so the page can say "you are already
    // in this class" before showing a consent box that would do nothing. It writes
    // nothing, so the preview stays free of side effects.
    const minePage = await service.entities.ClassMembership.filter(
      { class_id: klass.id, student_user_id: user.id },
      { limit: 20 },
    );
    const mine = asItems(minePage);
    const alreadyMember = mine.some((row) => row.status === MEMBERSHIP_STATUS.ACTIVE);
    const removedFromClass = !alreadyMember && mine.some((row) => row.status === MEMBERSHIP_STATUS.REMOVED);

    if (data.preview) {
      return {
        ok: true,
        preview: true,
        class: classInfo,
        teacher_display_name: teacherName,
        institution_name: institutionName,
        already_member: alreadyMember,
        removed: removedFromClass,
        notice,
      };
    }

    const consentIssue = consentProblem({ consent: data.consent, consent_version: data.consent_version });
    if (consentIssue) throw httpError(400, CONSENT_PROBLEM_MESSAGE[consentIssue]);

    const existing =
      mine.find((row) => row.status === MEMBERSHIP_STATUS.ACTIVE) ||
      mine.find((row) => row.status === MEMBERSHIP_STATUS.REMOVED) ||
      mine[0] ||
      null;

    if (existing?.status === MEMBERSHIP_STATUS.ACTIVE) {
      return { ok: true, already_member: true, class: classInfo };
    }
    if (existing?.status === MEMBERSHIP_STATUS.REMOVED) {
      throw httpError(403, "Your teacher removed you from this class.");
    }

    const now = new Date().toISOString();

    // Claim one use before writing the membership, so a membership can never
    // exist without a use being counted. $inc is applied by the database, so two
    // requests at the same instant cannot both write the same number.
    await service.entities.ClassJoinCode.updateMany(
      { id: codeRecord.id },
      { $inc: { uses: 1 }, $set: { last_used_at: now } },
    );

    const claimed = await service.entities.ClassJoinCode.get(codeRecord.id).catch(() => null);
    if (claimed && (claimed.uses || 0) > (claimed.max_uses || 0)) {
      // This request lost the race for the final use: hand it back and refuse.
      await service.entities.ClassJoinCode.updateMany({ id: codeRecord.id }, { $inc: { uses: -1 } });
      throw httpError(400, JOIN_CODE_PROBLEM_MESSAGE.exhausted);
    }

    // Status and consent are written together: a membership is never stored as
    // active without the timestamp and version of the notice that was agreed to.
    const consentFields = {
      status: MEMBERSHIP_STATUS.ACTIVE,
      class_name: klass.name || "",
      teacher_user_id: klass.teacher_user_id,
      joined_date: todayISO(),
      joined_via_code_id: codeRecord.id,
      consent_at: now,
      consent_version: CLASS_NOTICE_VERSION,
    };

    if (existing) {
      await service.entities.ClassMembership.update(existing.id, consentFields);
    } else {
      await service.entities.ClassMembership.create({
        class_id: klass.id,
        student_user_id: user.id,
        ...consentFields,
      });
    }

    // Two requests from the same student at the same instant can each find no
    // membership and each create one. Keep the oldest and drop the extras.
    const afterPage = await service.entities.ClassMembership.filter(
      { class_id: klass.id, student_user_id: user.id },
      { limit: 20 },
    );
    const activeRows = asItems(afterPage)
      .filter((row) => row.status === MEMBERSHIP_STATUS.ACTIVE)
      .sort((a, b) => String(a.created_date || "").localeCompare(String(b.created_date || "")));
    await Promise.all(
      activeRows.slice(1).map((row) => service.entities.ClassMembership.delete(row.id).catch(() => null)),
    );

    return { ok: true, already_member: false, class: classInfo };
  });

/** Student: the classes they have joined. */
export const getMyClasses = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const service = context.getBase44().asServiceRole;

    const page = await service.entities.ClassMembership.filter(
      { student_user_id: context.user.id, status: MEMBERSHIP_STATUS.ACTIVE },
      { limit: 20 },
    );
    const memberships = asItems(page);
    if (!memberships.length) return { ok: true, classes: [] };

    const teacherIds = [...new Set(memberships.map((m) => m.teacher_user_id).filter(Boolean))];
    const profiles = await Promise.all(
      teacherIds.map((id) =>
        service.entities.TeacherProfile.get(id).catch(() => null),
      ),
    );
    const names = new Map(
      teacherIds.map((id, index) => [id, profiles[index]?.display_name || "Your teacher"]),
    );

    const seenClasses = new Set();
    return {
      ok: true,
      classes: memberships
        .filter((membership) => {
          if (seenClasses.has(membership.class_id)) return false;
          seenClasses.add(membership.class_id);
          return true;
        })
        .map((membership) => ({
          ...membershipProjection(membership),
          teacher_display_name: names.get(membership.teacher_user_id) || "Your teacher",
        })),
    };
  });

/** Student: leave a class. Access ends with the membership, not with a deletion. */
export const leaveClass = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ class_id: z.string().min(1).max(64) }))
  .handler(async ({ data, context }) => {
    const service = context.getBase44().asServiceRole;

    const page = await service.entities.ClassMembership.filter(
      { class_id: data.class_id, student_user_id: context.user.id },
      { limit: 1 },
    );
    const membership = asItems(page)[0] || null;

    // Idempotent: leaving a class you are not in is already the desired state.
    if (!membership || membership.status !== MEMBERSHIP_STATUS.ACTIVE) return { ok: true, left: true };

    await service.entities.ClassMembership.update(membership.id, { status: MEMBERSHIP_STATUS.LEFT });
    return { ok: true, left: true };
  });