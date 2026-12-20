import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import InteractiveDiagram from "@/components/app/InteractiveDiagram";

const DIAGRAM_MARKER = /\[\[interactive-diagram:([a-z-]+)\]\]/g;

function splitLessonContent(content) {
  const parts = [];
  let lastIndex = 0;
  let match;
  DIAGRAM_MARKER.lastIndex = 0;

  while ((match = DIAGRAM_MARKER.exec(content)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: "markdown", content: content.slice(lastIndex, match.index) });
    }
    parts.push({ type: "diagram", name: match[1] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    parts.push({ type: "markdown", content: content.slice(lastIndex) });
  }
  return parts;
}

const components = {
  h1: ({ children }) => <h3>{children}</h3>,
  h2: ({ children }) => <h3>{children}</h3>,
  h3: ({ children }) => <h4>{children}</h4>,
  // Pipe tables only render as tables with GitHub-flavoured markdown, and they
  // need a scroll container so a wide table never breaks the mobile layout.
  table: ({ children }) => (
    <div className="my-4 w-full overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer" className="font-medium text-primary underline underline-offset-2">
      {children}
    </a>
  ),
};

export default function Notes({ children }) {
  if (!children) return null;
  const parts = splitLessonContent(children);

  return (
    <div className="prose-notes">
      {parts.map((part, index) =>
        part.type === "diagram" ? (
          <InteractiveDiagram key={index} type={part.name} />
        ) : (
          <ReactMarkdown key={index} remarkPlugins={[remarkGfm]} components={components}>
            {part.content}
          </ReactMarkdown>
        ),
      )}
    </div>
  );
}