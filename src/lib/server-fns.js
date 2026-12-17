import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { isBetaCourse } from "@/lib/catalogue";
import { courseSlug, isPreviewReady, topicSlug } from "@/lib/publicTopics";
import { isLeaderboardVisible, leaderboardName } from "@/lib/leaderboard";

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

    const contextBlock = [
      `Qualification: ${data.qualificationType}`,
      `Subject: ${data.subject}`,
      `Awarding organisation: ${data.awardingBody}${data.specCode ? ` (specification ${data.specCode})` : ""}`,
      data.topic ? `Current topic: ${data.topic}${data.specRef ? ` (specification reference ${data.specRef})` : ""}` : "",
      data.notes ? `The student's revision notes for this topic:\n${data.notes.slice(0, 4000)}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const transcript = (data.history || [])
      .map((m) => `${m.role === "user" ? "Student" : "You"}: ${m.content}`)
      .join("\n\n");

    const prompt = `You are a post-16 study assistant inside a revision platform used by students in England aged 16-19. You help with A Level and T Level content.

CONVERSATION SO FAR
${transcript || "This is the opening message of the conversation."}

CONTEXT
${contextBlock}

RULES
- Stay within this subject and, where given, this topic. If the student asks about something outside it, answer briefly and steer back.
- Explain clearly and concisely. Use short paragraphs, and use numbered steps or bullet points where they help.
- Do not invent specification requirements, assessment weightings, exam dates or examiner guidance. If you are not certain what the specification requires, say so plainly and suggest the student checks the official specification.
- Never fabricate citations, page numbers or quotes from the specification.
- Encourage active recall: end most replies with one short question that tests the student on what you just explained, or invite them to try a step themselves.
- Distinguish clearly between official specification content and your own explanation — for example "This is my explanation, not the specification's wording".
- Write in Markdown so it displays as formatted text: "## " for a short section heading only when the reply has two or more distinct parts, **bold** for key terms and figures, "- " for bullet points, and numbered steps for processes. Never use asterisks, hashes or underscores as decoration, never wrap a whole sentence in asterisks, and never leave stray symbols in the text.
- Do not use tables. Present figures and calculations as short lines or bullet points.
- You are in an ongoing conversation. Read the earlier turns: do not repeat what you have already explained, refer back to the student's own words and their mistakes, and treat a short follow-up such as "why?" or "what about the other one?" as continuing the same thread.
- End most replies with one short question that checks the student has followed you or moves them on — asking them to apply the idea, predict a result or attempt the next step. One question, not several.
- Keep replies under about 300 words unless the student asks for a longer worked solution.
- Never claim to give an official mark. If you comment on an answer, describe what a strong answer would contain.

STUDENT MESSAGE
${data.question}`;

    const answer = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt,
      model: "gemini_3_flash",
    });

    return { answer: typeof answer === "string" ? answer : answer?.response || "The assistant could not answer just now. Please try again." };
  });

const MARK_SCHEMA = {
  type: "object",
  properties: {
    awarded: { type: "number", description: "Marks awarded, a whole number from 0 to the total" },
    total: { type: "number", description: "Marks available for this question" },
    verdict: { type: "string", description: "One sentence telling the student where they stand" },
    strengths: { type: "array", items: { type: "string" }, description: "Points the answer did make" },
    missed: { type: "array", items: { type: "string" }, description: "Points a strong answer needed that are missing" },
    improve: { type: "string", description: "The single most useful thing to do next" },
  },
  required: ["awarded", "total", "verdict", "strengths", "missed", "improve"],
};

/**
 * Marks a written answer against the question's own mark points, the way the
 * exam requires, and returns what the student did and did not earn. Signed-in
 * only: it spends AI credits, so an anonymous caller must never reach it.
 */
export const markAnswer = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      prompt: z.string().min(1).max(2000),
      answer: z.string().min(1).max(3000),
      modelAnswer: z.string().max(4000).optional(),
      markPoints: z.array(z.string().max(400)).max(15).optional(),
      marks: z.number().min(1).max(40).optional(),
      type: z.string().max(40).optional(),
      topic: z.string().max(200).optional(),
      specRef: z.string().max(60).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const total = data.marks || 4;

    const prompt = `You are an experienced post-16 examiner marking a student's answer against a mark scheme.

QUESTION
${data.prompt}

MARKS AVAILABLE
${total}

${data.topic ? `TOPIC: ${data.topic}${data.specRef ? ` (specification reference ${data.specRef})` : ""}` : ""}
${data.type ? `QUESTION TYPE: ${data.type}` : ""}

MARK SCHEME POINTS (award one mark per point a strong answer makes; these are the points that earn credit)
${(data.markPoints || []).map((p, i) => `${i + 1}. ${p}`).join("\n") || "No explicit points were recorded — use your knowledge of what this question and topic require at this level."}

MODEL ANSWER
${data.modelAnswer || "None recorded."}

STUDENT ANSWER
${data.answer}

HOW TO MARK
- Award marks only for what the student actually wrote. Never award a mark for something they did not say.
- Award at most ${total} marks, in whole numbers.
- Mark the way this qualification does: a point made earns its mark; a correct method with an arithmetic slip still earns method marks; unsupported assertions earn nothing.
- Do not rewrite the student's answer. Judge it.
- "strengths" lists the points they did earn, quoting their own wording where you can. "missed" lists the mark scheme points they did not make, phrased so the student can see what to add. Never invent a requirement that is not in the question or the scheme.
- "improve" is one concrete instruction for their next attempt.
- Write plainly, in British English, addressed to the student as "you". No praise padding.`;

    const raw = await context.getBase44().asServiceRole.integrations.Core.InvokeLLM({
      prompt,
      model: "gemini_3_flash",
      response_json_schema: MARK_SCHEMA,
    });

    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    const awarded = Math.max(0, Math.min(total, Math.round(Number(parsed?.awarded) || 0)));

    return {
      awarded,
      total,
      verdict: String(parsed?.verdict || "").slice(0, 300),
      strengths: (parsed?.strengths || []).slice(0, 12).map((s) => String(s).slice(0, 300)),
      missed: (parsed?.missed || []).slice(0, 12).map((s) => String(s).slice(0, 300)),
      improve: String(parsed?.improve || "").slice(0, 400),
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
      .map((p) => ({
        id: p.id,
        user_id: p.user_id,
        name: leaderboardName(p),
        school: p.school || "",
        year: p.study_year || "",
        xp: p.xp || 0,
        streak: p.streak_count || 0,
        avatar_url: p.avatar_url || "",
      }));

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
    base44.entities.Topic.filter({ specification_id: spec.id }, { limit: 100 }),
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