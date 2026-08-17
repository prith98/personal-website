import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ROLES,
  roleByKey,
  deviationPct,
  trackPosition,
  BASELINE_POSITION,
  verdictFor,
  glyphFor,
  formatDeviation,
} from "./rift-baseline-logic.ts";

test("roles carry the real baselines from the Rift Analyst repo", () => {
  assert.equal(roleByKey("UTILITY").csPerMin, 1.3);
  assert.equal(roleByKey("MIDDLE").csPerMin, 7.0);
  assert.equal(ROLES.length, 5);
});

test("roleByKey throws on an unknown role rather than guessing", () => {
  // @ts-expect-error deliberately invalid
  assert.throws(() => roleByKey("MIDLANE"));
});

test("deviation is signed and relative to the baseline", () => {
  assert.equal(deviationPct(7, 7), 0);
  assert.equal(deviationPct(14, 7), 100);
  assert.equal(deviationPct(3.5, 7), -50);
});

test("deviation is safe when a baseline is zero", () => {
  assert.equal(deviationPct(5, 0), 0);
  assert.equal(trackPosition(5, 0), 0);
});

test("the baseline always sits at exactly one third of the track", () => {
  for (const role of ROLES) {
    assert.ok(
      Math.abs(trackPosition(role.csPerMin, role.csPerMin) - BASELINE_POSITION) <
        1e-9,
      role.key,
    );
  }
});

test("track position clamps at both ends", () => {
  assert.equal(trackPosition(0, 7), 0);
  assert.equal(trackPosition(999, 7), 1);
});

test("THE POINT: one value, two opposite verdicts", () => {
  const support = roleByKey("UTILITY").csPerMin; // 1.3
  const mid = roleByKey("MIDDLE").csPerMin; // 7.0
  const value = 1.3;

  assert.equal(verdictFor(value, support), "at");
  assert.equal(verdictFor(value, mid), "below");

  // The same figure is unremarkable for one role and catastrophic for the other.
  assert.ok(deviationPct(value, mid) < -80);
});

test("values within one percent read as at-average, not a direction", () => {
  assert.equal(verdictFor(7.02, 7), "at");
  assert.equal(verdictFor(7.5, 7), "above");
  assert.equal(verdictFor(6.5, 7), "below");
});

test("glyph carries the sign so the reading survives greyscale", () => {
  assert.equal(glyphFor("above"), "▲");
  assert.equal(glyphFor("below"), "▼");
  assert.equal(glyphFor("at"), "—");
  assert.equal(new Set(["above", "below", "at"].map(
    (v) => glyphFor(v as "above" | "below" | "at"),
  )).size, 3);
});

test("deviation formatting uses a real minus sign and no false precision", () => {
  assert.equal(formatDeviation(14, 7), "+100%");
  assert.equal(formatDeviation(3.5, 7), "−50%");
  assert.equal(formatDeviation(7, 7), "at role average");
});
