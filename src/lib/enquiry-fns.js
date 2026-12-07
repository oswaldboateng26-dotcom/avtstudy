import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ENQUIRY_INBOX = "hello@avtstudy.co.uk";

const EnquiryInput = z.object({
  name: z.string().max(120).optional(),
  email: z.string().email().max(200),
  institution: z.string().max(160).optional(),
  role: z.string().max(40).optional(),
  topic: z.string().max(40).optional(),
  message: z.string().min(1).max(4000),
  // Honeypot: a real visitor never fills this in.
  website: z.string().max(200).optional(),
});

const escape = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Emails a submitted enquiry to the team inbox. The recipient is fixed here, so
 * nothing a visitor sends can redirect the message anywhere else.
 */
export const notifyEnquiry = createServerFn({ method: "POST" })
  .validator(EnquiryInput)
  .handler(async ({ data, context }) => {
    if (data.website) return { sent: false };

    const rows = [
      ["Name", data.name || "—"],
      ["Email", data.email],
      ["Role", data.role || "—"],
      ["School or college", data.institution || "—"],
      ["Topic", data.topic || "general"],
    ];

    const text = [
      "New enquiry from the AVT Study website",
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      "Message:",
      data.message,
    ].join("\n");

    const html = `
      <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#211F18;line-height:1.55">
        <h2 style="margin:0 0 12px;font-size:17px">New enquiry from the website</h2>
        <table style="border-collapse:collapse;font-size:14px">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="padding:4px 16px 4px 0;color:#6b6557">${escape(label)}</td><td style="padding:4px 0;font-weight:600">${escape(value)}</td></tr>`,
            )
            .join("")}
        </table>
        <p style="margin:16px 0 6px;font-size:13px;color:#6b6557">Message</p>
        <p style="margin:0;white-space:pre-wrap;font-size:14px">${escape(data.message)}</p>
        <p style="margin:20px 0 0;font-size:12px;color:#6b6557">Reply directly to ${escape(data.email)}.</p>
      </div>`;

    await context.getBase44().asServiceRole.integrations.Core.SendEmail({
      to: ENQUIRY_INBOX,
      subject: `Website enquiry · ${data.topic || "general"} · ${data.name || data.email}`,
      text,
      html,
      category: "transactional",
    });

    return { sent: true };
  });