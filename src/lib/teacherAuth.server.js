import { asItems } from "@/lib/study";
import { teacherAccess } from "@/lib/teacherAccess";

/**
 * The two authorisation guards every class operation passes through.
 *
 * Both are server-side only, and both answer from stored records rather than
 * from anything the browser sent: the teacher's own profile decides whether they
 * are active, and the class record decides who owns it. A class that belongs to
 * someone else is reported as not found, so class ids cannot be probed.
 */

/** An error the caller should see, carrying the HTTP status the client receives. */
export function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

/**
 * Resolves the signed-in teacher, or throws. Reads the caller's own profile with
 * the visitor client, so the entity's own access rule applies on top of this.
 */
export async function requireActiveTeacher(context) {
  const page = await context
    .getBase44()
    .entities.TeacherProfile.filter({ user_id: context.user.id }, { limit: 1 });
  const profile = asItems(page)[0] || null;

  if (!profile) throw httpError(403, "No teacher account is linked to this login.");
  if (!teacherAccess(profile).allowed) throw httpError(403, "This teacher account is not active.");

  return {
    user: context.user,
    teacher: {
      id: profile.id,
      user_id: profile.user_id || context.user.id,
      display_name: profile.display_name || "",
      institution_id: profile.institution_id || "",
    },
  };
}

/** Resolves a class the signed-in teacher owns, or throws. */
export async function requireOwnedClass(context, classId) {
  const { user, teacher } = await requireActiveTeacher(context);

  if (typeof classId !== "string" || !classId) throw httpError(400, "A class is required.");

  let record = null;
  try {
    record = await context.getBase44().asServiceRole.entities.TeacherClass.get(classId);
  } catch {
    record = null;
  }

  // Missing and someone else's are the same answer on purpose.
  if (!record || record.teacher_user_id !== user.id) throw httpError(404, "That class was not found.");

  return { user, teacher, klass: record };
}