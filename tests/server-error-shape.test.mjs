/**
 * Guards the shape a failed server function actually has on the client.
 *
 * A thrown error is serialised by the framework as `new Error(message)`: the
 * message survives, a custom `status` property does not, and the HTTP status is
 * replaced with 500. These assertions pin the consequence — a deliberate 400,
 * 403 or 404 must still be recognised as a refusal, while a real 500 or a
 * network failure is the only case reported as a server problem — and that the
 * marker carrying the status never reaches a reader.
 */
import assert from "node:assert/strict";
import { httpError } from "@/lib/httpError";
import { readServerError } from "@/lib/serverError";
import { isProgressDenied, progressErrorMessage } from "@/lib/progressDisplay";
import { isAccessDenied, rosterErrorMessage } from "@/lib/rosterDisplay";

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

/** What the client receives: the message, no status, an HTTP 500 behind it. */
const inTransit = (status, message) => new Error(httpError(status, message).message);
const serverFault = () => new Error("Server Fn Error!");
const networkFailure = () => new TypeError("Failed to fetch");

const GENERIC = "We could not reach the server. Please try again.";

check("httpError keeps the human message and carries the status in a marker", () => {
  const error = httpError(404, "That student is not in this class.");
  assert.equal(error.message, "That student is not in this class. [ts:404]");
  assert.equal(error.status, 404, "the server-side status is still set for server callers");
});

check("400 survives the boundary", () => {
  const { status, message } = readServerError(inTransit(400, "Give the class a name."));
  assert.equal(status, 400);
  assert.equal(message, "Give the class a name.");
});

check("403 survives the boundary", () => {
  const { status, message } = readServerError(inTransit(403, "This teacher account is not active."));
  assert.equal(status, 403);
  assert.equal(message, "This teacher account is not active.");
});

check("404 survives the boundary", () => {
  const { status, message } = readServerError(inTransit(404, "That student is not in this class."));
  assert.equal(status, 404);
  assert.equal(message, "That student is not in this class.");
});

check("a real 500 is not read as a refusal", () => {
  const { status, message } = readServerError(serverFault());
  assert.equal(status, 0);
  assert.equal(message, "Server Fn Error!");
});

check("a network failure is not read as a refusal", () => {
  const { status } = readServerError(networkFailure());
  assert.equal(status, 0);
});

check("progress: a removed student reads as no longer in the class", () => {
  const error = inTransit(404, "That student is not in this class.");
  assert.equal(progressErrorMessage(error), "That student is no longer in this class. They may have left or been removed.");
  assert.equal(isProgressDenied(error), true);
});

check("progress: an inactive teacher account reads as a refusal, not a server problem", () => {
  const error = inTransit(403, "This teacher account is not active.");
  assert.equal(progressErrorMessage(error), "Your teacher account is not active, so this student's progress is not available.");
  assert.equal(isProgressDenied(error), true);
});

check("progress: a 500 and a network failure still offer the retry path", () => {
  assert.equal(progressErrorMessage(serverFault()), GENERIC);
  assert.equal(progressErrorMessage(networkFailure()), GENERIC);
  assert.equal(isProgressDenied(serverFault()), false);
  assert.equal(isProgressDenied(networkFailure()), false);
});

check("progress: a 400 shows the server's own sentence", () => {
  assert.equal(progressErrorMessage(inTransit(400, "That student is not in this class.")), "That student is not in this class.");
});

check("roster: a missing or other teacher's class reads as not found", () => {
  const error = inTransit(404, "That class was not found.");
  assert.equal(rosterErrorMessage(error), "That class was not found, or it belongs to another teacher.");
  assert.equal(isAccessDenied(error), true);
});

check("roster: a 500 and a network failure keep the retry path", () => {
  assert.equal(rosterErrorMessage(serverFault()), GENERIC);
  assert.equal(rosterErrorMessage(networkFailure()), GENERIC);
  assert.equal(isAccessDenied(serverFault()), false);
  assert.equal(isAccessDenied(networkFailure()), false);
});

check("no marker ever reaches a reader", () => {
  const shown = [400, 403, 404].flatMap((status) => [
    progressErrorMessage(inTransit(status, "Refused.")),
    rosterErrorMessage(inTransit(status, "Refused.")),
  ]);
  shown.forEach((text) => assert.equal(text.includes("[ts:"), false, `marker leaked: ${text}`));
});

if (failed) {
  console.log(`\n${failed} FAILED`);
  process.exit(1);
}
console.log("\nALL PASS");