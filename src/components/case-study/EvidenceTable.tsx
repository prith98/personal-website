import type { EvidenceTable as EvidenceTableData } from "@/lib/case-studies";

export function EvidenceTable({ table }: { table: EvidenceTableData }) {
  return (
    <figure className="mt-9">
      <figcaption className="label text-ink">{table.caption}</figcaption>

      {/* Wide tables scroll inside their own container; the page never does. */}
      <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-surface shadow-panel">
        <table className="w-full border-collapse text-[0.875rem]">
          <thead>
            <tr className="border-b border-line">
              {table.columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`label whitespace-nowrap px-4 py-3 font-medium ${
                    i === 0 ? "text-left" : "text-right"
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-line-2 last:border-0">
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className={
                      i === 0
                        ? "px-4 py-3 text-left text-ink-2"
                        : "px-4 py-3 text-right font-mono tabular-nums text-ink"
                    }
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-2.5 max-w-[62ch] text-[0.8125rem] leading-relaxed text-ink-3">
        <span className="font-medium text-ink-2">How this was measured:</span>{" "}
        {table.method}
      </p>
    </figure>
  );
}
