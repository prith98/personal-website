"use client";

import { useId, useState } from "react";
import {
  BASELINE_POSITION,
  MAX_VALUE,
  MIN_VALUE,
  ROLES,
  STEP,
  formatCs,
  formatDeviation,
  glyphFor,
  trackPosition,
  verdictFor,
  type RoleInfo,
  type Verdict,
} from "./rift-baseline-logic.ts";

/**
 * The site's signature component, and a working one — not a screenshot.
 *
 * It is the argument the whole page makes, in the smallest form that makes it:
 * a single figure resolves to two opposite readings depending on the baseline
 * it is measured against. The page divider is this component's track, with the
 * tick at the same 1/3 the logic puts it at.
 *
 * Colour is a data channel here — green above the average, amber below — but
 * the glyph and the bar's direction carry the sign on their own, so the reading
 * survives greyscale and colour-vision deficiency.
 */

const VERDICT_TEXT: Record<Verdict, string> = {
  above: "text-accent",
  below: "text-amber",
  at: "text-ink-3",
};

const VERDICT_BAR: Record<Verdict, string> = {
  above: "bg-accent",
  below: "bg-amber",
  at: "bg-ink-3/40",
};

function Meter({ role, value }: { role: RoleInfo; value: number }) {
  const verdict = verdictFor(value, role.csPerMin);
  const pos = trackPosition(value, role.csPerMin);

  // The bar spans between the baseline tick and the value, so direction is
  // legible from geometry alone before colour is considered.
  const left = Math.min(pos, BASELINE_POSITION);
  const width = Math.abs(pos - BASELINE_POSITION);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="label text-ink-2">{role.label}</span>
        <span
          className={`font-mono text-[0.75rem] tabular-nums ${VERDICT_TEXT[verdict]}`}
        >
          <span aria-hidden className="text-[0.625rem]">
            {glyphFor(verdict)}
          </span>{" "}
          {formatDeviation(value, role.csPerMin)}
        </span>
      </div>

      <div className="mt-2.5 px-1.5">
        <div className="relative h-5">
        <span
          aria-hidden
          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line"
        />
        <span
          aria-hidden
          className={`absolute top-1/2 h-1 -translate-y-1/2 rounded-full transition-all duration-150 motion-reduce:transition-none ${VERDICT_BAR[verdict]}`}
          style={{
            left: `${left * 100}%`,
            width: `${Math.max(width, 0.004) * 100}%`,
          }}
        />
        {/* The role average. Fixed at 1/3 by construction. */}
        <span
          aria-hidden
          className="absolute top-1/2 h-3 w-px -translate-y-1/2 bg-ink-3"
          style={{ left: `${BASELINE_POSITION * 100}%` }}
        />
        <span
          aria-hidden
          className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-ink shadow-panel transition-all duration-150 motion-reduce:transition-none"
          style={{ left: `${pos * 100}%` }}
        />
        </div>
      </div>

      <p className="mt-1.5 font-mono text-[0.6875rem] tabular-nums text-ink-3">
        role average {formatCs(role.csPerMin)}
      </p>
    </div>
  );
}

export function RiftBaselineMeter({
  /**
   * Hero placement: a narrow column, so the two meters stack rather than
   * sitting side by side, and the case study's footnote is dropped.
   */
  compact = false,
}: {
  compact?: boolean;
}) {
  const [value, setValue] = useState(1.3);
  const sliderId = useId();

  const support = ROLES.find((r) => r.key === "UTILITY")!;
  const mid = ROLES.find((r) => r.key === "MIDDLE")!;

  return (
    <div>
      <label htmlFor={sliderId} className="label block">
        Creep score per minute
      </label>

      <div className="mt-1.5 flex items-baseline justify-between gap-4">
        <output
          htmlFor={sliderId}
          aria-live="polite"
          className="font-display text-[2.5rem] font-semibold leading-none tracking-[-0.03em] tabular-nums text-ink"
        >
          {formatCs(value)}
        </output>
        <span className="label">League of Legends</span>
      </div>

      <input
        id={sliderId}
        type="range"
        min={MIN_VALUE}
        max={MAX_VALUE}
        step={STEP}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-describedby={`${sliderId}-help`}
        className="range mt-3"
      />

      <p id={`${sliderId}-help`} className="text-[0.8125rem] text-ink-3">
        Drag it. One number, two opposite readings.
      </p>

      <div
        className={`mt-6 grid gap-5 border-t border-line-2 pt-5 ${
          compact ? "" : "sm:grid-cols-2"
        }`}
      >
        <Meter role={support} value={value} />
        <Meter role={mid} value={value} />
      </div>

      {!compact ? (
        <p className="mt-6 border-l-2 border-line pl-4 text-sm leading-relaxed text-ink-3">
          The tick is that role&rsquo;s average; the track runs from half it to
          double it. Direction carries the sign, so the reading survives
          greyscale — colour only repeats what the geometry already says.
        </p>
      ) : null}
    </div>
  );
}
