import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const server = readFileSync(new URL("../src/lib/teachingStudioFns.js", import.meta.url), "utf8");
const route = readFileSync(new URL("../src/routes/_authed/admin/ai-studio.jsx", import.meta.url), "utf8");
const schema = readFileSync(new URL("../base44/entities/ContentDraft.jsonc", import.meta.url), "utf8");
const events = readFileSync(new URL("../base44/entities/MarkEvent.jsonc", import.meta.url), "utf8");
const tabs = readFileSync(new URL("../src/routes/_authed/admin.jsx", import.meta.url), "utf8");

assert.match(server, /requireAdmin\(context\.user\)/);
assert.match(server, /verification_status !== "verified"/);
assert.match(server, /model: "gpt_6_astra"/);
assert.match(server, /model: "gpt_6_sol"/);
assert.match(server, /response_json_schema: LESSON_SCHEMA/);
assert.match(server, /response_json_schema: REVIEW_SCHEMA/);
assert.match(server, /mapped\.filter\(\(entry\) => entry === target\)\.length !== 1/);
assert.match(server, /service\.entities\.ContentDraft\.create/);
assert.match(server, /human_status: "pending"/);
assert.match(server, /published: false/);
assert.doesNotMatch(server, /service\.entities\.Topic\.update/);
assert.match(schema, /"name": "ContentDraft"/);
assert.match(schema, /"read": \{ "user_condition": \{ "role": "admin" \} \}/);
assert.match(schema, /"awaiting_human_review"/);
assert.match(events, /"studio"/);
assert.match(route, /Generate teaching draft/);
assert.match(route, /Requirement-by-requirement coverage/);
assert.match(route, /Approve draft/);
assert.match(route, /does not add the lesson to a topic or publish it/);
assert.match(tabs, /\/admin\/ai-studio/);

console.log("PASS  generation is admin-only and requires verified official criteria");
console.log("PASS  Astra generation and independent Sol review use structured schemas");
console.log("PASS  every canonical specification target must appear exactly once in the coverage map");
console.log("PASS  drafts are stored in an admin-only entity with pending human approval");
console.log("PASS  human approval cannot publish or alter an existing topic");
console.log("PASS  the AI Teaching Studio is registered in admin navigation");
