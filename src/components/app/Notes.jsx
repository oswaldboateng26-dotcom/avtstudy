import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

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
    <a href={href} target="_blank" rel="noreferrer" className="font-medium text-ink underline decoration-primary decoration-2 underline-offset-2">
      {children}
    </a>
  ),
};

export default function Notes({ children }) {
  if (!children) return null;
  return (
    <div className="prose-notes">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}