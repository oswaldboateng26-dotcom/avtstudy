import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { isBetaCourse } from "@/lib/catalogue";
import { courseSlug, isPreviewReady, topicSlug } from "@/lib/publicTopics";
import { isLeaderboardVisible, toLeaderboardRow } from "@/lib/leaderboard";
import { buildStudyAssistantPrompt } from "@/lib/assistantLogic";
import { recordCall } from "@/lib/rateLimit.server";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().max(4000),
});

/**
 * The in-app study assistant. Scoped to the subject, specification and topic the
 * student is working in, so it answers about their course rather than in general.
 */
export const askAssistant = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      subject: z.string().max(160),
      awardingBody: z.string().max(80),
      specCode: z.string().max(40).optional(),
      qualificationType: z.string().max(40),
      topic: z.string().max(200).optional(),
      specRef: z.string().max(60).optional(),
      notes: z.string().max(6000).optional(),
      history: z.array(messageSchema).max(10).optional(),
      question: z.string().min(1).max(1500),
    }),
  )
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const service = base44.asServiceRole;

    // Tutor calls spend model credits, so they have a separate per-student
    // hourly budget in addition to the platform-wide activity ceiling.
    if (!(await recordCall(service, context.user.id, "assistant"))) {
      throw Object.assign(new Error("You have used your study assistant allowance for this hour. Try again a little later."), { status: 429 });
    }

    const prompt = buildStudyAssistantPrompt(data);
    const answer = await service.integrations.Core.InvokeLLM({
      prompt,
      model: "gpt_6_luna",
    });

    return {
      answer: typeof answer === "string" ? answer : answer?.response || "The assistant could not answer just now. Please try again.",
      model: "GPT-6",
    };
  });

/**
 * Leaderboard rows for the signed-in student. Reads profiles with the service
 * role (profiles are private to their owner) but returns only the fields a
 * leaderboard shows, and only for students who have not opted out.
 */
export const getLeaderboards = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ scope: z.enum(["global", "school", "year12", "year13"]) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const me = context.user;

    const [page, mine] = await Promise.all([
      base44.asServiceRole.entities.StudentProfile.list("-xp", 400),
      base44.asServiceRole.entities.StudentProfile.filter({ user_id: me.id }, { limit: 1 }),
    ]);
    const all = Array.isArray(page) ? page : page?.items || [];
    const profile = (Array.isArray(mine) ? mine : mine?.items || [])[0] || null;

    const rows = all
      // Opt-in only: a student appears here after choosing to, never by default.
      .filter(isLeaderboardVisible)
      // A profile counts only when the student created it themselves. A row whose
      // creator is someone else was written for another user, so it is ignored.
      .filter((profile) => !profile.created_by_id || profile.created_by_id === profile.user_id)
      // One row per student, keeping the oldest profile, so a duplicate cannot
      // add a second entry to the board.
      .filter((profile, index, list) => list.findIndex((other) => other.user_id === profile.user_id) === index)
      .map(toLeaderboardRow);

    const school = (profile?.school || "").trim().toLowerCase();
    const year = (profile?.study_year || "").toLowerCase();

    const scoped = rows.filter((r) => {
      if (data.scope === "school") return Boolean(school) && r.school.trim().toLowerCase() === school;
      if (data.scope === "year12") return r.year.toLowerCase().startsWith("year 12");
      if (data.scope === "year13") return r.year.toLowerCase().startsWith("year 13");
      return true;
    });

    scoped.sort((a, b) => b.xp - a.xp);
    const rank = scoped.findIndex((r) => r.user_id === me.id);
    const you = rank >= 0 ? scoped[rank] : null;

    return {
      scope: data.scope,
      rows: scoped.slice(0, 25).map((r, i) => ({ ...r, rank: i + 1, isYou: r.user_id === me.id })),
      you: you ? { rank: rank + 1, xp: you.xp, streak: you.streak } : { rank: null, xp: profile?.xp || 0, streak: profile?.streak_count || 0 },
      total: scoped.length,
      hasSchool: Boolean(school),
      year,
    };
  });

/**
 * The public outline of the course that is actually open: official component
 * names and official topic titles, so a visitor can see what the course covers
 * before creating an account. The titles are the specification's own; the
 * lessons, cards and questions written by AVT Study are labelled as ours.
 */
export const getBetaCourseOutline = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();

  const specPage = await base44.entities.Specification.filter(
    { qualification_type: "t_level", verification_status: "published" },
    { limit: 50 },
  );
  const specs = Array.isArray(specPage) ? specPage : specPage?.items || [];
  const spec = specs.find((s) => isBetaCourse(s));
  if (!spec) return null;

  const [componentPage, topicPage] = await Promise.all([
    base44.entities.SpecComponent.filter({ specification_id: spec.id }, { limit: 20 }),
    base44.entities.Topic.filter({ specification_id: spec.id, status: "published" }, { limit: 100 }),
  ]);
  const components = Array.isArray(componentPage) ? componentPage : componentPage?.items || [];
  const topics = Array.isArray(topicPage) ? topicPage : topicPage?.items || [];

  return {
    spec: {
      name: spec.subject_name,
      slug: courseSlug(spec),
      awarding_body: spec.awarding_body,
      code: spec.code,
      title: spec.title,
    },
    components: components
      .slice()
      .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
      .map((c) => ({
        id: c.id,
        name: c.name,
        weight: c.weight,
        topics: topics
          .filter((t) => t.component_id === c.id || t.component_name === c.name)
          .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
          .map((t) => ({
            id: t.id,
            title: t.title,
            spec_ref: t.spec_ref,
            preview: isPreviewReady(t) ? topicSlug(t) : null,
          })),
      }))
      .filter((c) => c.topics.length > 0),
  };
});