import type { EvidenceTable as EvidenceTableData } from "@/lib/case-studies";

export function EvidenceTable({ table }: { table: EvidenceTableData }) {
  return (
    <figure className="mt-8">
      <figcaption className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
        {table.caption}
      </figcaption>

      {/* Wide tables scroll inside their own container; the page never does. */}
      <div className="mt-3 overflow-x-auto rounded-2xl border border-rule bg-card/70">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-rule">
              {table.columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`px-4 py-3 font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em] text-muted ${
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
              <tr key={row[0]} className="border-b border-rule/60 last:border-0">
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className={
                      i === 0
                        ? "px-4 py-3 text-left text-foreground/80"
                        : "px-4 py-3 text-right font-mono tabular-nums text-foreground/70"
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

      <p className="mt-2 text-sm leading-relaxed text-muted">
        <span className="font-medium text-foreground/70">How this was measured:</span>{" "}
        {table.method}
      </p>
    </figure>
  );
}
