import { createFileRoute } from "@tanstack/react-router";
import AgentConnectGuide from "@/components/admin/AgentConnectGuide";

export const Route = createFileRoute("/_authed/admin/ai-access")({
  head: () => ({ meta: [{ title: "AI access | AVT Study" }] }),
  component: AdminAiAccess,
});

function AdminAiAccess() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-[1.0625rem] font-semibold text-slate-900">Connecting an AI assistant</h2>
        <p className="mt-1 max-w-2xl text-[0.875rem] leading-relaxed text-slate-600">
          The app runs a model context protocol server, so an AI assistant can read and act on app data on behalf of whoever signs in. Point the client at the
          address below and approve the request once.
        </p>
      </div>

      <AgentConnectGuide />
    </div>
  );
}