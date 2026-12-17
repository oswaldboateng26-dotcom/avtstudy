import { topicStatus } from "@/lib/progressDisplay";

/** Topic-level status and aggregate check results — no individual answers. */
export default function StudentTopicProgress({ topics }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-card p-5">
      <h2 className="text-[0.9375rem] font-semibold text-ink">Topic progress</h2>

      <ul className="mt-3 space-y-2">
        {topics.map((topic, index) => {
          const badge = topicStatus(topic.status);
          return (
            <li
              key={`${topic.topic_title}-${index}`}
              className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="break-words text-[0.9375rem] font-medium text-ink">
                  {topic.topic_title || "Untitled topic"}
                </p>
                <p className="mt-0.5 text-[11.5px] text-slate-500">
                  {topic.questions_attempted
                    ? `${topic.questions_correct} of ${topic.questions_attempted} checks correct`
                    : "No knowledge checks yet"}
                </p>
              </div>
              <span
                className={`shrink-0 self-start rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 sm:self-auto ${badge.className}`}
              >
                {badge.label}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}