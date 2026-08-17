# Selected Work / Case Studies — Design

**Date:** 2026-08-17
**Status:** Awaiting review
**Context:** Adding a case-studies section to prithjaganathan.com, targeted at the
BDGE "Design-First / UI-UX-Heavy Product Engineer" role, while remaining usable
for general Full Stack / Product Engineer applications.

---

## 1. Goal and positioning

BDGE hires on **taste and judgment**, not job title. The site must demonstrate:
visual/UI instinct, product reasoning, frontend engineering, concept → wireframe
→ interface → production ownership, React/Next/TS, responsive design, reusable
component systems, and heavy AI-tool usage.

**Positioning constraint:** Prith stays a *Full Stack Software Engineer with
strong frontend, UX, and product ownership*. Not a product designer. The role
label does not change. Case studies read as **engineering decision logs**, not
design-process narratives.

**Non-goal:** a generic UX portfolio. No "my process" diagrams, no persona
posters, no double-diamond.

### The differentiator

The visual proof is **working React built in the site's own design system**, not
pictures of interfaces. A designer's portfolio shows a screenshot; this one
renders a live, clickable, responsive artifact. The case studies *are* the work
sample.

---

## 2. Information architecture

```
/                              Hero → About → Selected Work (2) → Side Projects (4)
                               → Skills → Experience → Education → Contact
/work                          Index. Clean shareable URL for application forms.
/work/mint-bolt-on-flow        Case study 01
/work/paylinq-three-surfaces   Case study 02
```

Homepage section numbers renumber to `01–07`:
About 01, Selected Work 02, Side Projects 03, Skills 04, Experience 05,
Education 06, Contact 07.

`Projects` section is renamed **Side Projects**. The split between owned
production work and personal builds is itself a credibility signal.

**`/work` exists deliberately.** `prithjaganathan.com/work` pastes into BDGE's
"Portfolio or examples of work" field far better than a `/#work` fragment.

---

## 3. Data model

New file `src/lib/case-studies.ts`. Kept separate from `content.ts`, which has a
"one file, every word" contract that long-form prose would wreck. `content.ts`
does not import it; the Selected Work section reads it directly.

```ts
export type Metric = { value: string; label: string };

export type Block = { heading: string; body: string[] };

export type Figure = {
  src: string;            // /work/<slug>/<name>.png
  alt: string;
  caption: string;
  kind: "screenshot" | "recreation" | "diagram";
  device?: "desktop" | "mobile";
};

export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  role: string;
  period: string;
  summary: string;                 // card copy + meta description
  headline: Metric;                // hero stat
  problem: string[];
  owned: string[];
  collaborated?: string[];         // what was NOT owned — credibility
  reasoning: Block[];              // the decisions and the why
  implementation: Block[];
  stack: string[];
  outcome: { metrics: Metric[]; body: string[] };
  figures?: Figure[];
  demo?: { component: DemoKey; caption: string };
};

export type DemoKey = "mint-bolt-on-flow";
```

`kind` on `Figure` is load-bearing: it drives which label chrome renders. It is
not optional and has no default.

---

## 4. Routes and page template

`src/app/work/page.tsx` — index, static.
`src/app/work/[slug]/page.tsx` — `generateStaticParams` + `generateMetadata`.

**Next 16 note (verified against `node_modules/next/dist/docs`):** `params` is a
`Promise`. Every page/`generateMetadata` signature must `await params`.

```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  ...
}
```

Unknown slug → `notFound()`.

### Layout

Case study pages break out of the homepage's `max-w-2xl` to `max-w-4xl` so demos
and figures have room; prose stays held to `max-w-2xl` inside. Same palette,
type, grain, and `Reveal` motion — a chapter of the same book, not a second site.

### Section spine (identical on every case study)

| # | Section | Purpose |
|---|---------|---------|
| — | Header | company · role · period, serif title, headline metric in terracotta |
| 01 | The problem | business and user context |
| 02 | What I owned | explicit scope; "worked with" line where honest |
| 03 | Product & design reasoning | decision blocks, heading + why. **The section that gets the job.** |
| 04 | Implementation | architecture, component structure, hard parts |
| 05 | Stack | reuses the existing pill component |
| 06 | Outcome | metric row + what shipped |

Demos and figures sit inside §03 or §04 where they support the argument — never
bolted on at the end.

### Nav fix (required, not optional)

`Nav.tsx` currently uses bare anchors (`#about`, `#skills`). These break on every
`/work/*` page. Nav must be route-aware: `#about` on `/`, `/#about` elsewhere.
Add **Work** as the first item.

### Sitemap

`sitemap.ts` gains `/work` and both case study URLs.

### OG images

Per-route `opengraph-image.tsx` under `work/[slug]/` so a link pasted into Slack
renders a real card. Reuses the root OG image's visual language.

---

## 5. Case study 01 — Mint Mobile, bolt-on transaction flow

**Status: content complete.** All material below came from interview; nothing is
inferred.

- **Role/period:** Software Engineer · Mint Mobile · Sept 2022 – June 2026
- **Headline:** 99% — successful transaction completion
- **Slug:** `mint-bolt-on-flow`

### Problem

No interface existed. To buy a bolt-on (plan add-on), customers **dialed 6700 and
sent SMS commands**. Complaints accumulated and CARE (support) tickets piled up.
Business/product asked for a web flow on the newest APIs, explicitly to reduce
ticket volume. The ask was reasonably well-defined; some UI primitives already
existed, but core pieces — notably the interactive calculator — did not.

This is the opening line of the whole portfolio: **not a redesign, the creation
of an interface where none existed.** Purest form of concept → production.

### What he owned

End-to-end design and frontend, plus the API route design. 32 wireframes.
Existing company color scheme was used (not his).

### Flow (drives the demo state machine)

1. Customer dashboard (pre-existing, post-login)
2. Bolt-on tab → fetch plan info + available bolt-ons
3. Multi-select bolt-ons with a **live running calculator** showing added $/month
4. Confirm
5. Payment method — saved/favorited methods plus four types
6. Happy / sad path per payment type

### Reasoning blocks (§03)

**a. Info text on hover, not on click.** A prior project generated complaints
that customers never saw info they had to click to reveal. Position: make it
"as unfuckable as possible." He argued it and won.
*Write as a desktop decision only — do NOT claim touch handling. Per his
instruction: do not overclaim.*

**b. Four sad paths beat one.** The team aimed for a homogeneous payment error
path. It couldn't hold: PayPal and ePay hand off to their own portals rendered
inside the app, so failure happens somewhere Mint doesn't control. Shipped four
distinct error screens across **credit card / stored-balance wallet / PayPal /
ePay**. Nobody invents this detail; it proves he built it.

**c. The live calculator.** Cost of the add-on is the actual decision the
customer is making, so the running total updates on every selection rather than
appearing at review.

### Implementation (§04)

- Multi-step state in **React Context**, instantiated on entering the bolt-on tab
- Form library for validation on a custom page
- Calculator computed **client-side** over pricing values returned by API calls
- **The calculator was reused in the plan activation flow** — this is the
  reusable-component proof point and maps directly to BDGE's "establish reusable
  design patterns and components." Call it out explicitly.
- Because the web app could hit APIs directly rather than through the 6700
  shortcode's separate routing layer, he **designed all the routes**. This is
  what keeps the case study from reading as a designer's.

### Outcome

99% successful completion, measured at the flow's final API endpoint. Residual
failures: expired sessions and invalid payment methods.

### Stack

React · TypeScript · React Context · GraphQL · Node.js

---

## 6. Case study 02 — Paylinq, three surfaces one product

**Status: partially specced. Content gaps marked ⛔ in §11.**

- **Role/period:** AI Software Engineer · Paylinq · June 2026 – present
- **Slug:** `paylinq-three-surfaces`
- **Thesis:** *Three surfaces, one product, and the system that should hold them
  together.* A narrative with an argument, not a gallery.

### Why this structure

Merging the member dashboard, creator program, and account area into one study
with a consistency audit as its spine is stronger than three parallel studies. It
performs BDGE's "establish reusable design patterns" and "improve existing
products when you see weak visual hierarchy / unnecessary complexity" bullets
rather than claiming them.

The opening "what I own here" line names the **Creator Program 0→1 (product
design, database architecture, backend APIs, React frontend)** and the **Expedia
and Tremendous integrations**, preserving the strongest ownership claims without
requiring separate studies.

### Product model (confirmed from screenshots)

Spend-back travel product. Book through partner links — Expedia (hotels,
activities, cars), Aviasales via Travelpayouts (flights) — and a share of
qualifying spend (1% at White tier) accrues as **purchasing power**. Above a $1
minimum it is *deployed* as a gift card via Tremendous, tracked against a $100
milestone. Paid membership on Stripe; tier drives recovery rate.

**Creator Program:** creators share a permanent referral link; referred members
progress **Clicked → Signed Up → Booking Started → Qualified**; a $20 bonus pays
on Qualified and moves **Pending → Approved → Paid**, delivered as a gift card.

### Scope decision — integrations are a line, not a section

The Expedia / Travelpayouts / Tremendous integrations are **backend work** and get
**one sentence** in "what I owned" — enough to carry BDGE's "technical enough to
understand APIs, databases, application architecture" requirement without
spending a section on plumbing for a role hiring on interface.

Tremendous surfaces on its own anyway, in UI already being shown: "Open gift
card" in Payout History, "Payouts are delivered as gift cards to your account
email." Correct altitude — the integration appears as a consequence.

**Consequence:** the member *Recover* page screenshot is **dropped**. This
removes the Expedia contradiction (screenshot says booking links "are being
finalized"; resume claims the integration drove bookings and revenue) entirely.
Blocker #1 in §11 is resolved by omission, not reconciliation.

### Reasoning blocks (§03)

**a. Anonymous referral attribution.** Referred members appear to creators only
as opaque IDs (`#PQL-34AFD`), with the policy stated in the UI at the point of
doubt: *"Referred members are never identified to partners."* A real product
decision with privacy, legal, and trust consequences — and the explanation is
designed into the surface. **Centerpiece of the section.**

**b. The funnel is the interface.** Four attribution states rendered per-referral
rather than a single signup count, with bonus tied to Qualified. The attribution
model *is* the UI.

**c. Answer the anxious question in place.** The through-line across every
surface and both companies:
> "Bonuses stay pending until the referred member's first qualifying transaction completes."
> "Your referral code is permanent — links you have already shared keep working forever."
> "Always start from Paylinq so your recovery is tracked."
> "Referred members are never identified to partners."

Same instinct as the Mint hover decision. This is the portfolio's spine: a
nameable design philosophy demonstrated independently across four years, not
asserted.

**d. Empty states as a first-class surface.** Every member screen at zero state
still reads as designed — a 0%-of-$100 ring that renders as a real object,
"No transactions yet.", "Expedia booking links are being finalized and will
appear here shortly." Unglamorous craft that experienced reviewers notice.

### The audit (§03 continued — the turn)

Honest self-critique. He built all three surfaces; they diverged under delivery
pressure. Documented divergence:

| Surface | Canvas | Chrome | Accent |
|---|---|---|---|
| Member dashboard | Near-black, neutral | Dark sidebar + top bar + CTA | Green + amber |
| Account / Profile | Navy-blue gradient | No sidebar, back-link, right-aligned title | Green + orange |
| Creator dashboard | Light grey/white | Navy sidebar, no top bar | Steel blue |

**A self-critique that only diagnoses is weak. §03 must show the fix.** See §8.

### The metrics-surface revision — a real, shipped before/after

Already done, in production, with screenshots of both states. Not a proposal.

| | Before | After |
|---|---|---|
| Chart | Filled area chart, 6 days, 2 discrete events — read as a solid block, implied continuous volume it did not have | Bar chart over ~30 days; discrete events as discrete bars, spike legible |
| Stat tiles | Six, equal weight, no hierarchy; "Referral Bonuses Earned $40" and "Lifetime Earnings $40" identical adjacent values | Five, with "Referral Bonuses Earned" carrying a tint as the single primary |
| At a Glance | Repeated Clicks and Sign Ups already shown as tiles above | Bookings Started / Qualified Transactions / Current Balance / Paid Out — complements rather than restates |

This is the strongest section in the study: a documented judgment call on the
author's own shipped work, with both states available as real screenshots.

**Framing — DECIDED 2026-08-17.** Written as an AI-assisted design review with
before/after screenshots of both states. BDGE explicitly asks for *"demonstrated
ability to use AI coding tools to move significantly faster without sacrificing
quality"*; this evidences it instead of asserting it. Do **not** claim unaided
discovery.

Structure:
1. What the review flagged (three items: area-chart form over discrete events;
   two tiles carrying identical values; At a Glance restating the tile row)
2. What was changed, and why
3. **What was rejected, and why** ⛔ — needed from Prith. This half is the point:
   it separates judgment from compliance. Without it the section reads as
   "AI told me, I complied," which is weaker than showing no process at all.

### Outcome

⛔ Gap. Write an honest ceiling ("shipped 0→1, running in production") over an
unverifiable number.

### Stack

React · Next.js · TypeScript · Node.js · PostgreSQL · Prisma · Stripe ·
Tremendous API · Expedia · Travelpayouts

---

## 7. Interactive demo — `MintBoltOnFlow`

`src/components/demos/`, client components.

```
RecreationFrame.tsx     Labeled chrome. The disclosure lives in ONE component so
                        it structurally cannot be forgotten or dropped.
MintBoltOnFlow.tsx      4 steps, real state machine, 4-way payment branch,
                        validation + error paths, reset, responsive,
                        reduced-motion aware.
```

### Steps

1. **Select** — multi-select bolt-ons, live running total updating per selection
2. **Confirm** — review added monthly cost
3. **Payment** — choose among card / wallet / PayPal / ePay, including a
   "saved & favorited" group
4. **Result** — success, or the branch-specific failure state

Branch behaviours mirror the real constraint: card fails inline on validation;
wallet fails on insufficient balance; PayPal and ePay simulate an external
portal handoff, which is *why* four distinct error screens were needed.

### Hard rules

- Site palette and typography only. **No Mint brand colors, no logos, no
  wordmarks.**
- Generic product nouns; invented pricing and data.
- Does not mimic the production visual design. Illustrates **flow and interaction
  logic** — which is exactly what the label claims.
- Keyboard operable; `prefers-reduced-motion` respected.
- Works at 375px.

### Label (rendered by `RecreationFrame`, non-dismissible)

> **Sanitized recreation.** Built from scratch for this site to illustrate flow
> and interaction logic. Not a production screenshot; contains no proprietary
> assets, designs, or data.

A short prose "what this is / what this isn't" line also sits above the frame, so
the claim is made in text as well as chrome.

---

## 8. Unification artifacts (the "after")

Built as real deliverables, shown in §03 of the Paylinq study as before/after.
Useful to Prith at Paylinq independent of BDGE.

1. **Design token set** — one palette / spacing / radius / type scale reconciling
   the three systems, with the reasoning for each call. Presented as before/after
   swatches.
2. **Shared `AppShell` contract** — a single sidebar + top bar + page-header
   component spec with props and slots defined, that all three surfaces adopt.
   Directly demonstrates "reusable design patterns and components."
3. ~~Redesigned referral metrics~~ — **already shipped by Prith** on 2026-08-17.
   No longer an artifact to build; it is now a real before/after with screenshots
   of both states. See §6, "The metrics-surface revision."

These render as diagrams/components on the case study page, `kind: "diagram"` or
a live component — never as claimed production screenshots.

---

## 9. Screenshots — pipeline and rules

Prith retakes clean. Required conditions:

- Extension-free browser profile or incognito (removes the palm-tree overlay and
  the "N" badge)
- Demo persona — not his name, not `prith98@gmail.com`
- Fake referral code and link (not `PAYS7JJ7` / `pylnk.cy/r/PAYS7JJ7`)
- No `localhost:3001` in frame
- No text-selection highlight
- Card digits changed
- Seeded, non-zero data on member surfaces

### Shot list

**Desktop:** member Overview, Recover, Transactions; creator Dashboard,
Referrals, Earnings & Payouts, Payout History; account Personal Info, Payment
Methods.

**Mobile @390px:** member Overview (what the pinned purchasing-power module and
4-up stat row collapse to), creator Dashboard, Transactions, and **whatever the
sidebar becomes** — drawer, bottom bar, or hamburger. That last one is a real
design decision and earns its own paragraph. BDGE explicitly calls out mobile;
almost no portfolio shows it.

Files land in `public/work/<slug>/`. Every screenshot renders with
`kind: "screenshot"` and a caption naming the surface. Screenshots are
`next/image` with explicit dimensions.

---

## 10. Homepage and content changes

| File | Change |
|---|---|
| `sections/SelectedWork.tsx` | **New.** Two cards: eyebrow, serif title, summary, headline metric, "Read case study →" |
| `sections/Projects.tsx` | Rename to **Side Projects**; add a featured treatment for the first entry (live-demo button, "Live" badge) |
| `SectionHeading` | Renumber `01–07` across all sections |
| `Nav.tsx` | Add **Work** first; make links route-aware |
| `Hero.tsx` | CTA "View projects" → "View work" |
| `sitemap.ts` | Add `/work` + both case study URLs |
| `content.ts` | See below |

### `content.ts` edits

- `role`: `"Software Engineer"` → `"Full Stack Software Engineer"`
- `hero.sub`: rewrite from the current infra/LLM pitch to lead with product,
  frontend, and end-to-end ownership
- `about.paragraphs`: rewrite to match; add one concrete AI-tooling paragraph
  (BDGE explicitly wants heavy Claude/Cursor users) — specific about how it
  changes build scope, not a buzzword list
- `skills`: reorder to lead with **Frontend & Design**
- `experience`: **add Paylinq** (currently absent entirely); correct Mint Mobile
  end date to June 2026
- `education`: `"B.S., Econometrics"` → `"B.S., Economics — Quantitative
  Analysis"` (matches resume)

### Side Projects order and copy

**Rift Analyst moves to first position and gets featured treatment** (live-demo
button, "Live" badge). It is the most BDGE-relevant artifact on the site:

| BDGE preferred qualification | Rift Analyst |
|---|---|
| "sports, gaming, media, analytics, or data-heavy products" | League analytics — gaming and data-heavy |
| "interactive data visualizations… rankings, filtering systems" | SVG radar charts, head-to-head comparison, tier lists |
| "modern AI development tools as a core part of your workflow" | Vercel AI SDK, Claude tool loop, MCP |
| "care substantially more about what you can build" | **A live demo a hiring manager can open in a tab** |

Its current description opens with *"Built on the Vercel AI SDK with Claude
Haiku 4.5 running a tool loop over two data sources"* — an infrastructure pitch
for a role hiring on interface. **Rewrite to lead with the interface and the data
visualization; AI plumbing becomes the second sentence.**

It stays a side project, not a third case study — Selected Work must remain
professional work owned in production, or the claim weakens.

BetSwipe stays where it is — considered and declined.

---

## 11. Open items — required before shipping

⛔ **Blocking:**

1. ~~Expedia live status.~~ **Resolved** — the Recover screenshot is dropped
   (see §6, "Scope decision"). No screenshot now contradicts a resume claim.
2. **Clean screenshot set** per §9, including mobile. Creator surfaces were
   retaken 2026-08-17 with seeded data and the metrics revision, but still carry:
   browser-extension overlay (all 6), `localhost:3001` in frame on Settings,
   `prith98@gmail.com` in sidebar and payout email, real name in header, live
   referral code `PAYS7JJ7` / `pylnk.cm/r/PAYS7JJ7`.
3. **Seed the member dashboard** the way the creator dashboard was seeded.
   Currently every member surface is $0.00 and empty. Show *one* empty state
   deliberately — §03 block (d) argues they are a strength — but not eight.
4. **Paylinq outcome** — real numbers or an honest ceiling.

### Product bugs found while reviewing screenshots (for Prith, not the site)

- **Payout History sort order is wrong**: rows render 8/8, 7/26, 8/3 — not
  chronological in either direction.
- `Qualified Referrals` (tile) and `Qualified Transactions` (At a Glance) show
  the same value under different labels on one screen. Either distinct concepts
  needing clearer labels, or residual duplication.

◻ **Non-blocking, improves quality:**

4. Exact ownership boundaries across the three surfaces and the two integrations
   — where "I built this" ends and "I integrated with someone else's" begins.
5. The hard problem in his own words (current draft infers it from the UI).
6. Integration mechanics — attribution, webhook reconciliation, payout failures;
   and what he owned on the backend (schema, endpoints, jobs).
7. Whether the unification is actually in flight at Paylinq or is a proposal.
   Changes the tense of §03's closing, nothing else.

---

## 12. Out of scope

- Figma files (cannot be produced in this environment)
- Generated imagery — everything visual is CSS, SVG, or type
- CMS or MDX; typed TS content files are sufficient at this size
- Any new runtime dependency. Current build has zero beyond React/Next, and that
  holds.
- Rewriting the site's visual language. Extend the warm editorial monograph;
  do not introduce a second aesthetic.

---

## 13. Honesty rules (non-negotiable)

1. No recreation is ever presented as a production screenshot.
2. `RecreationFrame` is the single source of the disclosure. No recreation
   renders outside it.
3. No proprietary assets: no company logos, brand colors, wordmarks, or copied
   production design.
4. No invented metrics, outcomes, or design rationale. Every claim in §03 traces
   to something Prith said. Unknowns are omitted, not filled.
5. No real customer data. Demo personas only.
6. Where scope is shared, say so — "worked with" lines are a credibility gain,
   not a loss.
