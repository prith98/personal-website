# Selected Work / Case Studies Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Selected Work section and `/work/[slug]` case study pages to
prithjaganathan.com, with an interactive sanitized recreation of the Mint Mobile
bolt-on purchase flow.

**Architecture:** Typed content modules under `src/lib/case-studies/` feed
statically-generated App Router pages. Presentational primitives live in
`src/components/case-study/`. The interactive demo splits into a pure,
unit-tested reducer (`mint-flow-logic.ts`) and a thin React shell, so the
interesting logic is testable without a DOM.

**Tech Stack:** Next.js 16.2.4 (App Router) · React 19.2.4 · TypeScript 5 ·
Tailwind v4 (CSS-first `@theme inline`) · `node --test` (native TS, zero deps)

**Spec:** `docs/superpowers/specs/2026-08-17-selected-work-case-studies-design.md`

## Global Constraints

- **Zero new dependencies**, runtime or dev. `node --test` runs `.ts` natively on
  Node 24; use it. Do not add vitest/jest.
- **Next 16: `params` is a `Promise`.** Every `page`/`generateMetadata` in a
  dynamic segment must `await params`.
- **Verification gate** (no test framework existed before this plan):
  `npx tsc --noEmit` → `npm run lint` → `npm run build` → `node --test 'src/**/*.test.ts'`
- **Pre-existing lint error:** `src/components/Reveal.tsx:28`
  `react-hooks/set-state-in-effect`. It is not ours. Do not fix it in this plan;
  do not let it be mistaken for a regression. Baseline = exactly 1 error.
- **Recreation labelling:** every recreated UI renders inside `RecreationFrame`
  and nowhere else. Label copy is fixed verbatim:
  > **Sanitized recreation.** Built from scratch for this site to illustrate flow
  > and interaction logic. Not a production screenshot; contains no proprietary
  > assets, designs, or data.
- **No proprietary assets.** No Mint brand colors, logos, or wordmarks. Site
  palette (`--accent` terracotta, warm cream) and site fonts only.
- **Money is integer cents.** Never float dollars. Format via a fixed `en-US`
  formatter so SSR and client output match.
- **Motion:** honour `prefers-reduced-motion`. Reuse the existing `Reveal`
  component rather than writing new scroll animation.
- **Copy voice:** matches existing site — mono uppercase eyebrows with
  `tracking-[0.12em]`–`[0.2em]`, `font-serif` headings, terracotta italic for
  emphasis.

---

## File Structure

**Create**
| Path | Responsibility |
|---|---|
| `src/lib/case-studies/types.ts` | `CaseStudy`, `Metric`, `Block`, `Figure`, `DemoKey` |
| `src/lib/case-studies/mint.ts` | Mint Mobile case study content |
| `src/lib/case-studies/index.ts` | `caseStudies`, `getCaseStudy`, `caseStudySlugs` |
| `src/components/demos/mint-flow-logic.ts` | Pure reducer, pricing, failure branches |
| `src/components/demos/mint-flow-logic.test.ts` | Unit tests for the above |
| `src/components/demos/RecreationFrame.tsx` | The single source of the disclosure label |
| `src/components/demos/MintBoltOnFlow.tsx` | React shell over the reducer |
| `src/components/case-study/CaseStudyHeader.tsx` | Company/role/period + title + headline metric |
| `src/components/case-study/CaseStudySection.tsx` | Numbered section wrapper |
| `src/components/case-study/ProseBlocks.tsx` | Renders `Block[]` |
| `src/components/case-study/MetricRow.tsx` | Renders `Metric[]` |
| `src/components/case-study/TagList.tsx` | Stack pills (extracted from Projects) |
| `src/components/sections/SelectedWork.tsx` | Homepage Selected Work section |
| `src/app/work/page.tsx` | `/work` index |
| `src/app/work/[slug]/page.tsx` | Case study page |
| `src/app/work/[slug]/opengraph-image.tsx` | Per-case-study OG card |

**Modify**
| Path | Change |
|---|---|
| `src/components/Nav.tsx` | Add Work; make anchors route-aware |
| `src/components/sections/Projects.tsx` | Rename to Side Projects; featured first entry; use `TagList` |
| `src/app/page.tsx` | Insert `SelectedWork` |
| `src/app/sitemap.ts` | Add `/work` + case study URLs |
| `src/lib/content.ts` | Role, hero, about, skills order, Paylinq experience, education fix, project order/copy |

---

## Task 1: Case study content model and Mint data

**Files:**
- Create: `src/lib/case-studies/types.ts`
- Create: `src/lib/case-studies/mint.ts`
- Create: `src/lib/case-studies/index.ts`

**Interfaces:**
- Consumes: nothing
- Produces: `type CaseStudy`, `type Metric = { value: string; label: string }`,
  `type Block = { heading: string; body: string[] }`,
  `type Figure`, `type DemoKey = "mint-bolt-on-flow"`,
  `const caseStudies: CaseStudy[]`,
  `function getCaseStudy(slug: string): CaseStudy | undefined`,
  `const caseStudySlugs: string[]`

- [ ] **Step 1: Write the failing test**

Create `src/lib/case-studies/index.test.ts`:

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { caseStudies, getCaseStudy, caseStudySlugs } from "./index.ts";

test("exposes at least one case study", () => {
  assert.ok(caseStudies.length >= 1);
});

test("slugs are unique and match the studies", () => {
  assert.deepEqual(caseStudySlugs, caseStudies.map((c) => c.slug));
  assert.equal(new Set(caseStudySlugs).size, caseStudySlugs.length);
});

test("getCaseStudy finds a known slug and rejects an unknown one", () => {
  assert.equal(getCaseStudy("mint-bolt-on-flow")?.company, "Mint Mobile");
  assert.equal(getCaseStudy("nope"), undefined);
});

test("every study has the six required sections populated", () => {
  for (const c of caseStudies) {
    assert.ok(c.problem.length > 0, `${c.slug} problem`);
    assert.ok(c.owned.length > 0, `${c.slug} owned`);
    assert.ok(c.reasoning.length > 0, `${c.slug} reasoning`);
    assert.ok(c.implementation.length > 0, `${c.slug} implementation`);
    assert.ok(c.stack.length > 0, `${c.slug} stack`);
    assert.ok(c.outcome.body.length > 0, `${c.slug} outcome`);
  }
});

test("every figure declares its kind so labelling cannot be skipped", () => {
  for (const c of caseStudies) {
    for (const f of c.figures ?? []) {
      assert.ok(["screenshot", "recreation", "diagram"].includes(f.kind));
    }
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test src/lib/case-studies/index.test.ts`
Expected: FAIL — `Cannot find module './index.ts'`

- [ ] **Step 3: Write the types**

Create `src/lib/case-studies/types.ts`:

```ts
export type Metric = { value: string; label: string };

export type Block = { heading: string; body: string[] };

export type DemoKey = "mint-bolt-on-flow";

/** `kind` drives which label chrome renders. It has no default on purpose. */
export type Figure = {
  src: string;
  alt: string;
  caption: string;
  kind: "screenshot" | "recreation" | "diagram";
  width: number;
  height: number;
  device?: "desktop" | "mobile";
};

export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  headline: Metric;
  problem: string[];
  owned: string[];
  collaborated?: string[];
  reasoning: Block[];
  implementation: Block[];
  stack: string[];
  outcome: { metrics: Metric[]; body: string[] };
  figures?: Figure[];
  demo?: { component: DemoKey; caption: string };
};
```

- [ ] **Step 4: Write the Mint content**

Create `src/lib/case-studies/mint.ts`. Every claim below came from interview —
do not embellish, do not add touch/mobile claims to the hover decision.

```ts
import type { CaseStudy } from "./types.ts";

export const mint: CaseStudy = {
  slug: "mint-bolt-on-flow",
  title: "Buying a plan add-on without texting a shortcode",
  company: "Mint Mobile",
  role: "Software Engineer",
  period: "Sept 2022 — June 2026",
  summary:
    "Customers bought plan add-ons by dialling 6700 and sending SMS commands. I designed and built the web flow that replaced it — 32 wireframes, four payment paths, and the API routes underneath.",
  headline: { value: "99%", label: "successful transaction completion" },

  problem: [
    "There was no interface. To buy a bolt-on — an add-on to an existing plan — a customer dialled 6700 and sent SMS commands. That was the entire purchase experience.",
    "It generated exactly the problems you would expect. Complaints accumulated, and CARE tickets piled up from customers who could not tell whether a purchase had worked. Product asked for a web flow built on the newest APIs, with reducing ticket volume as the explicit goal.",
    "The ask was reasonably well defined. Some UI primitives already existed in the account management site, but the pieces that mattered most — the selection surface and the running cost calculator — did not.",
  ],

  owned: [
    "End-to-end design of the flow, from concept through 32 wireframes to launch",
    "The responsive React implementation",
    "The API route design — because a web client could reach the services directly, rather than through the routing layer the 6700 shortcode depended on",
    "Error and recovery states across four payment providers",
  ],
  collaborated: [
    "The visual language was Mint's existing brand system, not mine",
    "The customer dashboard the flow launches from already existed",
  ],

  reasoning: [
    {
      heading: "Show the price while the decision is being made",
      body: [
        "Cost is the actual decision a customer is making when they pick add-ons, so the running total updates on every selection instead of appearing for the first time at review.",
        "This is why the calculator had to be built rather than borrowed — nothing in the existing component set held derived state across a multi-select and re-rendered a price from it.",
      ],
    },
    {
      heading: "Info text on hover, not on click",
      body: [
        "A previous project had shipped click-to-reveal info buttons and generated complaints from customers who never saw the information, because nothing told them there was anything to click.",
        "I argued for revealing on hover instead. The reasoning was not subtle: make it as hard as possible to miss. If the information matters enough to put on the screen, it should not be behind a gesture nobody knows to perform. I made that case and it shipped that way.",
      ],
    },
    {
      heading: "Four failure paths beat one",
      body: [
        "We wanted a single, uniform payment error screen. It could not hold.",
        "Credit card and stored-balance wallet fail inside our own flow, where we know exactly what went wrong and can say so. PayPal and ePay hand control to a third-party portal rendered inside our app — when those fail, the customer has already left and come back, and we genuinely do not know whether they abandoned, timed out, or were declined.",
        "Writing one error message for both situations would have meant writing a vague one for all four. We shipped four distinct paths instead, each saying only what was actually true and offering a recovery that worked for that provider.",
      ],
    },
  ],

  implementation: [
    {
      heading: "State",
      body: [
        "Multi-step state lived in a React Context instantiated when the customer entered the bolt-on tab, so selections, pricing, and payment choice survived step transitions without threading props through every screen or leaking into global state.",
        "Validation ran through a form library on a custom page rather than a generic form renderer, because the payment step branches four ways and a declarative schema would have fought that.",
      ],
    },
    {
      heading: "Pricing",
      body: [
        "The calculator computes client-side over pricing values returned by the API. Selecting an add-on does not cost a round trip, so the total responds immediately.",
      ],
    },
    {
      heading: "The part that outlived the project",
      body: [
        "The calculator was picked up and reused in the plan activation flow. It was built as a self-contained piece with its own inputs and no knowledge of the bolt-on context, which is the only reason that was possible.",
      ],
    },
    {
      heading: "Routes",
      body: [
        "The 6700 shortcode reached our services through a separate routing layer built for SMS. A web client did not need it, so I designed the API routes the flow consumes directly.",
      ],
    },
  ],

  stack: ["React", "TypeScript", "React Context", "GraphQL", "Node.js"],

  outcome: {
    metrics: [
      { value: "99%", label: "transaction completion" },
      { value: "32", label: "wireframes" },
      { value: "4", label: "payment paths" },
    ],
    body: [
      "The flow launched and held a 99% successful completion rate, measured at the final API endpoint in the transaction. The residual failures were expired sessions and invalid payment methods.",
      "It replaced an SMS shortcode as the way customers bought add-ons.",
    ],
  },

  demo: {
    component: "mint-bolt-on-flow",
    caption:
      "A working recreation of the flow's shape: multi-select with a live running total, then a payment step that branches four ways. Built from scratch in this site's own design system — it reproduces the interaction logic, not Mint's visual design.",
  },
};
```

- [ ] **Step 5: Write the barrel**

Create `src/lib/case-studies/index.ts`:

```ts
import type { CaseStudy } from "./types.ts";
import { mint } from "./mint.ts";

export type { CaseStudy, Metric, Block, Figure, DemoKey } from "./types.ts";

export const caseStudies: readonly CaseStudy[] = [mint];

export const caseStudySlugs: readonly string[] = caseStudies.map((c) => c.slug);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
```

> **Note on `.ts` extensions:** `node --test` resolves relative TypeScript
> imports by exact path, so intra-module imports carry `.ts`. This is valid for
> the bundler resolution used by Next 16 + TypeScript 5. If `tsc --noEmit`
> objects, set `"allowImportingTsExtensions": true` in `tsconfig.json`
> `compilerOptions` — it is already implied by `"moduleResolution": "bundler"`
> plus `"noEmit": true`.

- [ ] **Step 6: Run tests and typecheck**

```bash
node --test src/lib/case-studies/index.test.ts
npx tsc --noEmit
```
Expected: 5 tests pass; tsc silent.

- [ ] **Step 7: Commit**

```bash
git add src/lib/case-studies docs/superpowers
git commit -m "feat(work): add case study content model and Mint Mobile study"
```

---

## Task 2: Mint flow logic (pure, tested)

**Files:**
- Create: `src/components/demos/mint-flow-logic.ts`
- Create: `src/components/demos/mint-flow-logic.test.ts`

**Interfaces:**
- Consumes: nothing
- Produces: `BOLT_ONS`, `type BoltOn`, `type PaymentKind`, `type Step`,
  `type Outcome`, `type FlowState`, `type FlowEvent`, `initialState`,
  `reducer(state, event)`, `monthlyTotalCents(ids)`, `formatUsd(cents)`,
  `failureFor(kind, totalCents)`, `canAdvance(state)`,
  `WALLET_BALANCE_CENTS`

- [ ] **Step 1: Write the failing tests**

Create `src/components/demos/mint-flow-logic.test.ts`:

```ts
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
  assert.equal(new Set(headlines).size, 4, "each path must say something different");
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
    assert.match(f.detail, new RegExp(formatUsd(WALLET_BALANCE_CENTS).replace("$", "\\$")));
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test src/components/demos/mint-flow-logic.test.ts`
Expected: FAIL — `Cannot find module './mint-flow-logic.ts'`

- [ ] **Step 3: Implement the logic**

Create `src/components/demos/mint-flow-logic.ts`:

```ts
/**
 * Pure state machine for the Mint bolt-on flow recreation.
 *
 * Deliberately free of React so the branching — which is the interesting part —
 * can be tested without a DOM. Money is integer cents throughout.
 */

export type BoltOn = {
  id: string;
  name: string;
  blurb: string;
  monthlyCents: number;
};

/** Generic telecom add-ons. No Mint product names, no real pricing. */
export const BOLT_ONS: readonly BoltOn[] = [
  { id: "data", name: "Extra data", blurb: "5 GB added to your monthly allowance", monthlyCents: 1000 },
  { id: "intl", name: "International calling", blurb: "Calls to 60+ countries", monthlyCents: 500 },
  { id: "hotspot", name: "Mobile hotspot", blurb: "Share your connection with other devices", monthlyCents: 500 },
  { id: "roaming", name: "Roaming pass", blurb: "Keep your plan working abroad for 30 days", monthlyCents: 1500 },
];

export const WALLET_BALANCE_CENTS = 800;

export type PaymentKind = "card" | "wallet" | "paypal" | "epay";
export type Step = "select" | "confirm" | "payment" | "result";

export type Outcome =
  | { ok: true }
  | { ok: false; kind: PaymentKind; headline: string; detail: string; recovery: string };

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

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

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
 * stated. PayPal and ePay fail after control was handed to a third-party portal,
 * where it genuinely is not known whether the customer abandoned, timed out, or
 * was declined — so those messages promise less. Collapsing these into one
 * screen would have meant writing the vaguest of the four for all four.
 */
export function failureFor(kind: PaymentKind, totalCents: number): Outcome {
  switch (kind) {
    case "card":
      return {
        ok: false,
        kind,
        headline: "Your card was declined",
        detail: "The bank declined the charge. Your plan has not changed and you have not been billed.",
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
        detail: "You came back from PayPal before the payment was approved. Nothing has been charged.",
        recovery: "Reopen PayPal to finish, or pick another payment method.",
      };
    case "epay":
      return {
        ok: false,
        kind,
        headline: "The ePay session expired",
        detail: "The ePay window was open too long and the session timed out. Nothing has been charged.",
        recovery: "Start the ePay payment again, or pick another payment method.",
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
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test src/components/demos/mint-flow-logic.test.ts`
Expected: 13 tests pass.

- [ ] **Step 5: Typecheck and commit**

```bash
npx tsc --noEmit
git add src/components/demos
git commit -m "feat(demo): add tested pure state machine for Mint bolt-on flow"
```

---

## Task 3: RecreationFrame and the MintBoltOnFlow component

**Files:**
- Create: `src/components/demos/RecreationFrame.tsx`
- Create: `src/components/demos/MintBoltOnFlow.tsx`

**Interfaces:**
- Consumes: everything exported from `mint-flow-logic.ts` (Task 2)
- Produces: `<RecreationFrame caption={string}>{children}</RecreationFrame>`,
  `<MintBoltOnFlow />` (default-exportable client component)

- [ ] **Step 1: Build RecreationFrame**

The disclosure lives here and only here. Create
`src/components/demos/RecreationFrame.tsx`:

```tsx
export function RecreationFrame({
  caption,
  children,
}: {
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-10 not-prose">
      <p className="mb-3 text-sm leading-relaxed text-muted">{caption}</p>
      <div className="overflow-hidden rounded-2xl border border-rule bg-card/70">
        <div className="flex items-start gap-2.5 border-b border-rule bg-background/60 px-4 py-2.5">
          <span
            aria-hidden
            className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
          />
          <p className="font-mono text-[0.7rem] leading-relaxed uppercase tracking-[0.12em] text-muted">
            <span className="text-foreground/80">Sanitized recreation.</span>{" "}
            Built from scratch for this site to illustrate flow and interaction
            logic. Not a production screenshot; contains no proprietary assets,
            designs, or data.
          </p>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </figure>
  );
}
```

- [ ] **Step 2: Build MintBoltOnFlow**

Create `src/components/demos/MintBoltOnFlow.tsx`. Requirements, all load-bearing:

- `"use client"` at the top; `useReducer(reducer, initialState)`.
- **Step indicator**: four dots labelled Select / Review / Payment / Done. Current
  step marked with `aria-current="step"`. Completed steps filled with
  `bg-accent`, upcoming with `bg-rule`.
- **Select step**: each bolt-on is a `<button role="checkbox" aria-checked>` card
  showing name, blurb, and `formatUsd(monthlyCents)`. Selected state uses
  `border-accent` + `bg-accent-tint`, not colour alone — add a `✓` glyph so it
  does not rely on colour perception.
- **Running total**: a sticky-feeling summary bar always visible on the select
  step, reading `formatUsd(monthlyTotalCents(selectedIds))` + `/month`. Wrap the
  amount in `aria-live="polite"` so the change is announced.
- **Confirm step**: itemised list of selections with prices, then the total.
- **Payment step**: four options — Card, Balance, PayPal, ePay — as radio-style
  buttons with `role="radio"` / `aria-checked`. Group Card and Balance under a
  "Saved" heading and PayPal/ePay under "Other methods", mirroring the real
  saved-and-favourited grouping. Below them a labelled checkbox: *"Simulate a
  failed payment"* — this is a demo affordance and is allowed to look like one.
- **Result step**: on success, a confirmation with the monthly total. On failure,
  render `outcome.headline`, `outcome.detail`, `outcome.recovery` and a **"Try
  again"** button dispatching `{type:"back"}`. Failure headline uses
  `text-accent`, never a new red — the site has no error colour and this must not
  introduce one.
- **Reset**: a "Start over" text button visible on every step past select,
  dispatching `{type:"reset"}`.
- **Navigation**: Back / Continue buttons. Continue is `disabled` when
  `!canAdvance(state)`, styled `disabled:opacity-40 disabled:cursor-not-allowed`.
- **Responsive**: bolt-on cards `grid gap-3 sm:grid-cols-2`; payment options
  stack on mobile. Must work at 375px with no horizontal scroll.
- **Motion**: transitions on `opacity`/`transform` only, all wrapped so
  `@media (prefers-reduced-motion: reduce)` disables them. The global CSS already
  has this rule for `[data-reveal]`; use plain Tailwind `transition-*` classes
  which the existing reduced-motion block does not cover, so add
  `motion-reduce:transition-none` to each.

- [ ] **Step 3: Verify it compiles and renders in isolation**

```bash
npx tsc --noEmit
npm run lint
```
Expected: tsc silent; lint reports exactly 1 error (the pre-existing
`Reveal.tsx:28`). Any second error is a regression — fix before continuing.

- [ ] **Step 4: Commit**

```bash
git add src/components/demos
git commit -m "feat(demo): add labelled recreation frame and Mint bolt-on flow UI"
```

---

## Task 4: Case study page primitives

**Files:**
- Create: `src/components/case-study/CaseStudyHeader.tsx`
- Create: `src/components/case-study/CaseStudySection.tsx`
- Create: `src/components/case-study/ProseBlocks.tsx`
- Create: `src/components/case-study/MetricRow.tsx`
- Create: `src/components/case-study/TagList.tsx`

**Interfaces:**
- Consumes: `CaseStudy`, `Metric`, `Block` from `src/lib/case-studies` (Task 1)
- Produces:
  - `<CaseStudyHeader study={CaseStudy} />`
  - `<CaseStudySection number={string} label={string} id={string}>{children}</CaseStudySection>`
  - `<ProseBlocks blocks={Block[]} />`
  - `<MetricRow metrics={Metric[]} />`
  - `<TagList items={string[]} />`

- [ ] **Step 1: Extract TagList from Projects**

`src/components/sections/Projects.tsx:32-41` currently inlines the tech pill
markup. Move it verbatim into `src/components/case-study/TagList.tsx`:

```tsx
export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-rule bg-background/50 px-2.5 py-0.5 font-mono text-[0.7rem] text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
```

- [ ] **Step 2: Build CaseStudySection**

Mirrors `SectionHeading`'s visual language (mono number in accent, uppercase
tracked label, hairline rule) but scoped inside an article:

```tsx
export function CaseStudySection({
  number,
  label,
  id,
  children,
}: {
  number: string;
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-10 sm:py-12">
      <div className="mb-6 flex items-center gap-4 scroll-mt-24" id={id}>
        <span className="font-mono text-xs text-accent tabular-nums">{number}</span>
        <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-foreground/70">
          {label}
        </h2>
        <span aria-hidden className="h-px flex-1 bg-rule" />
      </div>
      {children}
    </section>
  );
}
```

- [ ] **Step 3: Build ProseBlocks and MetricRow**

```tsx
// ProseBlocks.tsx
import type { Block } from "@/lib/case-studies";

export function ProseBlocks({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((b) => (
        <div key={b.heading} className="max-w-2xl">
          <h3 className="font-serif text-xl tracking-tight text-foreground">
            {b.heading}
          </h3>
          <div className="mt-3 space-y-3 leading-relaxed text-foreground/80">
            {b.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
```

```tsx
// MetricRow.tsx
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
```

- [ ] **Step 4: Build CaseStudyHeader**

Renders: a back link to `/work`, mono eyebrow `company · role · period`, the
serif title at `text-4xl sm:text-6xl` with `leading-[1.02]`, the summary at
`text-lg text-foreground/80 max-w-2xl`, and the headline metric as
`font-serif text-5xl text-accent` with its label beneath in mono. Use `Reveal`
for entrance consistent with the rest of the site.

- [ ] **Step 5: Point Projects at TagList**

Modify `src/components/sections/Projects.tsx` to import `TagList` and replace the
inlined `<ul>`. Behaviour must be pixel-identical — this is a pure extraction.

- [ ] **Step 6: Verify and commit**

```bash
npx tsc --noEmit && npm run lint && npm run build
git add src/components
git commit -m "feat(work): add case study page primitives; extract TagList"
```

---

## Task 5: `/work` index and `/work/[slug]` pages

**Files:**
- Create: `src/app/work/page.tsx`
- Create: `src/app/work/[slug]/page.tsx`

**Interfaces:**
- Consumes: `caseStudies`, `getCaseStudy`, `caseStudySlugs` (Task 1); all
  primitives from Task 4; `MintBoltOnFlow` + `RecreationFrame` (Task 3)
- Produces: routes `/work` and `/work/<slug>`

- [ ] **Step 1: Build the case study route**

Create `src/app/work/[slug]/page.tsx`. **`params` is a Promise in Next 16.**

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { CaseStudyHeader } from "@/components/case-study/CaseStudyHeader";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { ProseBlocks } from "@/components/case-study/ProseBlocks";
import { MetricRow } from "@/components/case-study/MetricRow";
import { TagList } from "@/components/case-study/TagList";
import { RecreationFrame } from "@/components/demos/RecreationFrame";
import { MintBoltOnFlow } from "@/components/demos/MintBoltOnFlow";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} — ${study.company}`,
    description: study.summary,
    openGraph: { title: study.title, description: study.summary, type: "article" },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 sm:px-8">
        <CaseStudyHeader study={study} />

        <CaseStudySection number="01" label="The problem" id="problem">
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/85">
            {study.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection number="02" label="What I owned" id="owned">
          <ul className="max-w-2xl space-y-2.5 text-foreground/80">
            {study.owned.map((o, i) => (
              <li key={i} className="flex gap-2.5 leading-relaxed">
                <span aria-hidden className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
          {study.collaborated?.length ? (
            <div className="mt-6 max-w-2xl border-l-2 border-rule pl-4">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                Not mine
              </p>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
                {study.collaborated.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </CaseStudySection>

        <CaseStudySection number="03" label="Product & design reasoning" id="reasoning">
          <ProseBlocks blocks={study.reasoning} />
          {study.demo?.component === "mint-bolt-on-flow" ? (
            <RecreationFrame caption={study.demo.caption}>
              <MintBoltOnFlow />
            </RecreationFrame>
          ) : null}
        </CaseStudySection>

        <CaseStudySection number="04" label="Implementation" id="implementation">
          <ProseBlocks blocks={study.implementation} />
        </CaseStudySection>

        <CaseStudySection number="05" label="Stack" id="stack">
          <TagList items={study.stack} />
        </CaseStudySection>

        <CaseStudySection number="06" label="Outcome" id="outcome">
          <MetricRow metrics={study.outcome.metrics} />
          <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/85">
            {study.outcome.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </CaseStudySection>
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Build the `/work` index**

Create `src/app/work/page.tsx`: `Nav`, a `max-w-2xl` intro (serif h1 "Selected
work", one paragraph framing these as production work he owned end to end), then
one card per study linking to `/work/<slug>` — mono eyebrow `company · period`,
serif title, summary, headline metric, "Read case study →". Export
`metadata: Metadata` with title `"Selected work"` and a description. Reuse the
hover treatment from `Projects.tsx:11`
(`hover:-translate-y-1 hover:border-accent/40 hover:shadow-[...]`).

- [ ] **Step 3: Verify routes build and prerender**

```bash
npm run build
```
Expected: build output lists `/work` and `/work/[slug]` as static, with
`/work/mint-bolt-on-flow` prerendered.

- [ ] **Step 4: Check an unknown slug 404s**

```bash
npm run dev
```
Visit `http://localhost:3000/work/does-not-exist` → Next 404 page.
Visit `http://localhost:3000/work/mint-bolt-on-flow` → full page, demo clickable.
Walk the demo: select two add-ons, confirm the total updates, continue, pick
PayPal, tick "Simulate a failed payment", submit, confirm the PayPal-specific
copy appears. Repeat for the other three methods and confirm all four differ.
Resize to 375px and confirm no horizontal scroll.

- [ ] **Step 5: Commit**

```bash
git add src/app/work
git commit -m "feat(work): add /work index and case study routes"
```

---

## Task 6: Route-aware navigation

**Files:**
- Modify: `src/components/Nav.tsx`

**Interfaces:**
- Consumes: nothing new
- Produces: `<Nav />` unchanged in signature; links now resolve correctly off-home

**Why:** `Nav` currently emits bare fragments (`#about`, `#skills`). On
`/work/<slug>` those resolve against the case study page and go nowhere.

- [ ] **Step 1: Make the anchors absolute and add Work**

Convert `Nav` to a client component using `usePathname()`, or — preferred, since
it avoids shipping JS for this — keep it a server component and simply emit
`/#about`-style hrefs unconditionally. A root-relative fragment link works
correctly from every route including `/`, so **no client hook is needed**.

```tsx
const sections = [
  { href: "/work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];
```

Keep the existing `<a>` markup and classes. Use `Link` for `/work` only.

> Trade-off accepted: on the homepage these become full-URL fragment links, so
> the browser updates the address bar to `/#about` rather than scrolling from a
> bare hash. Smooth scrolling still works — `html { scroll-behavior: smooth }` in
> `globals.css:32` applies to same-document fragment navigation either way.

- [ ] **Step 2: Verify from both contexts**

```bash
npm run dev
```
From `/`: click About → scrolls, no reload.
From `/work/mint-bolt-on-flow`: click Skills → lands on `/` at the Skills
section. Click Work → `/work`.

- [ ] **Step 3: Commit**

```bash
git add src/components/Nav.tsx
git commit -m "fix(nav): make section links route-aware and add Work"
```

---

## Task 7: Selected Work homepage section

**Files:**
- Create: `src/components/sections/SelectedWork.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/components/sections/Projects.tsx` (heading + number)
- Modify: `src/components/sections/Skills.tsx`, `Experience.tsx`,
  `Education.tsx`, `Contact.tsx` (section numbers only)

**Interfaces:**
- Consumes: `caseStudies` (Task 1), `SectionHeading`, `Reveal`
- Produces: `<SelectedWork />`

- [ ] **Step 1: Build SelectedWork**

Cards linking to `/work/<slug>`, visually heavier than project cards to signal
primacy: mono eyebrow `company · period`, `font-serif text-2xl` title, summary at
`text-foreground/80`, headline metric as `font-serif text-3xl text-accent` with a
mono label, and `Read case study →` with the existing `link-underline` class.
Wrap each in `Reveal` with `delay={index * 80}`, matching `Projects.tsx:10`.

- [ ] **Step 2: Renumber sections**

| Component | Old | New |
|---|---|---|
| `About` | 01 | 01 |
| `SelectedWork` | — | 02 |
| `Projects` | 02 | 03 |
| `Skills` | 03 | 04 |
| `Experience` | 04 | 05 |
| `Education` | 05 | 06 |
| `Contact` | 06 | 07 |

Also change `Projects`' `SectionHeading` `label` from `"Projects"` to
`"Side Projects"`. **Keep `id="projects"`** — `Nav` links to `/#projects` and
changing it would break the anchor.

- [ ] **Step 3: Wire into the homepage**

Modify `src/app/page.tsx` to import and render `<SelectedWork />` between
`<About />` and `<Projects />`.

- [ ] **Step 4: Widen the homepage container**

`src/app/page.tsx:15` uses `max-w-2xl` while `Nav` (`Nav.tsx:16`) and `Footer`
(`Footer.tsx:9`) use `max-w-3xl`, so the content column is already narrower than
its chrome. Leave this as-is — it is the existing intentional measure and this
plan does not restyle the homepage. Noted only so it is not "fixed" by mistake.

- [ ] **Step 5: Verify and commit**

```bash
npx tsc --noEmit && npm run lint && npm run build
git add src/app/page.tsx src/components/sections
git commit -m "feat(work): add Selected Work section and renumber homepage sections"
```

---

## Task 8: Content and positioning rewrite

**Files:**
- Modify: `src/lib/content.ts`

**Interfaces:**
- Consumes: nothing
- Produces: same `content` shape; values updated

- [ ] **Step 1: Fix the factual errors**

Two are outright wrong against the resume:

- `content.experience` has **no Paylinq entry at all** and shows Mint Mobile as
  `"September 2022 — Present"`. Add Paylinq (`AI Software Engineer`,
  `"June 2026 — Present"`) as the **first** entry and change Mint's period to
  `"September 2022 — June 2026"`.
- `content.education[0].degree` reads `"B.S., Econometrics — Quantitative
  Analysis"`; the resume says **`"B.S., Economics — Quantitative Analysis"`**.

Paylinq bullets, drawn from the resume:

```ts
{
  role: "AI Software Engineer",
  company: "Paylinq",
  period: "June 2026 — Present",
  bullets: [
    "Led 0→1 development of the Creator Program, owning product design, database architecture, backend APIs, and the React frontend for a referral platform paying creators commission on customer sign-ups.",
    "Owned end-to-end integration of the Expedia and Tremendous APIs, launching booking and rewards experiences that increased customer bookings and drove incremental revenue.",
    "Ran A/B tests with Optimizely across multiple funnels, analysing conversion, completion, and engagement to identify higher-performing flows.",
    "Designed and implemented an AI tokenomics gateway over Claude models with dynamic routing, membership-tier gating, usage tracking, and credit enforcement.",
  ],
},
```

- [ ] **Step 2: Reposition role, hero, and about**

- `content.role`: `"Software Engineer"` → `"Full Stack Software Engineer"`
- `content.hero.sub`: currently pitches infrastructure —
  *"from mobile UIs to the infra that runs LLMs in production"*. Replace with
  copy leading on product and interface ownership, e.g.:
  > "I take products from a vague idea through wireframes, interface, and shipped
  > React — and own the backend underneath them."
- `content.tagline`: align with the above (it feeds `<meta description>` via
  `layout.tsx:32`).
- `content.about.paragraphs`: rewrite the second paragraph, which currently reads
  *"Lately I've been most interested in the developer-tooling layer for
  LLM-powered products"*. Replace with one paragraph on end-to-end product
  ownership and one **concrete** paragraph on AI tooling — what it changes about
  the scope of work he takes on, not a list of tool names.

- [ ] **Step 3: Reorder skills**

`content.skills` is an object; key order is its render order via
`Object.entries` in `Skills.tsx:7`. Reorder to: **Frontend**, **AI/ML**,
**Backend**, **Dev Tools**. Rename the `Frontend` key to `"Frontend & Design"`
and add `"Figma"` — both appear on the resume and neither is currently listed.

- [ ] **Step 4: Promote Rift Analyst**

Move the `Rift Analyst` entry to index 0 of `content.projects`. Rewrite its
`description` to lead with the interface and the data visualisation; the AI
plumbing moves to the second sentence. The current copy opens with *"Built on the
Vercel AI SDK with Claude Haiku 4.5 running a tool loop over two data sources"* —
an infrastructure pitch for a role hiring on interface.

- [ ] **Step 5: Verify against the resume**

Read `/Users/prithjaganathan/Downloads/Prith Jaganathan August 2026 Resume.pdf`
and confirm every company, title, date range, and the degree name now match.
A reviewer will have both open.

- [ ] **Step 6: Verify and commit**

```bash
npx tsc --noEmit && npm run lint && npm run build
git add src/lib/content.ts
git commit -m "content: add Paylinq, fix degree name, reposition for product engineering"
```

---

## Task 9: Sitemap and case study OG images

**Files:**
- Modify: `src/app/sitemap.ts`
- Create: `src/app/work/[slug]/opengraph-image.tsx`

**Interfaces:**
- Consumes: `caseStudies`, `getCaseStudy` (Task 1); `siteUrl` from `@/lib/site`
- Produces: sitemap entries; per-study OG images

- [ ] **Step 1: Extend the sitemap**

`src/app/sitemap.ts` currently returns only the root URL. Add `/work` at priority
`0.9` and each case study at `0.8`:

```ts
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { caseStudies } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...caseStudies.map((c) => ({
      url: `${siteUrl}/work/${c.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
```

- [ ] **Step 2: Add the OG image**

Create `src/app/work/[slug]/opengraph-image.tsx` following the existing
`src/app/opengraph-image.tsx` — read it first and reuse its palette, size, and
`ImageResponse` setup so the two cards are visibly siblings. It must `await
params`, look the study up, and render company · title · headline metric. Export
`generateStaticParams` alongside so the images prerender.

- [ ] **Step 3: Verify and commit**

```bash
npm run build
```
Expected: build lists prerendered OG routes for each study.

```bash
git add src/app/sitemap.ts src/app/work
git commit -m "feat(work): add case studies to sitemap and generate OG cards"
```

---

## Task 10: Paylinq case study — BLOCKED

**Do not start.** Blocked on inputs listed in spec §11:

1. Clean screenshot retakes — extension-free profile, demo persona, no
   `localhost` in frame, fake referral code, both creator and member surfaces
2. Seeded member dashboard data (currently every member surface is `$0.00`)
3. Mobile captures at 390px, including what the sidebar collapses to
4. Paylinq outcome — a real figure or an explicit honest ceiling
5. **What the AI-assisted design review flagged that Prith rejected, and why** —
   spec §6 requires this; without it the section reads as compliance rather than
   judgment

When unblocked: create `src/lib/case-studies/paylinq.ts`, add it to the
`caseStudies` array in `index.ts`, drop images under
`public/work/paylinq-three-surfaces/`, and build a `FigureImage` component
(`kind: "screenshot"` renders a plain caption; `kind: "recreation"` must route
through `RecreationFrame`). The before/after metrics comparison needs a
side-by-side figure layout that stacks on mobile.

---

## Self-Review

**Spec coverage**

| Spec section | Task |
|---|---|
| §2 IA / routes | 5, 6, 7 |
| §3 Data model | 1 |
| §4 Page template, Next 16 `params`, Nav fix, sitemap, OG | 4, 5, 6, 9 |
| §5 Mint case study | 1, 2, 3 |
| §6 Paylinq | 10 (blocked) |
| §7 Demo + RecreationFrame | 2, 3 |
| §8 Unification artifacts | 10 (belong to the Paylinq study) |
| §9 Screenshot pipeline | 10 (blocked) |
| §10 Homepage + content | 7, 8 |
| §11 Open items | tracked in 10 |
| §13 Honesty rules | enforced in 3 (single frame), 1 (`kind` required), 8 (resume check) |

**Gap found and closed:** spec §10 calls for featured treatment on the first side
project; folded into Task 8 Step 4 rather than given its own task, since it is a
copy-and-order change to the same file.

**Placeholder scan:** none. Task 10 is explicitly blocked with named inputs
rather than a "TBD".

**Type consistency:** `Metric`, `Block`, `Figure`, `CaseStudy`, `DemoKey`
defined once in Task 1 and referenced by those exact names in Tasks 3–9.
`reducer`, `canAdvance`, `monthlyTotalCents`, `formatUsd`, `failureFor`,
`initialState`, `BOLT_ONS`, `WALLET_BALANCE_CENTS` defined in Task 2 and used
under identical names in Tasks 2–3. `TagList` extracted in Task 4 and consumed in
Tasks 4 and 5.
