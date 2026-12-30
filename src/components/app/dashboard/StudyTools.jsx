import { Link } from "@tanstack/react-router";
import { BookOpen, FileText, Layers, MessageSquare, Sparkles } from "lucide-react";

/** One tap into every way of revising, already set to the student's course. */
export default function StudyTools({ enrolmentId, dueTopics }) {
  const search = { enrolment: enrolmentId };
  const tools = [
    {
      label: "Lessons",
      detail: "Browse your topics",
      icon: BookOpen,
      link: { to: "/subjects/$enrolmentId", params: { enrolmentId } },
    },
    {
      label: "Flashcards",
      detail: dueTopics ? `${dueTopics} ${dueTopics === 1 ? "topic" : "topics"} due` : "Active recall",
      icon: Layers,
      link: { to: "/flashcards", search },
    },
    { label: "Practice", detail: "Quick questions", icon: Sparkles, link: { to: "/practice", search } },
    { label: "Exam practice", detail: "Marked answers", icon: FileText, link: { to: "/exam-prep", search } },
    { label: "Assistant", detail: "Ask about a topic", icon: MessageSquare, link: { to: "/assistant", search } },
  ];

  return (
    <nav aria-label="Revision tools" className="grid grid-cols-2 gap-x-6 border-y border-border md:grid-cols-5">
      {tools.map(({ label, detail, icon: Icon, link }) => (
        <Link key={label} {...link} className="group flex min-h-[4.5rem] items-center gap-3 py-3">
          <Icon className="h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-[0.9375rem] font-semibold leading-tight text-ink underline-offset-4 group-hover:underline">
              {label}
            </span>
            <span className="mt-1 block text-[0.75rem] leading-tight text-slate-600">{detail}</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}