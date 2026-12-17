import { useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatJoinCodeExpiry } from "@/lib/joinCodeDisplay";

/**
 * The plaintext code, shown once.
 *
 * It arrives from the server in the create response and lives only in the parent
 * component's state: nothing writes it to storage, a cookie or a log, and leaving
 * the page discards it.
 */
export default function JoinCodePlaintext({ result, onDismiss }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.code);
      setCopied(true);
      toast.success("Code copied.");
    } catch {
      toast.error("Could not copy automatically. Select the code and copy it.");
    }
  };

  return (
    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-900">
          New code — shown once
        </p>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-md p-1 text-amber-900 hover:bg-amber-100"
          aria-label="Dismiss the new code"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2 select-all break-all font-mono text-[1.5rem] font-semibold tracking-[0.2em] text-ink">
        {result.code}
      </p>

      <p className="mt-2 text-[0.8125rem] leading-relaxed text-amber-900">
        Share this with your students. Expires {formatJoinCodeExpiry(result.expires_at)} ·{" "}
        {result.max_uses} uses.
      </p>

      <Button
        type="button"
        variant="outline"
        onClick={copy}
        className="mt-3 h-10 gap-1.5 rounded-md bg-card"
      >
        {copied ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy code"}
      </Button>
    </div>
  );
}