import assert from "node:assert/strict";
import { isLeaderboardVisible, leaderboardName } from "../src/lib/leaderboard.js";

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

if (failed) {
  console.log(`\n${failed} FAILED`);
  process.exit(1);
}
console.log("\nALL PASS");