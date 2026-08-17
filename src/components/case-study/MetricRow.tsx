import type { Metric } from "@/lib/case-studies";

export function MetricRow({ metrics }: { metrics: readonly Metric[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      {metrics.map((m) => (
        <div key={m.label} className="rounded-2xl border border-rule bg-card/70 p-5">
          <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
            {m.label}
          </dt>
          <dd className="mt-2 font-serif text-4xl tracking-tight text-accent tabular-nums">
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
