/**
 * Pure state machine for the Mint bolt-on flow recreation.
 *
 * Deliberately free of React so the branching — which is the interesting part —
 * can be tested without a DOM. Money is integer cents throughout; never floats.
 *
 * Nothing here reproduces Mint Mobile's product catalogue, pricing, or visual
 * design. The add-ons and prices are invented; only the flow's shape is real.
 */

export type BoltOn = {
  id: string;
  name: string;
  blurb: string;
  monthlyCents: number;
};

/** Generic telecom add-ons. No real product names, no real pricing. */
export const BOLT_ONS: readonly BoltOn[] = [
  {
    id: "data",
    name: "Extra data",
    blurb: "5 GB added to your monthly allowance",
    monthlyCents: 1000,
  },
  {
    id: "intl",
    name: "International calling",
    blurb: "Calls to 60+ countries",
    monthlyCents: 500,
  },
  {
    id: "hotspot",
    name: "Mobile hotspot",
    blurb: "Share your connection with other devices",
    monthlyCents: 500,
  },
  {
    id: "roaming",
    name: "Roaming pass",
    blurb: "Keep your plan working abroad for 30 days",
    monthlyCents: 1500,
  },
];

export const WALLET_BALANCE_CENTS = 800;

export type PaymentKind = "card" | "wallet" | "paypal" | "epay";
export type Step = "select" | "confirm" | "payment" | "result";

export type Outcome =
  | { ok: true }
  | {
      ok: false;
      kind: PaymentKind;
      headline: string;
      detail: string;
      recovery: string;
    };

export type FlowState = {
  step: Step;
  selectedIds: readonly string[];
  payment: PaymentKind | null;
  simulateFailure: boolean;
  outcome: Outcome | null;
};

export const initialState: FlowState = {
  step: "select",
  selectedIds: [],
  payment: null,
  simulateFailure: false,
  outcome: null,
};

export type FlowEvent =
  | { type: "toggle"; id: string }
  | { type: "next" }
  | { type: "back" }
  | { type: "choosePayment"; kind: PaymentKind }
  | { type: "setSimulateFailure"; value: boolean }
  | { type: "submit" }
  | { type: "reset" };

/** Fixed locale so server and client render identical strings. */
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatUsd(cents: number): string {
  return usd.format(cents / 100);
}

export function monthlyTotalCents(selectedIds: readonly string[]): number {
  return selectedIds.reduce((sum, id) => {
    const item = BOLT_ONS.find((b) => b.id === id);
    return sum + (item ? item.monthlyCents : 0);
  }, 0);
}

/**
 * The four distinct failure paths.
 *
 * Card and wallet fail inside the flow, where the real cause is known and can be
 * stated precisely. PayPal and ePay fail after control was handed to a
 * third-party portal, where it genuinely is not known whether the customer
 * abandoned, timed out, or was declined — so those messages promise less.
 *
 * Collapsing these into one screen would have meant writing the vaguest of the
 * four for all four. That is the whole argument.
 */
export function failureFor(kind: PaymentKind, totalCents: number): Outcome {
  switch (kind) {
    case "card":
      return {
        ok: false,
        kind,
        headline: "Your card was declined",
        detail:
          "The bank declined the charge. Your plan has not changed and you have not been billed.",
        recovery: "Try a different card, or pick another payment method.",
      };
    case "wallet":
      return {
        ok: false,
        kind,
        headline: "Not enough in your balance",
        detail: `Your balance is ${formatUsd(WALLET_BALANCE_CENTS)} and this change costs ${formatUsd(totalCents)} per month.`,
        recovery: "Add funds to your balance, or pick another payment method.",
      };
    case "paypal":
      return {
        ok: false,
        kind,
        headline: "PayPal didn't confirm the payment",
        detail:
          "You came back from PayPal before the payment was approved. Nothing has been charged.",
        recovery: "Reopen PayPal to finish, or pick another payment method.",
      };
    case "epay":
      return {
        ok: false,
        kind,
        headline: "The ePay session expired",
        detail:
          "The ePay window was open too long and the session timed out. Nothing has been charged.",
        recovery:
          "Start the ePay payment again, or pick another payment method.",
      };
  }
}

export function canAdvance(state: FlowState): boolean {
  switch (state.step) {
    case "select":
      return state.selectedIds.length > 0;
    case "confirm":
      return true;
    case "payment":
      return state.payment !== null;
    case "result":
      return false;
  }
}

const FORWARD: Record<Step, Step> = {
  select: "confirm",
  confirm: "payment",
  payment: "result",
  result: "result",
};

const BACKWARD: Record<Step, Step> = {
  select: "select",
  confirm: "select",
  payment: "confirm",
  result: "payment",
};

export function reducer(state: FlowState, event: FlowEvent): FlowState {
  switch (event.type) {
    case "toggle": {
      const has = state.selectedIds.includes(event.id);
      return {
        ...state,
        selectedIds: has
          ? state.selectedIds.filter((id) => id !== event.id)
          : [...state.selectedIds, event.id],
      };
    }
    case "next":
      // The payment step advances via `submit`, not `next`, so that the
      // outcome is always computed rather than skipped past.
      if (state.step === "payment" || !canAdvance(state)) return state;
      return { ...state, step: FORWARD[state.step] };
    case "back":
      return { ...state, step: BACKWARD[state.step], outcome: null };
    case "choosePayment":
      return { ...state, payment: event.kind };
    case "setSimulateFailure":
      return { ...state, simulateFailure: event.value };
    case "submit": {
      if (state.step !== "payment" || state.payment === null) return state;
      const outcome: Outcome = state.simulateFailure
        ? failureFor(state.payment, monthlyTotalCents(state.selectedIds))
        : { ok: true };
      return { ...state, step: "result", outcome };
    }
    case "reset":
      return initialState;
  }
}
