import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/*
 * XP integrity.
 *
 * XP and the streak decide leaderboard position, so they may only move through
 * a server function that has marked the work itself. These checks fail if the
 * profile entity is reopened to student writes, or if a screen ever writes XP
 * from the browser again.
 */

const read = (path) => readFileSync(path, "utf8");

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (/\.(js|jsx)$/.test(entry)) files.push(full);
  }
  return files;
}

test("students cannot write their own profile, so they cannot write XP", () => {
  const entity = JSON.parse(read("base44/entities/StudentProfile.jsonc"));
  assert.deepEqual(
    entity.rls.update,
    { user_condition: { role: "admin" } },
    "StudentProfile update must be admin-only; student edits go through saveMyProfile",
  );
  assert.deepEqual(
    entity.rls.create,
    { created_by_id: "{{user.id}}" },
    "a profile is created by the student it belongs to",
  );
});

test("no screen awards XP from the browser", () => {
  const offenders = walk("src")
    .filter((file) => !file.endsWith(".server.js"))
    .filter((file) => /StudentProfile\.update\([^)]*xp/.test(read(file)))
    .concat(walk("src").filter((file) => /\bawardXp\b/.test(read(file))));
  assert.deepEqual(offenders, [], "XP must be awarded by the server only");
});

test("the marked endpoints award from their own result", () => {
  const lesson = read("src/lib/lesson-fns.js");
  const question = read("src/lib/question-fns.js");
  assert.ok(lesson.includes("grantXp(service, context.user.id, xpForResult(marked.correct))"));
  assert.ok(question.includes("grantXp(base44.asServiceRole, context.user.id, xpForResult(marked.correct))"));
  assert.ok(question.includes("passedMark(result)"));
});

test("the card award is a fixed amount behind a rate limit", () => {
  const source = read("src/lib/xp-fns.js");
  assert.ok(source.includes("xpForResult(data.known)"), "the browser sends a rating, never an amount");
  assert.ok(source.includes("recordCall("), "card awards draw on the hourly budget");
});

test("the leaderboard ignores a profile written for someone else", () => {
  const source = read("src/lib/server-fns.js");
  assert.ok(
    source.includes("profile.created_by_id === profile.user_id"),
    "only a self-created profile may appear on a leaderboard",
  );
});