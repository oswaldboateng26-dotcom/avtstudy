import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** The code entry step. Nothing is looked up until the student asks for it. */
export default function JoinCodeForm({ code, onCodeChange, onSubmit, busy }) {
  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-5">
      <label htmlFor="join-code" className="text-[0.875rem] font-semibold text-ink">
        Class code
      </label>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
        Eight characters, given to you by your teacher. Capital letters and numbers only.
      </p>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <Input
          id="join-code"
          value={code}
          onChange={(event) => onCodeChange(event.target.value)}
          placeholder="ABCD2345"
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          maxLength={40}
          className="h-11 font-mono text-base uppercase tracking-[0.18em]"
        />
        <Button type="submit" disabled={busy || !code.trim()} className="h-11 rounded-md px-6">
          {busy ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Checking
            </>
          ) : (
            "Find my class"
          )}
        </Button>
      </div>
    </form>
  );
}