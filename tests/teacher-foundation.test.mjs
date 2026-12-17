/**
 * Guards the teacher account foundation.
 *
 * Two things are asserted here, and they fail in opposite directions:
 *
 * - The access rules on TeacherProfile must stay closed. A teacher record that is
 *   world-readable leaks staff names and institutions; one that is world-writable
 *   lets any student make themselves a teacher.
 * - The access decisions must fail closed. Only an explicit "active" status may
 *   open the teacher dashboard, and a teacher is never an administrator.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  TEACHER_STATUSES,
  isAdmin,
  normaliseProvisionInput,
  provisionProblems,
  settingsProblems,
  teacherAccess,
} from "../src/lib/teacherAccess.js";

const entityPath = fileURLToPath(new URL("../base44/entities/TeacherProfile.jsonc", import.meta.url));

/** Reads the entity schema, tolerating // comments the way the platform does. */
function readEntity() {
  const raw = readFileSync(entityPath, "utf8");
  const withoutComments = raw
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"))
    .join("\n");
  return JSON.parse(withoutComments.replace(/,(\s*[}\]])/g, "$1"));
}

const isOpen = (rule) =>
  rule === undefined ||
  rule === null ||
  rule === true ||
  (typeof rule === "object" && Object.keys(rule).length === 0);

let failed = 0;
const check = (name, fn) => {
  try {
    fn();
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL  ${name}\n      ${error.message}`);
  }
};

const entity = readEntity();

console.log("— TeacherProfile is never world-readable or world-writable —");
check("read is not open", () => {
  assert.equal(isOpen(entity.rls?.read), false, "any visitor could read every teacher record");
});

for (const op of ["create", "update", "delete"]) {
  check(`${op} is admin-only`, () => {
    assert.deepEqual(
      entity.rls?.[op],
      { user_condition: { role: "admin" } },
      `TeacherProfile.${op} is not administrator-only`,
    );
  });
}

console.log("— a teacher may read only their own record —");
check("read scopes to the caller's own user_id, plus administrators", () => {
  const rule = entity.rls?.read;
  assert.ok(Array.isArray(rule?.$or), "read should be an $or of the owner and an administrator");
  assert.deepEqual(
    rule.$or[0],
    { "data.user_id": "{{user.id}}" },
    "the owner branch must match the caller against the record's user_id",
  );
  assert.deepEqual(
    rule.$or[1],
    { user_condition: { role: "admin" } },
    "the administrator branch is missing",
  );
});

console.log("— a new teacher starts pending —");
check("status defaults to pending", () => {
  assert.equal(entity.properties.status.default, "pending", "a new account would open immediately");
  assert.deepEqual(entity.properties.status.enum, ["pending", "active", "suspended"]);
});

check("user_id, institution_id and display_name are required", () => {
  for (const field of ["user_id", "institution_id", "display_name", "status"]) {
    assert.ok(entity.required.includes(field), `${field} is not required`);
  }
});

console.log("— access fails closed —");
check("no profile is refused", () => {
  assert.equal(teacherAccess(null).allowed, false);
  assert.equal(teacherAccess(undefined).reason, "no_profile");
});

check("pending is refused", () => {
  const access = teacherAccess({ status: "pending" });
  assert.equal(access.allowed, false);
  assert.equal(access.reason, "pending");
});

check("suspended is refused", () => {
  const access = teacherAccess({ status: "suspended" });
  assert.equal(access.allowed, false);
  assert.equal(access.reason, "suspended");
});

check("active is allowed", () => {
  assert.equal(teacherAccess({ status: "active" }).allowed, true);
});

check("an unknown or missing status is refused, not granted", () => {
  assert.equal(teacherAccess({ status: "Active" }).allowed, false);
  assert.equal(teacherAccess({ status: "" }).allowed, false);
  assert.equal(teacherAccess({}).allowed, false);
});

check("only the three known statuses exist", () => {
  assert.deepEqual(TEACHER_STATUSES, ["pending", "active", "suspended"]);
});

console.log("— a teacher is never an administrator —");
check("only the admin role counts as an administrator", () => {
  assert.equal(isAdmin({ role: "admin" }), true);
  assert.equal(isAdmin({ role: "user" }), false);
  assert.equal(isAdmin({ role: "teacher" }), false);
  assert.equal(isAdmin(null), false);
});

console.log("— provisioning validates before it writes anything —");
const base = {
  email: "teacher@school.sch.uk",
  display_name: "A Teacher",
  institution_id: "inst-1",
  institution: { id: "inst-1", status: "active" },
  existingProfile: null,
  targetUser: null,
};

check("a valid request has no problems", () => {
  assert.deepEqual(provisionProblems(base), []);
});

check("an invalid email is refused", () => {
  assert.ok(provisionProblems({ ...base, email: "not-an-email" }).length > 0);
  assert.ok(provisionProblems({ ...base, email: "" }).length > 0);
});

check("an empty display name is refused", () => {
  assert.ok(provisionProblems({ ...base, display_name: "   ".trim() }).length > 0);
});

check("a display name over 120 characters is refused", () => {
  assert.ok(provisionProblems({ ...base, display_name: "a".repeat(121) }).length > 0);
});

check("a missing institution is refused", () => {
  assert.ok(provisionProblems({ ...base, institution_id: "" }).length > 0);
  assert.ok(provisionProblems({ ...base, institution: null }).length > 0);
});

check("an archived institution is refused", () => {
  const problems = provisionProblems({
    ...base,
    institution: { id: "inst-1", status: "archived" },
  });
  assert.ok(problems.some((problem) => problem.includes("archived")));
});

check("a second teacher account for the same person is refused", () => {
  const problems = provisionProblems({ ...base, existingProfile: { id: "tp-1" } });
  assert.ok(problems.some((problem) => problem.includes("already has a teacher account")));
});

check("an administrator cannot also become a teacher", () => {
  const problems = provisionProblems({ ...base, targetUser: { id: "u-1", role: "admin" } });
  assert.ok(problems.some((problem) => problem.includes("cannot also be teacher accounts")));
});

check("an existing ordinary user may be given a teacher account", () => {
  assert.deepEqual(provisionProblems({ ...base, targetUser: { id: "u-2", role: "user" } }), []);
});

console.log("— a teacher may only change their own name and department —");
check("valid settings have no problems", () => {
  assert.deepEqual(settingsProblems({ display_name: "A Teacher", department: "Business" }), []);
});

check("an empty display name is refused", () => {
  assert.ok(settingsProblems({ display_name: "", department: "" }).length > 0);
});

check("an over-long department is refused", () => {
  assert.ok(settingsProblems({ display_name: "A", department: "d".repeat(121) }).length > 0);
});

console.log("— the administrator's input is normalised once —");
check("email is trimmed and lowercased, other fields trimmed", () => {
  const input = normaliseProvisionInput({
    email: "  Teacher@School.SCH.uk ",
    display_name: "  A Teacher  ",
    department: "  Business ",
    institution_id: " inst-1 ",
  });
  assert.deepEqual(input, {
    email: "teacher@school.sch.uk",
    display_name: "A Teacher",
    department: "Business",
    institution_id: "inst-1",
  });
});

check("missing input becomes empty strings, never undefined", () => {
  assert.deepEqual(normaliseProvisionInput(undefined), {
    email: "",
    display_name: "",
    department: "",
    institution_id: "",
  });
});

if (failed) {
  console.log(`\n${failed} FAILED`);
  process.exit(1);
}
console.log("\nALL PASS");