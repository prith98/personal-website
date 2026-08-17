"use client";

import { useReducer } from "react";
import {
  BOLT_ONS,
  WALLET_BALANCE_CENTS,
  canAdvance,
  formatUsd,
  initialState,
  monthlyTotalCents,
  reducer,
  type PaymentKind,
  type Step,
} from "./mint-flow-logic.ts";

const STEPS: { key: Step; label: string }[] = [
  { key: "select", label: "Select" },
  { key: "confirm", label: "Review" },
  { key: "payment", label: "Payment" },
  { key: "result", label: "Done" },
];

const SAVED_METHODS: { kind: PaymentKind; name: string; detail: string }[] = [
  { kind: "card", name: "Card", detail: "Visa ending 4242" },
  {
    kind: "wallet",
    name: "Balance",
    detail: `${formatUsd(WALLET_BALANCE_CENTS)} available`,
  },
];

const OTHER_METHODS: { kind: PaymentKind; name: string; detail: string }[] = [
  { kind: "paypal", name: "PayPal", detail: "Opens a PayPal window" },
  { kind: "epay", name: "ePay", detail: "Opens an ePay window" },
];

const transition = "transition-colors duration-200 motion-reduce:transition-none";

function StepIndicator({ current }: { current: Step }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);

  return (
    <ol className="mb-6 flex items-center gap-1.5 sm:gap-2">
      {STEPS.map((step, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <li key={step.key} className="flex flex-1 items-center gap-1.5 sm:gap-2">
            <div className="flex flex-1 flex-col gap-1.5">
              <span
                aria-hidden
                className={`h-0.5 w-full rounded-full ${transition} ${
                  done || active ? "bg-accent" : "bg-rule"
                }`}
              />
              <span
                {...(active ? { "aria-current": "step" as const } : {})}
                className={`font-mono text-[0.6rem] uppercase tracking-[0.1em] sm:text-[0.65rem] ${
                  active
                    ? "text-accent"
                    : done
                      ? "text-foreground/60"
                      : "text-muted/60"
                }`}
              >
                {step.label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function MintBoltOnFlow() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const totalCents = monthlyTotalCents(state.selectedIds);
  const selected = BOLT_ONS.filter((b) => state.selectedIds.includes(b.id));

  return (
    <div className="text-foreground">
      <StepIndicator current={state.step} />

      {state.step === "select" ? (
        <div>
          <h4 className="font-serif text-xl tracking-tight">Choose your add-ons</h4>
          <p className="mt-1 text-sm text-muted">
            Pick as many as you like. Your monthly total updates as you go.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {BOLT_ONS.map((b) => {
              const isOn = state.selectedIds.includes(b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isOn}
                  onClick={() => dispatch({ type: "toggle", id: b.id })}
                  className={`rounded-xl border p-4 text-left ${transition} ${
                    isOn
                      ? "border-accent bg-accent/10"
                      : "border-rule bg-background/40 hover:border-accent/40"
                  }`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-medium">{b.name}</span>
                    <span
                      aria-hidden
                      className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border text-[0.6rem] ${
                        isOn
                          ? "border-accent bg-accent text-background"
                          : "border-rule"
                      }`}
                    >
                      {isOn ? "✓" : ""}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-muted">{b.blurb}</span>
                  <span className="mt-2 block font-mono text-xs text-foreground/70">
                    {formatUsd(b.monthlyCents)}/mo
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl border border-rule bg-background/50 px-4 py-3">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
              Added to your bill
            </span>
            <span aria-live="polite" className="font-serif text-2xl text-accent tabular-nums">
              {formatUsd(totalCents)}
              <span className="ml-1 font-mono text-xs text-muted">/mo</span>
            </span>
          </div>
        </div>
      ) : null}

      {state.step === "confirm" ? (
        <div>
          <h4 className="font-serif text-xl tracking-tight">Review your changes</h4>
          <ul className="mt-5 divide-y divide-rule border-y border-rule">
            {selected.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-4 py-3">
                <span>{b.name}</span>
                <span className="font-mono text-sm text-foreground/70 tabular-nums">
                  {formatUsd(b.monthlyCents)}/mo
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
              New monthly total
            </span>
            <span className="font-serif text-2xl text-accent tabular-nums">
              {formatUsd(totalCents)}
              <span className="ml-1 font-mono text-xs text-muted">/mo</span>
            </span>
          </div>
        </div>
      ) : null}

      {state.step === "payment" ? (
        <div>
          <h4 className="font-serif text-xl tracking-tight">How would you like to pay?</h4>
          <p className="mt-1 text-sm text-muted">
            {formatUsd(totalCents)} per month, starting next billing cycle.
          </p>

          {[
            { title: "Saved", methods: SAVED_METHODS },
            { title: "Other methods", methods: OTHER_METHODS },
          ].map((group) => (
            <div key={group.title} className="mt-5">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                {group.title}
              </p>
              <div role="radiogroup" aria-label={group.title} className="mt-2 grid gap-2 sm:grid-cols-2">
                {group.methods.map((m) => {
                  const isOn = state.payment === m.kind;
                  return (
                    <button
                      key={m.kind}
                      type="button"
                      role="radio"
                      aria-checked={isOn}
                      onClick={() => dispatch({ type: "choosePayment", kind: m.kind })}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left ${transition} ${
                        isOn
                          ? "border-accent bg-accent/10"
                          : "border-rule bg-background/40 hover:border-accent/40"
                      }`}
                    >
                      <span>
                        <span className="block font-medium">{m.name}</span>
                        <span className="block text-sm text-muted">{m.detail}</span>
                      </span>
                      <span
                        aria-hidden
                        className={`h-3 w-3 flex-shrink-0 rounded-full border ${
                          isOn ? "border-accent bg-accent" : "border-rule"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <label className="mt-6 flex cursor-pointer items-start gap-2.5 rounded-xl border border-dashed border-rule px-4 py-3">
            <input
              type="checkbox"
              checked={state.simulateFailure}
              onChange={(e) =>
                dispatch({ type: "setSimulateFailure", value: e.target.checked })
              }
              className="mt-0.5 accent-[var(--accent)]"
            />
            <span className="text-sm text-muted">
              <span className="font-medium text-foreground/80">
                Simulate a failed payment
              </span>{" "}
              — each provider fails differently. That is the point of this screen.
            </span>
          </label>
        </div>
      ) : null}

      {state.step === "result" && state.outcome ? (
        <div>
          {state.outcome.ok ? (
            <>
              <h4 className="font-serif text-xl tracking-tight">You&rsquo;re all set</h4>
              <p className="mt-2 leading-relaxed text-foreground/80">
                Your add-ons are active now. {formatUsd(totalCents)} per month has
                been added to your bill, starting next cycle.
              </p>
              <ul className="mt-5 divide-y divide-rule border-y border-rule">
                {selected.map((b) => (
                  <li key={b.id} className="flex items-center justify-between gap-4 py-3">
                    <span>{b.name}</span>
                    <span className="font-mono text-sm text-accent">Active</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-accent">
                Payment not completed
              </p>
              <h4 className="mt-2 font-serif text-xl tracking-tight">
                {state.outcome.headline}
              </h4>
              <p className="mt-2 leading-relaxed text-foreground/80">
                {state.outcome.detail}
              </p>
              <p className="mt-4 rounded-xl border border-rule bg-background/50 px-4 py-3 text-sm text-muted">
                {state.outcome.recovery}
              </p>
            </>
          )}
        </div>
      ) : null}

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-rule pt-5">
        <div>
          {state.step !== "select" ? (
            <button
              type="button"
              onClick={() => dispatch({ type: "back" })}
              className="link-underline text-sm font-medium"
            >
              ← Back
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-4">
          {state.step !== "select" ? (
            <button
              type="button"
              onClick={() => dispatch({ type: "reset" })}
              className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted hover:text-accent"
            >
              Start over
            </button>
          ) : null}

          {state.step === "payment" ? (
            <button
              type="button"
              disabled={!canAdvance(state)}
              onClick={() => dispatch({ type: "submit" })}
              className={`rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background ${transition} hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-foreground`}
            >
              Confirm and pay
            </button>
          ) : state.step === "result" ? null : (
            <button
              type="button"
              disabled={!canAdvance(state)}
              onClick={() => dispatch({ type: "next" })}
              className={`rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background ${transition} hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-foreground`}
            >
              Continue
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
