/**
 * The signature component: a figure that cannot be shown without its label,
 * and that renders "was → now" as one typeset unit whenever a baseline exists.
 *
 * This is law 2 from globals.css made structural. Values arrive from the case
 * studies already written as deltas — "31% → 21%", "2.26 → 5.32", "73 → 7" —
 * so the split happens here rather than asking every author to remember it.
 * The baseline stays muted and the result carries the accent, because the
 * result is the reading and the baseline is the context for it.
 */

export type StatSize = "sm" | "md" | "lg";

const VALUE_SIZE: Record<StatSize, string> = {
  sm: "text-[1.75rem]",
  md: "text-[2.25rem] sm:text-[2.75rem]",
  lg: "text-[2.75rem] sm:text-[3.5rem]",
};

const ARROW_SIZE: Record<StatSize, string> = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
};

/**
 * "31% → 21%" becomes ["31%", "21%"]. Anything else stays whole.
 *
 * The space around the arrow is load-bearing: "0→1" is a phrase meaning
 * zero-to-one, not a measurement against a baseline, and rendering its halves
 * in two different colours would claim something the value never said.
 */
export function splitDelta(value: string): [string, string] | null {
  const parts = value.split(/\s+(?:→|->)\s+/);
  return parts.length === 2 ? [parts[0], parts[1]] : null;
}

export function StatValue({
  value,
  size = "md",
  className = "",
}: {
  value: string;
  size?: StatSize;
  className?: string;
}) {
  const delta = splitDelta(value);

  return (
    <span
      className={`stat-value font-display font-semibold leading-none tracking-[-0.03em] ${VALUE_SIZE[size]} ${className}`}
    >
      {delta ? (
        <>
          <span className="text-ink-3">{delta[0]}</span>
          <span
            aria-hidden
            className={`mx-1.5 align-middle font-normal text-ink-3 ${ARROW_SIZE[size]}`}
          >
            →
          </span>
          <span className="text-accent">{delta[1]}</span>
        </>
      ) : (
        <span className="text-accent">{value}</span>
      )}
    </span>
  );
}

export function Stat({
  value,
  label,
  size = "md",
  className = "",
}: {
  value: string;
  label: string;
  size?: StatSize;
  className?: string;
}) {
  return (
    <div className={className}>
      <StatValue value={value} size={size} />
      <p className="label mt-2.5">{label}</p>
    </div>
  );
}

/**
 * Stats as a stat line — value left, label right, one per row.
 *
 * Used where the column is too narrow for a three-across strip, which is most
 * of the time. Reading down a single column of figures is also how a box score
 * works, and the values are tabular so they align on their own.
 */
export function StatRows({
  stats,
}: {
  stats: readonly { value: string; label: string }[];
}) {
  return (
    <dl className="border-t border-line">
      {stats.map((s) => (
        <div
          key={s.label}
          // Stacked on small screens: at 390px the label and the figure sat
          // edge to edge with nothing between them.
          className="flex flex-col gap-1.5 border-b border-line py-4 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6"
        >
          <dd>
            <StatValue value={s.value} size="sm" />
          </dd>
          <dt className="label sm:text-right">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Stats in a bordered strip — the console's headline row. */
export function StatStrip({
  stats,
  size = "md",
}: {
  stats: readonly { value: string; label: string }[];
  size?: StatSize;
}) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="bg-surface px-5 py-5 sm:px-6 sm:py-6">
          <dd>
            <StatValue value={s.value} size={size} />
          </dd>
          <dt className="label mt-2.5">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
