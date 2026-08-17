import { test } from "node:test";
import assert from "node:assert/strict";
import {
  BOLT_ONS,
  initialState,
  reducer,
  monthlyTotalCents,
  formatUsd,
  failureFor,
  canAdvance,
  WALLET_BALANCE_CENTS,
  type FlowState,
} from "./mint-flow-logic.ts";

const select = (...ids: string[]): FlowState =>
  ids.reduce((s, id) => reducer(s, { type: "toggle", id }), initialState);

test("catalog is non-empty and every price is a positive integer of cents", () => {
  assert.ok(BOLT_ONS.length >= 3);
  for (const b of BOLT_ONS) {
    assert.ok(Number.isInteger(b.monthlyCents) && b.monthlyCents > 0, b.id);
  }
});

test("toggle adds then removes a selection", () => {
  const id = BOLT_ONS[0].id;
  const on = reducer(initialState, { type: "toggle", id });
  assert.deepEqual(on.selectedIds, [id]);
  const off = reducer(on, { type: "toggle", id });
  assert.deepEqual(off.selectedIds, []);
});

test("total sums selections and ignores unknown ids", () => {
  const [a, b] = BOLT_ONS;
  assert.equal(monthlyTotalCents([a.id, b.id]), a.monthlyCents + b.monthlyCents);
  assert.equal(monthlyTotalCents(["ghost"]), 0);
  assert.equal(monthlyTotalCents([]), 0);
});

test("formatUsd renders whole and fractional dollars", () => {
  assert.equal(formatUsd(0), "$0.00");
  assert.equal(formatUsd(1000), "$10.00");
  assert.equal(formatUsd(1550), "$15.50");
});

test("cannot advance from select with nothing chosen", () => {
  assert.equal(canAdvance(initialState), false);
  assert.equal(canAdvance(select(BOLT_ONS[0].id)), true);
});

test("next from select with no selection is a no-op", () => {
  assert.equal(reducer(initialState, { type: "next" }).step, "select");
});

test("happy path walks select to result", () => {
  let s = select(BOLT_ONS[0].id);
  s = reducer(s, { type: "next" });
  assert.equal(s.step, "confirm");
  s = reducer(s, { type: "next" });
  assert.equal(s.step, "payment");
  s = reducer(s, { type: "choosePayment", kind: "card" });
  s = reducer(s, { type: "submit" });
  assert.equal(s.step, "result");
  assert.deepEqual(s.outcome, { ok: true });
});

test("cannot submit without choosing a payment method", () => {
  let s = select(BOLT_ONS[0].id);
  s = reducer(s, { type: "next" });
  s = reducer(s, { type: "next" });
  assert.equal(canAdvance(s), false);
  assert.equal(reducer(s, { type: "submit" }).step, "payment");
});

test("back walks the steps in reverse and stops at select", () => {
  let s = select(BOLT_ONS[0].id);
  s = reducer(s, { type: "next" });
  s = reducer(s, { type: "back" });
  assert.equal(s.step, "select");
  assert.equal(reducer(s, { type: "back" }).step, "select");
});

test("all four payment kinds produce distinct failure copy", () => {
  const kinds = ["card", "wallet", "paypal", "epay"] as const;
  const failures = kinds.map((k) => failureFor(k, 1500));
  const headlines = failures.map((f) => (f.ok ? "" : f.headline));
  assert.equal(
    new Set(headlines).size,
    4,
    "each path must say something different",
  );
  for (const f of failures) {
    assert.equal(f.ok, false);
    if (!f.ok) {
      assert.ok(f.detail.length > 0);
      assert.ok(f.recovery.length > 0);
    }
  }
});

test("wallet failure states the real balance and the real cost", () => {
  const f = failureFor("wallet", 1500);
  assert.equal(f.ok, false);
  if (!f.ok) {
    assert.match(
      f.detail,
      new RegExp(formatUsd(WALLET_BALANCE_CENTS).replace("$", "\\$")),
    );
    assert.match(f.detail, /\$15\.00/);
  }
});

test("simulated failure carries the chosen provider through to the outcome", () => {
  let s = select(BOLT_ONS[0].id);
  s = reducer(s, { type: "next" });
  s = reducer(s, { type: "next" });
  s = reducer(s, { type: "choosePayment", kind: "paypal" });
  s = reducer(s, { type: "setSimulateFailure", value: true });
  s = reducer(s, { type: "submit" });
  assert.equal(s.outcome?.ok, false);
  if (s.outcome && !s.outcome.ok) assert.equal(s.outcome.kind, "paypal");
});

test("reset returns to the initial state", () => {
  let s = select(BOLT_ONS[0].id);
  s = reducer(s, { type: "next" });
  assert.deepEqual(reducer(s, { type: "reset" }), initialState);
});
