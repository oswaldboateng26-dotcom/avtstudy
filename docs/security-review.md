# AVT Study — final pre-publication security and permissions review

**Date:** 31 December 2026
**App:** https://avtstudy.co.uk (published 30 December 2026; editor changes pending publication)
**Scope:** administrator permissions, account deletion and privacy, server-side permission enforcement, security scan, regression testing.
**What this review did not do:** no account was deleted, no administrator was demoted, no historical student record was changed, no branding was touched, no test was disabled, and nothing was published.

---

## 1. Administrator permissions

### 1.1 The six accounts, with evidence of administrative work

Evidence is the count of records each account has written in administrator-only collections (course drafts, criteria, coverage, evidence audits, lesson answers, institutions, teacher profiles, study-session audits), read live on 31 December 2026.

| Account | Created | Admin records written | Student activity | Assessment |
| --- | --- | --- | --- | --- |
| emmanuellaboatengucl@gmail.com (Emmanuella Boateng) | 6 Dec | **1,207** — 500 course drafts, 500 evidence audits, 202 lesson answers, 4 coverage rows, 1 institution | 1 profile, 4 enrolments | Owner. Actively performs administrative work. |
| oswaldboateng26@gmail.com (Oswald) | 7 Dec | **71** — 38 criteria, 16 study-session audits, 15 coverage rows, 2 teacher profiles | 1 profile, 1 enrolment | Active second reviewer: verification, coverage and audit work. |
| zcjtekb@ucl.ac.uk | 7 Dec | 0 | 1 profile, 2 enrolments | Student only. |
| jferritto4@gmail.com (Jaeden Ferritto) | 12 Dec | 0 | 1 profile, 1 enrolment | Student only. |
| 21jaefer@lsu.camden.sch.uk (Jaeden Ferritto) | 17 Dec | 0 | 1 profile, 1 enrolment | Student only. |
| akwasi325@icloud.com | 14 Dec | 0 | 1 profile, 1 enrolment | Student only. |

### 1.2 Duplicate identities

**Jaeden Ferritto holds two accounts:** `jferritto4@gmail.com` (12 Dec) and `21jaefer@lsu.camden.sch.uk` (17 Dec). Both are administrators, both have their own profile and one enrolment each, and neither has performed any administrative work. The school address looks like the student account and the Gmail address like a personal duplicate. **Two accounts mean two separate progress records, two leaderboard entries and two administrator seats for one person.** No account has been merged or removed.

### 1.3 Minimum necessary permissions

Only two people need administrator rights — the two who actually use them:

- **Emmanuella Boateng** — keep administrator. Sole owner of the content pipeline and the only account that writes course drafts and evidence audits.
- **Oswald Boateng** — keep administrator. Criteria, coverage and study-session audits are administrator-only writes; the role is required for that work.
- **zcjtekb, akwasi325, and both Jaeden Ferritto accounts** — recommended: standard `user`. None has written a single administrator record, and every administrator can read and change every student's records, manage users and open unpublished content. **No change has been made; this needs your explicit approval.**

If a reviewer needs to inspect unpublished content without full administrator rights, that requires a role the platform does not have (only `admin` and `user` exist). The honest options are: keep them as administrators, or give them a temporary administrator seat that is removed after review.

### 1.4 Safer separation between administrators, teachers and students

The platform already has the right shape for this, and it is worth keeping deliberately:

- **Administrators** (`role: admin`) — content, coverage, users, unpublished material. Keep this to the two content owners. Administrator rights are never needed to teach.
- **Teachers** — a separate `TeacherProfile` record, created by an administrator and set `pending → active`. Teacher permissions come from that record and are re-checked on the server, not from `role`. Two active teacher accounts exist (Daniel and Oswald), neither of which is one of the six administrator logins, so teaching and administration are already separate logins.
- **Students** (`role: user`) — their own records only, enforced by row-level rules and by server functions.
- **Recommendation:** nobody teaches from an administrator login; teacher accounts are provisioned per person and suspended when someone leaves; administrator rights are reviewed at the start of each term.

---

## 2. Account deletion and privacy

### 2.1 What the deletion now removes

Verified in the deletion handler: every class is left first (so no teacher keeps access), then enrolments, topic progress, lesson progress, custom flashcards, card reviews, study sessions, plan items, achievements, assistant conversations, rate-limit/activity rows, and finally the student profile.

### 2.2 What is retained, and why

| Retained | Reason | Risk |
| --- | --- | --- |
| The sign-in account (email, authentication record) | Authentication is platform-owned; app code cannot delete a user. | The person can sign back in and start a fresh profile. |
| The profile photograph file | Stored as a public object at a permanent URL; the app holds only the URL. | The image stays reachable by anyone who has the link. **See 2.3.** |
| The class record of the membership | Teachers need an accurate roster history; the row is marked left/removed, not deleted. | Holds an opaque user id and the class name. |
| Administrator-only quality-check copies of study sessions | These preserve the original of records under review, so a correction can be audited. | Holds an opaque user id and study metadata — no name, no email. **See 2.5.** |

### 2.3 Can publicly stored profile photographs be deleted?

**Investigated.** The Base44 SDK does expose file deletion — `DeleteFile({ file_id })`, alongside `ListFiles`, `UpdateFile` and `SetFilesVisibility`. But all of them are marked *internal / alpha developer preview* and **require file buckets to be enabled for the app**, and they take a stable `file_id` that is only returned by bucket uploads or `ListFiles`. This app uploaded avatars with `UploadPublicFile`, which returns only a public URL, and it has never stored a `file_id`.

So, today: **there is no supported, stable mechanism this app can call to delete an already-uploaded profile photograph.** The alpha endpoint is not something to depend on for a live privacy promise, and the app cannot supply the identifier it needs.

**Privacy implications:** a student who deletes their data is told their profile is gone, and it is — but the image file itself remains at a public address that anyone holding the link can open, indefinitely.

**Recommended safe alternative (needs your approval, not implemented):** store new profile photographs privately (`UploadPrivateFile`, storing the `file_uri`) and render them through short-lived signed links (`CreateFileSignedUrl`). A private file can be revoked, so deletion becomes real. This changes how avatars are stored and displayed on leaderboards, so it is a deliberate decision, not a quiet fix. In the meantime the deletion screen states plainly that the picture stays at its public link and invites the student to ask for its removal.

### 2.4 The additional App Users deletion step

Deleting study data does not delete the person. The account itself is removed separately, by an administrator or the app owner, from the dashboard's **App Users** page. The settings screen now says this explicitly, so a student is never told their account was deleted when only their study data was.

### 2.5 Can retained audit records identify students?

- The study-session audit rows hold an opaque account id, the specification and topic ids, minutes, XP and dates — **no name, no email, no free text**. Re-identification is possible only for an administrator who can also read the user table, which is the same person who already has full access.
- Class membership rows hold an opaque account id, the class name and consent details, readable only by administrators.
- **Conclusion: acceptable.** The audit trail cannot identify a student to anyone without administrator access, and the identifiers are the minimum needed to correct a record safely.

**One finding to note:** all 16 suspect study sessions under audit belong to three accounts — 13 to Oswald (administrator), 1 to Emmanuella (owner) and 2 to a single further account. They are test and reviewer activity, not ordinary student records, which means the historical-minutes question affects no real learner's totals.

---

## 3. Security verification

### 3.1 Server functions enforce permissions independently of the browser

Every server function was inspected. The pattern is consistent:

- All privileged functions use the sign-in middleware, which rejects anonymous callers before any work and sets the caller's identity from the request — never from the request body.
- **Five functions are deliberately public:** the two topic-preview readers, the enquiry form's protection check and its submission, and the V Level interest form. Each is bounded (length-capped inputs, fixed enums), each is rate-limited or bot-challenged, and none returns personal data or internal record ids.
- Administrator-only content functions re-check `role === "admin"` inside the handler (coverage, course drafts, teaching studio, exam sync, teacher provisioning and teacher status).
- Class functions require the caller to own the class, then require an **active, consented** membership before any student data is read.
- Student content functions load topics with the service role but pass every record through a single access rule that refuses anything not published unless the caller is an administrator.
- XP is awarded only inside server functions from server-judged results; the profile write path whitelists fields and cannot write XP, the streak or the owning account.
- Answers and model answers are never included in a payload until the student has committed.

### 3.2 Two-account isolation test (prepared, not yet executed)

Two accounts are needed: **Student A** and **Student B**, both enrolled on the same specification. Run in two separate browsers (or one normal and one private window).

| # | Check | Expected result |
| --- | --- | --- |
| 1 | Sign in as A. Note the topic and lesson URLs. | Lessons open normally. |
| 2 | Copy a topic URL; sign in as B; open the same URL. | Opens: published content is open to any signed-in student. |
| 3 | As B, call the lesson server function with **A's** topic progress id or A's record ids. | Refused — the server reads only the caller's own progress. |
| 4 | As B, try to read A's profile through the browser SDK (devtools). | Empty: the profile rule returns only the caller's own record. |
| 5 | As B, try to update A's profile record directly. | Refused by the entity rule (student writes are administrator-only). |
| 6 | As B, try to set `xp` or `streak_count` on your own profile. | Refused: those fields are not in the accepted field list, and the entity rejects student updates. |
| 7 | As B, request a lesson answer before answering. | The correct option is not in the payload; the server marks only a committed answer. |
| 8 | As B, open an unpublished topic URL directly (draft or awaiting verification). | "Not found" — refused server-side and hidden by the entity rule. |
| 9 | As B, list classes and class members through the browser SDK. | Empty: class and membership records are administrator-read only; students use the class functions, which return only their own classes. |
| 10 | As a teacher, open the roster for a class A is **not** in, then for A's class after A leaves. | First refused; after leaving, A disappears from the roster and the progress read returns "not in this class". |
| 11 | As A, leave the class; immediately as the teacher, reopen A's progress. | Refused at once — the read requires an active membership. |
| 12 | As A, open a class join code belonging to a class you teach. | Refused: you cannot join your own class. |

**Why this is not yet executed:** the workspace has no integration credits, so no invitation email can be sent, and creating test accounts is not something app code can do. The code paths above were verified by reading them; the live two-account pass still needs two real logins.

### 3.3 Leaving a class

Confirmed in code: leaving sets the membership to `left` (or `removed` for a teacher removal), and every read — roster, member progress, teacher class counts — filters to active memberships only. Access ends on the next request, not at the end of a session. One live class membership exists in the data and it is already removed.

---

## 4. Security scan

### 4.1 Exactly how to run it

1. Open the app's **dashboard** and go to the **Security** page.
2. The page shows the scan state — it currently reads **"Out of date"** because the app changed since the last scan.
3. Run the scan: **Scan issues** / **Check Security** in the *Scan issues* section.
4. Work through the findings list. Each finding opens panels for **Evidence**, **Impact** and **Attack Scenario**; use **Explore with AI** to understand one, and **Resolve with AI** / **Fix** to act on it.
5. Review **Vulnerable dependencies (Wiz)** in the same page, and optionally **Run Wiz Scan**.
6. A penetration test is available from the same page (**Tenzai penetration test → Run penetration test**).
7. For recurring scans across the workspace, **Workspace settings → Security Center** scans chosen apps on a schedule (1–2 credits per scanned app).

**Do not use "Acknowledge", "Hide list" or "Show lower-value findings" to make the report look clean** — those change presentation, not the app. A finding is closed only when the code changes or when it is genuinely not exploitable.

### 4.2 Current state and how it maps to this codebase

| Finding (as reported by the last scan) | Status |
| --- | --- |
| Leaderboard XP is awarded from client-computed values with no server-side validation (low) | **Fixed in code** in the previous session: XP and streaks are awarded only by server functions, and the profile entity refuses student writes to both. The scan predates the fix, so it still lists it — a re-run should clear it. |
| 2 backend functions can be called by anyone (low) | **By design, verified:** the public functions are the topic-preview readers, the enquiry form and the V Level interest form. Each is bounded, rate-limited or bot-challenged, and returns no personal data. These should be reviewed and then accepted, not hidden. |
| Join-code brute-force limiter is per-isolate memory, so distributed guessing is possible (low) | **Known and accepted for now.** The limiter is real but memory-scoped, so a distributed attack could exceed it. Mitigations already in place: codes are stored only as keyed hashes, are time-limited, capped by use count, revocable, and every redemption is checked against the class. A durable limiter needs shared storage; that is a follow-up item, not a launch blocker for a beta of this size. |

**Credits:** the scan and the Security Center both consume integration credits, and this workspace is currently out of them (reset 16 January 2027). The scan may not run until then or until the workspace is upgraded.

---

## 5. Regression testing

| Check | Result |
| --- | --- |
| Automated tests | **27 of 27 test files pass**, including the security, access, isolation, content and XP-integrity suites. No test was disabled or weakened. |
| Production build | **Passes.** |
| Changed files this review | One: the deletion explanation and confirmation text on the account settings screen. No layout, logic or data code changed. |
| Desktop, tablet, mobile | No layout code was touched, so no layout regression is possible from this review. The deletion section uses the same responsive two-column grid pattern as the rest of the page (single column on a phone). |
| Light and dark themes | The new text uses existing theme tokens (`bg-slate-50`, `text-slate-900`, `text-slate-600`), which are already remapped for dark and high contrast. No new colours were introduced. |
| Authentication, progress, XP, leaderboards, classes, deletion | Unchanged in behaviour. XP awards, leaderboard filtering, class membership checks and the deletion sequence are identical to the state that passed the suites above. |

A full signed-in journey (register, specialism, lesson, flashcards, practice, class join/leave, deletion) is best run by the Testing Agent against a dedicated test account — it needs a verification code delivered by email, which this workspace cannot send while credits are exhausted.

---

## 6. Unresolved risks

| Risk | Severity | Owner action |
| --- | --- | --- |
| Four administrator accounts belong to students and have never performed administrative work | **Medium** — every administrator can read and change all student data | Approve demotion to `user` |
| One person holds two administrator accounts | **Medium** — duplicate identity, duplicate progress | Decide which account to keep |
| Deleted students' profile photographs remain at public links | **Medium** — privacy promise is weaker than it reads | Approve moving avatars to private storage |
| Security scan is out of date; the XP finding has not been confirmed cleared | **Medium** — unverified | Run the scan (needs credits) |
| Join-code limiter is per-isolate memory | Low | Accept for beta, plan a durable limiter |
| Public topic-preview endpoint has returned 141 errors in production | Low/availability — no data exposure (it reads published catalogue only) | Investigate separately |
| Two-account isolation test not yet executed live | Medium — evidence gap | Run with two test logins |
| 13 official-resource records are attributed to a test service identity | Low — attribution only, content is correct | Cosmetic cleanup |

---

## 7. GO / NO-GO

**Recommendation: NO-GO for publishing the pending changes today.** Nothing found in the code is exploitable — the permission model holds, and the XP finding is fixed — but three pieces of evidence are missing and two decisions are yours:

**Required before publication**
1. Run the Security page scan and confirm the leaderboard-XP finding clears (needs credits, or 16 January).
2. Execute the two-account isolation test in §3.2 with two real logins.
3. Decide the administrator question: demote the four dormant accounts and resolve the duplicate identity.

**Recommended, not blocking**
4. Approve private storage for profile photographs so deletion is complete.
5. Investigate the public preview endpoint's production errors.
6. Plan a durable join-code limiter.

When items 1–3 are closed, this review becomes a **GO**: the server-side permission model, the unpublished-content rule, the class access rule and the XP protection all hold on inspection, the full test suite and the production build pass, and the account deletion screen now states exactly what is deleted and what is kept.
