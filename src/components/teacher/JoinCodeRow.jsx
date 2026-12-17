import RevokeJoinCodeButton from "@/components/teacher/RevokeJoinCodeButton";
import { formatJoinCodeExpiry, joinCodeState, joinCodeUsage } from "@/lib/joinCodeDisplay";

/** One code's state, usage and expiry. Only an active code can be revoked. */
export default function JoinCodeRow({ code, classId }) {
  const state = joinCodeState(code.state);

  return (
    <li className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${state.className}`}>
            {state.label}
          </span>
          <span className="text-[0.8125rem] text-slate-700">{joinCodeUsage(code)}</span>
        </div>
        <p className="mt-1 text-[11.5px] text-slate-500">
          Expires {formatJoinCodeExpiry(code.expires_at)}
        </p>
      </div>

      {code.state === "active" && <RevokeJoinCodeButton codeId={code.id} classId={classId} />}
    </li>
  );
}