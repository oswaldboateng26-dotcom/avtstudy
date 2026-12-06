import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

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

    const prompt = `You are a post-16 study assistant inside a revision platform used by students in England aged 16-19. You help with A Level and T Level content.

CONTEXT
${contextBlock}

RULES
- Stay within this subject and, where given, this topic. If the student asks about something outside it, answer briefly and steer back.
- Explain clearly and concisely. Use short paragraphs, and use numbered steps or bullet points where they help.
- Do not invent specification requirements, assessment weightings, exam dates or examiner guidance. If you are not certain what the specification requires, say so plainly and suggest the student checks the official specification.
- Never fabricate citations, page numbers or quotes from the specification.
- Encourage active recall: end most replies with one short question that tests the student on what you just explained, or invite them to try a step themselves.
- Distinguish clearly between official specification content and your own explanation — for example "This is my explanation, not the specification's wording".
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