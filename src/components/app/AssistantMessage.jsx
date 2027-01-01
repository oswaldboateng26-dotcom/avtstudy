import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Renders the assistant's Markdown as real formatted text (bold, italics,
// headings, lists, code) instead of showing the raw * and # characters.
const COMPONENTS = {
  h1: ({ children }) => <h3 className="mb-1.5 mt-3 text-[1rem] font-semibold text-slate-900 first:mt-0">{children}</h3>,
  h2: ({ children }) => <h3 className="mb-1.5 mt-3 text-[0.9375rem] font-semibold text-slate-900 first:mt-0">{children}</h3>,
  h3: ({ children }) => <h4 className="mb-1 mt-3 text-[0.875rem] font-semibold text-slate-900 first:mt-0">{children}</h4>,
  h4: ({ children }) => <h4 className="mb-1 mt-3 text-[0.875rem] font-semibold text-slate-900 first:mt-0">{children}</h4>,
  p: ({ children }) => <p className="mb-2.5 last:mb-0">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
  ul: ({ children }) => <ul className="mb-2.5 list-disc space-y-1 pl-4 last:mb-0">{children}</ul>,
  ol: ({ children }) => <ol className="mb-2.5 list-decimal space-y-1 pl-4 last:mb-0">{children}</ol>,
  li: ({ children }) => <li className="pl-0.5">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="mb-2.5 border-l-2 border-slate-300 pl-3 text-slate-600 last:mb-0">{children}</blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[0.85em] text-slate-800">{children}</code>
  ),
  pre: ({ children }) => <pre className="mb-2.5 overflow-x-auto rounded-lg bg-slate-900 p-3 text-[0.8rem] text-slate-50">{children}</pre>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer" className="font-medium text-primary underline underline-offset-2">
      {children}
    </a>
  ),
  hr: () => <hr className="my-3 border-slate-200" />,
  table: ({ children }) => (
    <div className="mb-2.5 overflow-x-auto">
      <table className="w-full border-collapse text-[0.8125rem]">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-slate-300 px-2 py-1.5 text-left font-semibold text-slate-900">{children}</th>,
  td: ({ children }) => <td className="border-b border-slate-200 px-2 py-1.5 align-top">{children}</td>,
};

export default function AssistantMessage({ content }) {
  return (
    <div className="text-[0.875rem] leading-relaxed text-slate-800">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>{content || ""}</ReactMarkdown>
    </div>
  );
}