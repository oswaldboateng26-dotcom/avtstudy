import { createFileRoute } from "@tanstack/react-router";
import { requireUserRoute } from "@/lib/auth-middleware";
import { importTLevelCourse } from "@/lib/importTLevel.server";
import { managementAndAdministration } from "@/lib/content/tlevel-management";
import { accounting } from "@/lib/content/tlevel-accounting";
import { digitalSoftwareDevelopment } from "@/lib/content/digital/software-development";
import { digitalDataAnalytics } from "@/lib/content/digital/data-analytics";
import { btecBusiness } from "@/lib/content/btec-business";

const COURSES = {
  "management-and-administration": managementAndAdministration,
  accounting,
  "digital-software-development": digitalSoftwareDevelopment,
  "digital-data-analytics": digitalDataAnalytics,
  "btec-business": btecBusiness,
};

/**
 * Loads a published T Level course into the database. Idempotent: rerunning it
 * refreshes content without duplicating topics, cards or questions.
 */
export const Route = createFileRoute("/api/import-tlevels")({
  server: {
    middleware: [requireUserRoute],
    handlers: {
      POST: async ({ request, context }) => {
        if (context.user?.role !== "admin") {
          return Response.json({ error: "Forbidden" }, { status: 403 });
        }

        let key = "management-and-administration";
        try {
          const body = await request.json();
          if (body && body.course) key = String(body.course);
        } catch {
          // no body: default to the first course
        }

        const course = COURSES[key];
        if (!course) {
          return Response.json({ error: "Unknown course", available: Object.keys(COURSES) }, { status: 400 });
        }

        const result = await importTLevelCourse(context.getBase44().asServiceRole, course);
        return Response.json({ course: key, ...result });
      },
    },
  },
});