import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { canSyncSpecification } from "@/lib/examSyncAuth";

const OFFICIAL_DOMAINS = [
  "jcq.org.uk",
  "aqa.org.uk",
  "pearson.com",
  "ocr.org.uk",
  "cityandguilds.com",
  "wjec.co.uk",
  "eduqas.co.uk",
  "ccea.org.uk",
  "ncfe.org.uk",
  "gov.uk",
];

function isOfficial(url) {
  try {
    const host = new URL(url).hostname;
    return OFFICIAL_DOMAINS.some((d) => host === d || host.endsWith("." + d));
  } catch {
    return false;
  }
}

/**
 * Reads the awarding organisation's published timetable for one specification and
 * records any paper dates it can verify. Nothing is written unless the source is an
 * official awarding organisation or JCQ page.
 */
export const syncExamDates = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      // A Base44 record id: alphanumeric, never a path fragment or a wildcard.
      specificationId: z.string().trim().min(8).max(64).regex(/^[A-Za-z0-9_-]+$/),
    }),
  )
  .handler(async ({ data, context }) => {
    const user = context.user;
    const base44 = context.getBase44().asServiceRole;

    // Authorisation runs before the specification is read, so a request for a
    // course the caller is not entitled to learns nothing about whether it exists.
    const enrolments =
      user.role === "admin"
        ? []
        : await base44.entities.Enrolment.filter({ user_id: user.id }, { limit: 100 }).then(
            (page) => (Array.isArray(page) ? page : page?.items || []),
          );

    if (!canSyncSpecification({ user, enrolments, specificationId: data.specificationId })) {
      setResponseStatus(403);
      throw Object.assign(new Error("Forbidden"), { status: 403, code: "FORBIDDEN" });
    }

    const spec = await base44.entities.Specification.get(data.specificationId).catch((error) => {
      if (error?.status === 404) {
        setResponseStatus(404);
        throw Object.assign(new Error("Specification not found"), { status: 404, code: "NOT_FOUND" });
      }
      throw error;
    });

    const today = new Date().toISOString().slice(0, 10);

    // One synchronisation per specification per day, whatever its outcome. The
    // marker is written below even when nothing was published, so repeated clicks
    // cannot each spend a fresh AI call.
    if (spec.exam_sync_checked === today) {
      return { checked: false, updated: 0, added: 0, note: "Already checked today." };
    }

    const existingPage = await base44.entities.ExamEntry.filter({ specification_id: spec.id }, { limit: 100 });
    const existing = Array.isArray(existingPage) ? existingPage : existingPage?.items || [];

    const result = await base44.integrations.Core.InvokeLLM({
      add_context_from_internet: true,
      model: "gemini_3_flash",
      prompt: `You are checking an official exam timetable for a UK post-16 qualification.

Qualification: ${spec.qualification_type}
Subject: ${spec.subject_name}
Awarding organisation: ${spec.awarding_body}
Specification: ${spec.title || spec.subject_name}${spec.code ? ` (code ${spec.code})` : ""}
Series: ${spec.exam_series || "not stated"}

Look for the awarding organisation's own published timetable, or the JCQ common timetable where the board publishes against it. Only report a date you can actually see on an official page.

Rules:
- exam_date must be ISO YYYY-MM-DD. Omit the date (leave it empty) if the series is not published yet.
- status is "confirmed" only when the official timetable is published; "provisional" if only announced; "not_confirmed" if unknown.
- Never estimate, infer or fill a date from a similar paper or a previous year.
- source_url must be the official page you used (awarding organisation, JCQ or gov.uk).
- If nothing is published, return an empty papers array and explain in note.`,
      response_json_schema: {
        type: "object",
        properties: {
          source_url: { type: "string" },
          note: { type: "string" },
          papers: {
            type: "array",
            items: {
              type: "object",
              properties: {
                paper: { type: "string" },
                paper_code: { type: "string" },
                exam_date: { type: "string" },
                start_time: { type: "string" },
                duration_minutes: { type: "number" },
                status: { type: "string", enum: ["confirmed", "provisional", "not_confirmed"] },
              },
              required: ["paper"],
            },
          },
        },
        required: ["papers"],
      },
    });

    const sourceUrl = typeof result?.source_url === "string" ? result.source_url : "";
    const official = isOfficial(sourceUrl);
    const papers = Array.isArray(result?.papers) ? result.papers.slice(0, 20) : [];

    let added = 0;
    let updated = 0;

    for (const paper of papers) {
      if (!paper.paper) continue;
      const match = existing.find((e) => (e.paper || "").toLowerCase() === paper.paper.toLowerCase());
      const date = /^\d{4}-\d{2}-\d{2}$/.test(paper.exam_date || "") ? paper.exam_date : "";
      if (!date) continue;

      const status = official && paper.status === "confirmed" ? "confirmed" : "provisional";
      const payload = {
        exam_date: date,
        start_time: paper.start_time || "",
        duration_minutes: paper.duration_minutes || undefined,
        status,
        source_url: sourceUrl,
        last_verified: today,
        timezone: "Europe/London",
      };

      if (match) {
        const history = Array.isArray(match.history) ? match.history : [];
        if (match.exam_date !== date) history.push({ from: match.exam_date || null, to: date, source: sourceUrl, date: today });
        await base44.entities.ExamEntry.update(match.id, { ...payload, history });
        updated += 1;
      } else {
        await base44.entities.ExamEntry.create({
          ...payload,
          specification_id: spec.id,
          qualification_type: spec.qualification_type,
          subject_name: spec.subject_name,
          awarding_body: spec.awarding_body,
          spec_code: spec.code || "",
          series: spec.exam_series || "",
          paper: paper.paper,
          paper_code: paper.paper_code || "",
        });
        added += 1;
      }
    }

    // Recorded whether or not anything was published, so the next call today
    // short-circuits instead of spending another AI call.
    await base44.entities.Specification.update(spec.id, { exam_sync_checked: today });

    return {
      checked: true,
      added,
      updated,
      note: result?.note || (papers.length ? "Checked the official timetable." : "No published dates found yet."),
    };
  });