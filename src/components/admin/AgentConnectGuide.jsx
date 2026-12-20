import { useState } from "react";
import { Check, Copy, KeyRound, Link2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * How to connect an AI assistant to this app's MCP server.
 *
 * Content only: it carries no page chrome of its own, so it sits inside the
 * admin area's layout without being rewritten.
 */
const SERVER_URL = "https://avtstudy.co.uk/api/mcp";

const STEPS = [
  {
    title: "Open your AI assistant's connector settings",
    body: "In Claude, ChatGPT, Cursor or any other client that supports remote MCP servers, go to the place where you add a custom connector or MCP server.",
  },
  {
    title: "Add a remote server and paste the address",
    body: "Choose the option for a remote (URL) server rather than a local command, then paste the address below.",
  },
  {
    title: "Sign in and approve access",
    body: "The client opens AVT Study in a browser window. Sign in with your normal account, then approve the request on the consent screen.",
  },
  {
    title: "Check the tools and start asking",
    body: 'The assistant lists the tools it now has. Ask it something like "which of my classes has the lowest progress?" and it will call the right tool.',
  },
];

export default function AgentConnectGuide() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(SERVER_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          Server address
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <code className="rounded-md bg-slate-100 px-2.5 py-1.5 font-mono text-[0.8125rem] text-slate-800">{SERVER_URL}</code>
          <Button variant="outline" size="sm" onClick={copy} className="h-9 rounded-md">
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        <p className="mt-3 text-[0.875rem] leading-relaxed text-slate-600">
          The server only answers on the published site, and it requires a sign-in: nothing is readable without an account.
        </p>
      </div>

      <ol className="space-y-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[0.75rem] font-bold text-ink">
              {i + 1}
            </span>
            <div>
              <h3 className="text-[0.9375rem] font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-slate-600">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-slate-900">
            <ShieldCheck className="h-4 w-4 text-mastery" aria-hidden="true" />
            What the assistant can reach
          </p>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-slate-600">
            Only what that person's own account can already open in the app. A student's assistant sees that student's own records; a teacher's sees that teacher's
            classes and students. Nothing widens because an assistant is asking.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-slate-900">
            <KeyRound className="h-4 w-4 text-slate-500" aria-hidden="true" />
            Removing access
          </p>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-slate-600">
            Delete the connector in the AI assistant, or sign out of the app, and the connection stops working. If the app's available tools change, reconnect so the
            client picks up the new list.
          </p>
        </div>
      </div>
    </div>
  );
}