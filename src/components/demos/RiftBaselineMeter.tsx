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
} from "./rift-baseline-logic.ts";

function Meter({ role, value }: { role: RoleInfo; value: number }) {
  const verdict = verdictFor(value, role.csPerMin);
  const pos = trackPosition(value, role.csPerMin);

  // Bar spans between the baseline tick and the value, so direction is
  // legible from geometry alone before colour is considered.
  const left = Math.min(pos, BASELINE_POSITION);
  const width = Math.abs(pos - BASELINE_POSITION);

  return (
    <div className="rounded-xl border border-rule bg-background/40 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
          {role.label}
        </span>
        <span
          className={`font-mono text-sm tabular-nums ${
            verdict === "at" ? "text-muted" : "text-accent"
          }`}
        >
          <span aria-hidden>{glyphFor(verdict)}</span>{" "}
          {formatDeviation(value, role.csPerMin)}
        </span>
      </div>

      <div className="relative mt-3 h-6">
        {/* track */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-rule"
        />
        {/* deviation bar */}
        <span
          aria-hidden
          className={`absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full transition-all duration-200 motion-reduce:transition-none ${
            verdict === "at" ? "bg-muted/40" : "bg-accent"
          }`}
          style={{ left: `${left * 100}%`, width: `${Math.max(width, 0.004) * 100}%` }}
        />
        {/* baseline tick — fixed at one third by construction */}
        <span
          aria-hidden
          className="absolute top-1/2 h-4 w-px -translate-y-1/2 bg-foreground/50"
          style={{ left: `${BASELINE_POSITION * 100}%` }}
        />
        {/* value marker */}
        <span
          aria-hidden
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground transition-all duration-200 motion-reduce:transition-none"
          style={{ left: `${pos * 100}%` }}
        />
      </div>

      <p className="mt-2 font-mono text-[0.65rem] text-muted tabular-nums">
        role average {formatCs(role.csPerMin)}
      </p>
    </div>
  );
}

export function RiftBaselineMeter() {
  const [value, setValue] = useState(1.3);
  const sliderId = useId();

  const support = ROLES.find((r) => r.key === "UTILITY")!;
  const mid = ROLES.find((r) => r.key === "MIDDLE")!;

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <label
          htmlFor={sliderId}
          className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted"
        >
          Creep score per minute
        </label>
        <output
          htmlFor={sliderId}
          aria-live="polite"
          className="font-serif text-3xl text-accent tabular-nums"
        >
          {formatCs(value)}
        </output>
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
        className="mt-3 w-full accent-[var(--accent)]"
      />

      <p id={`${sliderId}-help`} className="mt-1 text-sm text-muted">
        Drag it. One number, two opposite readings.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Meter role={support} value={value} />
        <Meter role={mid} value={value} />
      </div>

      <p className="mt-4 border-l-2 border-rule pl-4 text-sm leading-relaxed text-muted">
        The tick is that role&rsquo;s average; the track runs from half it to
        double it. Direction carries the sign, so the reading survives greyscale
        — colour only repeats what the geometry already says.
      </p>
    </div>
  );
}
