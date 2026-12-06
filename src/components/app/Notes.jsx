import ReactMarkdown from "react-markdown";

const components = {
  h1: ({ children }) => <h3>{children}</h3>,
  h2: ({ children }) => <h3>{children}</h3>,
  h3: ({ children }) => <h4>{children}</h4>,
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
  return (
    <div className="prose-notes">
      <ReactMarkdown components={components}>{children}</ReactMarkdown>
    </div>
  );
}