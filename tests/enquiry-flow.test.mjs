/**
 * Focused tests for the enquiry submission flow.
 *
 * Run with:
 *   npx esbuild tests/enquiry-flow.test.mjs --bundle --platform=node --format=esm --alias:@=./src --outfile=/tmp/enquiry-flow.test.mjs && node /tmp/enquiry-flow.test.mjs
 *
 * Every side effect is faked, so these run without a database, a network call,
 * a Turnstile key or a single email.
 */
import { runEnquirySubmission, isValidSubmissionId, newSubmissionId } from "@/lib/enquiryFlow";
import { ENQUIRY_LIMITS } from "@/lib/enquiryLimits";

let failures = 0;
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failures++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${label}` +
      (ok ? "" : `\n        expected ${JSON.stringify(expected)}\n        actual   ${JSON.stringify(actual)}`),
  );
}

function harness({ records = [], token = "good-token", emailWorks = true } = {}) {
  const state = { records: records.map((r) => ({ ...r })), created: 0, emails: 0, emailWorks };
  return {
    state,
    deps: {
      async findExisting(id) {
        return state.records.find((r) => r.submission_id === id) || null;
      },
      async countFromSender(email) {
        return state.records.filter((r) => r.email === email).length;
      },
      async countTotal() {
        return state.records.length;
      },
      async createRecord(input) {
        state.created++;
        state.records.push({ submission_id: input.submissionId, email: input.email });
      },
      async verifyToken(t) {
        return t === token;
      },
      async sendEmail() {
        if (!state.emailWorks) return false;
        state.emails++;
        return true;
      },
    },
  };
}

const input = (over = {}) => ({
  submissionId: "11111111-2222-3333-4444-555555555555",
  email: "student@example.com",
  message: "Please tell me about the beta.",
  turnstileToken: "good-token",
  ...over,
});

const seed = (count, email = "someone-else@example.com") =>
  Array.from({ length: count }, (_, i) => ({ submission_id: `seed-${i}`, email }));

console.log("— successful submission —");
{
  const h = harness();
  const out = await runEnquirySubmission({ input: input(), deps: h.deps });
  check("returns sent", out, { sent: true, status: 200, stored: true });
  check("records exactly one enquiry", h.state.created, 1);
  check("sends exactly one email", h.state.emails, 1);
}

console.log("\n— honeypot —");
{
  const h = harness();
  const out = await runEnquirySubmission({ input: input({ website: "spam" }), deps: h.deps });
  check("rejected silently", out, { sent: false, reason: "honeypot", status: 200, stored: false });
  check("no record written", h.state.created, 0);
  check("no email sent", h.state.emails, 0);
}

console.log("\n— Turnstile —");
{
  const h = harness();
  const out = await runEnquirySubmission({ input: input({ turnstileToken: "forged" }), deps: h.deps });
  check("invalid token rejected", out, { sent: false, reason: "challenge", status: 403, stored: true });
  check("invalid token: enquiry still saved", h.state.created, 1);
  check("invalid token: no email", h.state.emails, 0);
}
{
  const h = harness();
  const out = await runEnquirySubmission({ input: input({ turnstileToken: undefined }), deps: h.deps });
  check("missing token rejected", out, { sent: false, reason: "challenge", status: 403, stored: true });
  check("missing token: no email", h.state.emails, 0);
}

console.log("\n— email failure after the record is written —");
{
  const h = harness({ emailWorks: false });
  const out = await runEnquirySubmission({ input: input(), deps: h.deps });
  check("reports email failure", out, { sent: false, reason: "email_failed", status: 502, stored: true });
  check("record is kept", h.state.created, 1);
  check("record is present", h.state.records.length, 1);
}

console.log("\n— retry reuses the original record —");
{
  const h = harness({ emailWorks: false });
  const first = await runEnquirySubmission({ input: input(), deps: h.deps });
  h.state.emailWorks = true;
  const retry = await runEnquirySubmission({ input: input(), deps: h.deps });
  check("first attempt failed", first.reason, "email_failed");
  check("retry delivered", retry, { sent: true, status: 200, stored: true });
  check("still exactly one record written", h.state.created, 1);
  check("still exactly one record stored", h.state.records.length, 1);
  check("email delivered once", h.state.emails, 1);
}

console.log("\n— duplicate submission prevention —");
{
  const h = harness();
  await runEnquirySubmission({ input: input(), deps: h.deps });
  await runEnquirySubmission({ input: input(), deps: h.deps });
  await runEnquirySubmission({ input: input(), deps: h.deps });
  check("three sends, one record", h.state.created, 1);
  check("three sends, one stored record", h.state.records.length, 1);
}

console.log("\n— per-sender limit —");
{
  const h = harness({ records: seed(ENQUIRY_LIMITS.perEmail, "student@example.com") });
  const out = await runEnquirySubmission({ input: input(), deps: h.deps });
  check(`allowed at ${ENQUIRY_LIMITS.perEmail} existing`, out.sent, true);
}
{
  const h = harness({ records: seed(ENQUIRY_LIMITS.perEmail + 1, "student@example.com") });
  const out = await runEnquirySubmission({ input: input(), deps: h.deps });
  check(`blocked at ${ENQUIRY_LIMITS.perEmail + 1} existing`, out, {
    sent: false,
    reason: "rate_limited",
    status: 429,
    stored: false,
  });
  check("blocked submission writes nothing", h.state.created, 0);
  check("blocked submission sends nothing", h.state.emails, 0);
}

console.log("\n— global limit —");
{
  const h = harness({ records: seed(ENQUIRY_LIMITS.global) });
  const out = await runEnquirySubmission({ input: input(), deps: h.deps });
  check(`allowed at ${ENQUIRY_LIMITS.global} existing`, out.sent, true);
}
{
  const h = harness({ records: seed(ENQUIRY_LIMITS.global + 1) });
  const out = await runEnquirySubmission({ input: input(), deps: h.deps });
  check(`blocked at ${ENQUIRY_LIMITS.global + 1} existing`, out.reason, "rate_limited");
  check("global limit blocks a fresh sender too", h.state.created, 0);
}

console.log("\n— direct callers cannot bypass the limits —");
{
  const h = harness();
  const results = [];
  for (let i = 0; i < 6; i++) {
    const out = await runEnquirySubmission({
      input: input({ submissionId: `direct-caller-${i}` }),
      deps: h.deps,
    });
    results.push(out.sent ? "sent" : out.reason);
  }
  check("first four accepted", results.slice(0, 4), ["sent", "sent", "sent", "sent"]);
  check("fifth blocked by the per-sender limit", results[4], "rate_limited");
  check("sixth blocked", results[5], "rate_limited");
  check("only four records written", h.state.created, 4);
  check("only four emails sent", h.state.emails, 4);
}

console.log("\n— a retry is never blocked by its own record —");
{
  const h = harness({ records: seed(ENQUIRY_LIMITS.perEmail + 1, "student@example.com") });
  const out = await runEnquirySubmission({
    input: input({ submissionId: "seed-0" }),
    deps: h.deps,
  });
  check("retry at the limit still delivers", out.sent, true);
  check("retry at the limit writes no new record", h.state.created, 0);
}

console.log("\n— submission identifier —");
check("uuid accepted", isValidSubmissionId("11111111-2222-3333-4444-555555555555"), true);
check("short value rejected", isValidSubmissionId("abc"), false);
check("spaces rejected", isValidSubmissionId("not a valid id"), false);
check("empty rejected", isValidSubmissionId(""), false);
check("generated identifier is valid", isValidSubmissionId(newSubmissionId()), true);

console.log(`\n${failures === 0 ? "ALL PASS" : `${failures} FAILURES`}`);
process.exit(failures === 0 ? 0 : 1);