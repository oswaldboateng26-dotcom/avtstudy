import DiagramFrame from "@/components/diagrams/DiagramFrame";

/**
 * Options side by side against shared criteria — methodologies, change models,
 * contract arrangements, quality standards.
 *
 * A real table, because that is what it is: headers are announced, cells can be
 * read across a row, and a wide comparison scrolls inside its own container
 * instead of breaking the page on a phone.
 */
export default function ComparisonGrid({ title, caption, howToRead, columns = [], rows = [], footnote }) {
  if (columns.length < 2 || !rows.length) return null;

  return (
    <DiagramFrame title={title} caption={caption} howToRead={howToRead} footnote={footnote}>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-[0.8125rem]">
          <thead>
            <tr>
              <th scope="col" className="w-[28%] border-b border-border py-2 pr-3 font-semibold text-muted-foreground">
                Criterion
              </th>
              {columns.map((column) => (
                <th key={column} scope="col" className="border-b border-border px-2 py-2 font-semibold text-foreground">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.criterion} className="align-top">
                <th scope="row" className="border-b border-border py-2 pr-3 text-left font-medium text-muted-foreground">
                  {row.criterion}
                </th>
                {row.values.map((value, index) => (
                  <td key={`${row.criterion}-${index}`} className="border-b border-border px-2 py-2 leading-relaxed text-foreground">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DiagramFrame>
  );
}