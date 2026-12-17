import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { isLeaderboardVisible, leaderboardName, toLeaderboardRow } from "../src/lib/leaderboard.js";

const read = (file) => readFileSync(fileURLToPath(new URL(`../${file}`, import.meta.url)), "utf8");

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

console.log("— leaderboard visibility (privacy is opt-in) —");

check("a student who chose to appear is listed", () => {
  assert.equal(isLeaderboardVisible({ leaderboard_opt_in: true }), true);
});

check("a student who turned it off is hidden", () => {
  assert.equal(isLeaderboardVisible({ leaderboard_opt_in: false }), false);
});

check("an unset value is hidden, never treated as consent", () => {
  assert.equal(isLeaderboardVisible({ leaderboard_opt_in: undefined }), false);
  assert.equal(isLeaderboardVisible({ leaderboard_opt_in: null }), false);
});

check("a missing profile is hidden", () => {
  assert.equal(isLeaderboardVisible(null), false);
  assert.equal(isLeaderboardVisible(undefined), false);
});

check("only a real true counts, not a truthy string", () => {
  assert.equal(isLeaderboardVisible({ leaderboard_opt_in: "true" }), false);
  assert.equal(isLeaderboardVisible({ leaderboard_opt_in: 1 }), false);
});

console.log("— leaderboard names never leak a full identity —");

check("first name plus surname initial only", () => {
  assert.equal(leaderboardName({ first_name: "Amara", last_name: "Okafor" }), "Amara O.");
});

check("first name alone is fine", () => {
  assert.equal(leaderboardName({ first_name: "Amara" }), "Amara");
});

check("a nameless profile falls back to Student", () => {
  assert.equal(leaderboardName({}), "Student");
  assert.equal(leaderboardName({ first_name: "   " }), "Student");
});

check("the full surname never appears", () => {
  const shown = leaderboardName({ first_name: "Amara", last_name: "Okafor" });
  assert.ok(!shown.includes("Okafor"), `expected no surname, got "${shown}"`);
});

console.log("— consent is granted only by the student —");

check("an explicit opt-in makes a student eligible", () => {
  assert.equal(isLeaderboardVisible({ leaderboard_opt_in: true, xp: 40 }), true);
});

check("withdrawing consent removes a student immediately", () => {
  const profile = { leaderboard_opt_in: true, first_name: "Amara", xp: 40 };
  assert.equal(isLeaderboardVisible(profile), true);
  profile.leaderboard_opt_in = false;
  assert.equal(isLeaderboardVisible(profile), false);
});

check("a new profile defaults to hidden in the schema", () => {
  const raw = read("base44/entities/StudentProfile.jsonc");
  const parsed = JSON.parse(
    raw.split("\n").filter((line) => !line.trim().startsWith("//")).join("\n").replace(/,(\s*[}\]])/g, "$1"),
  );
  assert.equal(
    parsed.properties.leaderboard_opt_in.default,
    false,
    "a missing value would be read as consent",
  );
});

check("onboarding never grants consent on the student's behalf", () => {
  const onboarding = read("src/routes/onboarding.jsx");
  assert.match(onboarding, /leaderboard_opt_in: profile\?\.leaderboard_opt_in \?\? false/);
});

check("the settings screen offers a deliberate opt-in", () => {
  const settings = read("src/routes/_authed/settings.jsx");
  assert.match(settings, /leaderboard_opt_in: !!profile\.leaderboard_opt_in/);
  assert.match(settings, /aria-label="Show me on leaderboards"/);
});

console.log("— a leaderboard row carries nothing private —");

check("a row exposes only the leaderboard fields", () => {
  const row = toLeaderboardRow({
    id: "p1",
    user_id: "u1",
    first_name: "Amara",
    last_name: "Okafor",
    email: "amara@example.com",
    school: "Lambeth College",
    study_year: "Year 12",
    xp: 120,
    streak_count: 4,
    avatar_url: "a.png",
    country: "England",
    daily_minutes: 45,
    achievements_visible: true,
    text_scale: "large",
    last_study_date: "2026-12-01",
  });
  assert.deepEqual(Object.keys(row).sort(), ["avatar_url", "id", "name", "school", "streak", "user_id", "xp", "year"]);
});

check("private profile fields never reach a row", () => {
  const json = JSON.stringify(
    toLeaderboardRow({
      first_name: "Amara",
      last_name: "Okafor",
      email: "amara@example.com",
      country: "England",
      daily_minutes: 45,
      text_scale: "large",
      achievements_visible: true,
      last_study_date: "2026-12-01",
    }),
  );
  for (const field of ["email", "country", "daily_minutes", "text_scale", "achievements_visible", "last_study_date", "Okafor"]) {
    assert.ok(!json.includes(field), `${field} leaked into a leaderboard row`);
  }
});

console.log("— one leaderboard path, and it checks consent —");

check("the leaderboard is built from consenting profiles only", () => {
  assert.match(read("src/lib/server-fns.js"), /\.filter\(isLeaderboardVisible\)/);
});

check("no other file lists profiles as a leaderboard", () => {
  const files = [];
  (function walk(dir) {
    for (const entry of readdirSync(fileURLToPath(new URL(`../${dir}`, import.meta.url)), { withFileTypes: true })) {
      const rel = `${dir}/${entry.name}`;
      if (entry.isDirectory()) walk(rel);
      else if (/\.(jsx?|mjs)$/.test(entry.name)) files.push(rel);
    }
  })("src");

  const listers = files.filter(
    (file) => file !== "src/lib/server-fns.js" && /StudentProfile\.list\(/.test(read(file)),
  );
  assert.deepEqual(listers, [], `these files list profiles outside the consent check: ${listers.join(", ")}`);
});

if (failed) {
  console.log(`\n${failed} FAILED`);
  process.exit(1);
}
console.log("\nALL PASS");