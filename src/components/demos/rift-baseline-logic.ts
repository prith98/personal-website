/**
 * Pure logic for the baseline-meter recreation.
 *
 * The idea it demonstrates: a figure means nothing until you know which role
 * produced it. 1.3 CS/min is an ordinary game for a support and a catastrophe
 * for a mid-laner, so the same number has to resolve to two opposite readings.
 *
 * Baselines are the real constants from src/lib/roleBaselines.ts in the Rift
 * Analyst repo — hand-tuned, pooled across ranks. That pooling is a known
 * limitation, not a hidden one; see the case study's closing section.
 */

export type RoleKey = "TOP" | "JUNGLE" | "MIDDLE" | "BOTTOM" | "UTILITY";

export type RoleInfo = { key: RoleKey; label: string; csPerMin: number };

export const ROLES: readonly RoleInfo[] = [
  { key: "UTILITY", label: "Support", csPerMin: 1.3 },
  { key: "JUNGLE", label: "Jungle", csPerMin: 5.2 },
  { key: "TOP", label: "Top", csPerMin: 6.5 },
  { key: "MIDDLE", label: "Mid lane", csPerMin: 7.0 },
  { key: "BOTTOM", label: "Bot lane", csPerMin: 7.5 },
];

export function roleByKey(key: RoleKey): RoleInfo {
  const found = ROLES.find((r) => r.key === key);
  if (!found) throw new Error(`unknown role: ${key}`);
  return found;
}

/** Slider bounds, chosen so every role's track is legible on one scale. */
export const MIN_VALUE = 0;
export const MAX_VALUE = 10;
export const STEP = 0.1;

export type Verdict = "above" | "below" | "at";

/** Percentage difference from the role's average. Positive means above it. */
export function deviationPct(value: number, baseline: number): number {
  if (baseline <= 0) return 0;
  return ((value - baseline) / baseline) * 100;
}

/**
 * Where the value sits on a track running from half the baseline to double it.
 * Returns 0..1, clamped. The baseline itself always lands at exactly 1/3,
 * which is what lets the tick stay put while the role changes underneath it.
 */
export function trackPosition(value: number, baseline: number): number {
  if (baseline <= 0) return 0;
  const min = baseline * 0.5;
  const max = baseline * 2;
  const t = (value - min) / (max - min);
  return Math.min(1, Math.max(0, t));
}

/** The baseline's own position on the track. Constant by construction. */
export const BASELINE_POSITION = 1 / 3;

/**
 * Within one percent of the average reads as "at" rather than a direction.
 * Without this the meter flickers between verdicts on a rounding error.
 */
export function verdictFor(value: number, baseline: number): Verdict {
  const d = deviationPct(value, baseline);
  if (Math.abs(d) < 1) return "at";
  return d > 0 ? "above" : "below";
}

/**
 * Direction glyph. Carries the sign independently of colour, so the reading
 * survives greyscale and colour-blindness — colour only repeats what the
 * geometry already says.
 */
export function glyphFor(verdict: Verdict): string {
  if (verdict === "above") return "▲";
  if (verdict === "below") return "▼";
  return "—";
}

export function formatDeviation(value: number, baseline: number): string {
  const d = deviationPct(value, baseline);
  if (Math.abs(d) < 1) return "at role average";
  return `${d > 0 ? "+" : "−"}${Math.abs(d).toFixed(0)}%`;
}

export function formatCs(value: number): string {
  return value.toFixed(1);
}
