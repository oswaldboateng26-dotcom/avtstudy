import { useEffect, useRef, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Bot, Loader2, Send, User } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { askAssistant } from "@/lib/server-fns";
import { useAuth } from "@/lib/AuthContext";
import { useStudy } from "@/hooks/useStudy";
import { asItems } from "@/lib/study";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import AssistantMessage from "@/components/app/AssistantMessage";

export const Route = createFileRoute("/_authed/assistant")({
  validateSearch: (search) => ({
    enrolment: search.enrolment || undefined,
    topic: search.topic || undefined,
  }),
  component: AssistantPage,
});

const PROMPTS = [
  "Explain this topic in simpler terms",
  "Give me a worked example",
  "Test me on this topic",
  "Why is my answer wrong?",
  "Summarise this topic in five points",
  "Give me a practice question",
];

function AssistantPage() {
  const search = Route.useSearch();
  const { user } = useAuth();
  const { enrolments } = useStudy();
  const ask = useServerFn(askAssistant);

  const [enrolmentId, setEnrolmentId] = useState(search.enrolment || "");
  const [topicId, setTopicId] = useState(search.topic || "");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const conversationId = useRef(null);
  const endRef = useRef(null);

  const activeEnrolment = enrolments.find((e) => e.id === enrolmentId) || enrolments[0];
  const specId = activeEnrolment?.specification_id;

  const { data } = useQuery({
    queryKey: ["assistant-context", user?.id, specId],
    enabled: !!user && !!specId,
    queryFn: async () => {
      const [topicPage, conversationPage] = await Promise.all([
        base44.entities.Topic.filter({ specification_id: specId, status: "published" }, { sort: "sort_order", limit: 300 }),
        base44.entities.AiConversation.filter({ user_id: user.id }, { sort: "-created_date", limit: 10 }),
      ]);
      return { topics: asItems(topicPage), conversations: asItems(conversationPage) };
    },
  });

  useEffect(() => {
    if (!data) return;
    const existing = data.conversations.find((c) => c.specification_id === specId);
    if (existing) {
      conversationId.current = existing.id;
      setMessages(Array.isArray(existing.messages) ? existing.messages : []);
    } else {
      conversationId.current = null;
      setMessages([]);
    }
  }, [data, specId]);

  useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  const topic = (data?.topics || []).find((t) => t.id === topicId);

  const send = async (text) => {
    const question = (text || input).trim();
    if (!question || !activeEnrolment || busy) return;

    setError("");
    setInput("");
    const next = [...messages, { role: "user", content: question }];
    setMessages(next);
    setBusy(true);

    try {
      const result = await ask({
        data: {
          subject: activeEnrolment.subject_name,
          awardingBody: activeEnrolment.awarding_body,
          specCode: activeEnrolment.spec_code || undefined,
          qualificationType: activeEnrolment.qualification_type,
          topic: topic?.title,
          specRef: topic?.spec_ref,
          notes: topic?.notes ? topic.notes.slice(0, 4000) : undefined,
          history: next.slice(0, -1).slice(-10).map((m) => ({ role: m.role, content: m.content.slice(0, 2000) })),
          question,
        },
      });

      const withAnswer = [...next, { role: "assistant", content: result.answer }];
      setMessages(withAnswer);

      if (conversationId.current) {
        await base44.entities.AiConversation.update(conversationId.current, {
          messages: withAnswer,
          last_message_date: new Date().toISOString(),
        });
      } else {
        const created = await base44.entities.AiConversation.create({
          user_id: user.id,
          enrolment_id: activeEnrolment.id,
          specification_id: activeEnrolment.specification_id,
          subject_name: activeEnrolment.subject_name,
          topic_id: topic?.id || "",
          topic_title: topic?.title || "",
          title: question.slice(0, 70),
          messages: withAnswer,
          last_message_date: new Date().toISOString(),
        });
        conversationId.current = created.id;
      }
    } catch (e) {
      setError(e?.message || "The assistant could not answer just now. Please try again.");
      setMessages(next);
    } finally {
      setBusy(false);
    }
  };

  if (!enrolments.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <Bot className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-slate-900">Add a subject first</p>
        <p className="mt-1 text-[0.8125rem] text-slate-600">The assistant answers within the context of your specification.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[1.5rem] font-semibold text-slate-900">Study assistant</h1>
          <span className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-primary">
            GPT-6 POWERED
          </span>
        </div>
        <p className="mt-1 text-[0.875rem] text-slate-600">
          A course-aware tutor that explains concepts, works through examples, spots misconceptions and helps you practise — while staying careful about official specification requirements.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="label-meta">Subject</span>
          <select
            value={activeEnrolment?.id || ""}
            onChange={(e) => {
              setEnrolmentId(e.target.value);
              setTopicId("");
            }}
            className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {enrolments.map((e) => (
              <option key={e.id} value={e.id}>
                {e.subject_name} — {e.awarding_body}
                {e.spec_code ? ` ${e.spec_code}` : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="label-meta">Topic (optional)</span>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">No specific topic</option>
            {(data?.topics || []).map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white">
        <div className="max-h-[52vh] min-h-[280px] space-y-4 overflow-y-auto p-4 sm:p-5">
          {messages.length === 0 && (
            <div className="py-6 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-[0.9375rem] font-semibold text-slate-900">
                Ask about {topic ? topic.title : activeEnrolment.subject_name}
              </p>
              <p className="mx-auto mt-1 max-w-sm text-[0.8125rem] text-slate-600">
                Explanations, worked examples, or a quick test. Your conversation stays private to your account.
              </p>
              <div className="mx-auto mt-4 flex max-w-lg flex-wrap justify-center gap-1.5">
                {PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => send(p)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-medium text-slate-700 hover:border-primary/40 hover:text-primary"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={"flex gap-2.5 " + (m.role === "user" ? "justify-end" : "")}>
              {m.role !== "user" && (
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
              <div
                className={
                  "max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[0.875rem] leading-relaxed " +
                  (m.role === "user" ? "bg-primary text-white" : "bg-slate-50 text-slate-800")
                }
              >
                {m.role === "user" ? m.content : <AssistantMessage content={m.content} />}
              </div>
              {m.role === "user" && (
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <User className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
            </div>
          ))}

          {busy && (
            <div className="flex items-center gap-2 text-[0.8125rem] text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Thinking…
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t border-slate-200 p-3 sm:p-4">
          {error && (
            <p role="alert" className="mb-2 rounded-lg bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">
              {error}
            </p>
          )}
          <div className="flex items-end gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Ask a question about this subject…"
              className="min-h-[52px] resize-none text-[0.875rem]"
              aria-label="Message the study assistant"
            />
            <Button onClick={() => send()} disabled={busy || !input.trim()} className="h-11 shrink-0 rounded-full px-4">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-slate-500">
            The assistant can be wrong. It gives explanations, not official specification wording or exam marks — check the
            specification for the definitive requirements. It is not a person, it is not a safeguarding or emergency channel,
            and no one monitors these conversations. If you or someone else is in danger, call 999. For anything else that
            worries you, speak to a trusted adult at school or college and see our{" "}
            <Link to="/info/safety" className="font-medium text-slate-700 underline underline-offset-2 hover:text-ink">
              safety and safeguarding page
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}