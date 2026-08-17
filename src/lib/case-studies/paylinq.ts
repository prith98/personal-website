import type { CaseStudy } from "./types.ts";

/**
 * Current employer. Everything here is drawn from surfaces Prith built and
 * from screenshots of his own account.
 *
 * Two constraints, both deliberate:
 *  - No company financials. What shipped, not what the company earns.
 *  - Seeded demo data is labelled as such in every caption. The account is
 *    real and his; the transactions in it are not.
 */

const SHOT = (
  name: string,
  alt: string,
  caption: string,
): { src: string; alt: string; caption: string; kind: "screenshot"; width: number; height: number } => ({
  src: `/work/paylinq/${name}.jpg`,
  alt,
  caption,
  kind: "screenshot",
  width: 1600,
  height: 795,
});

export const paylinq: CaseStudy = {
  slug: "paylinq-surfaces",
  title: "Three surfaces, one product",
  company: "Paylinq",
  role: "AI Software Engineer",
  period: "June 2026 — Present",
  summary:
    "I built the Creator Program from zero and the member dashboard it pays out through. Then I audited my own work across all three surfaces, found they had drifted apart, and started pulling them back onto one system.",
  headline: { value: "0→1", label: "creator referral platform, in production" },

  problem: [
    "Paylinq is a spend-back travel product. Book through a partner, and a share of qualifying spend — 1% at the entry tier — accrues as purchasing power you can deploy as a gift card. It is a simple promise with a hard interface problem behind it: the value is small per transaction, delayed, and invisible until it isn't.",
    "The Creator Program extends that outward. Creators share a permanent referral link, and when someone they referred becomes a paying member, the creator earns a bonus. That means a second product, for a second kind of user, with different questions: where did my referrals go, when do I get paid, and can I trust the number.",
    "I built both. Which is also how all three surfaces ended up on different design systems — nobody handed off anything, so nothing forced them to agree.",
  ],

  owned: [
    "The Creator Program end to end, 0→1 — product design, database architecture, backend APIs, and the React frontend",
    "The member dashboard and account surfaces",
    "The referral attribution model, and the decision to render it as the interface rather than hide it",
    "Integrations with the Expedia and Tremendous APIs behind the booking and rewards experiences",
    "The design audit across all three surfaces, and the consolidation that followed",
  ],
  collaborated: [
    "Paylinq's brand and product direction are not mine",
    "The tier and pricing model was set by the business",
  ],

  reasoning: [
    {
      heading: "Creators see everything except who",
      body: [
        "A creator needs to know their referrals are being tracked. They do not need to know who those people are, and a referred member never agreed to be visible to whoever posted the link they clicked.",
        "So the activity table shows opaque IDs — #PQL-TKAWU — and nothing else. No names, no emails, no partial identifiers that could be recombined. The policy is stated in the UI at the point a creator would think to ask: \"Referred members are never identified to partners.\"",
        "The alternative was showing initials or a masked email so creators could sanity-check their own audience. It would have been friendlier and I think it would have been wrong: a masked identifier is still an identifier, and the person it belongs to is not the person being served by showing it.",
      ],
    },
    {
      heading: "The attribution model is the interface",
      body: [
        "A referral is not binary. It moves: clicked, signed up, booking started, qualified. Most referral dashboards collapse that into a signup count and a balance, which is exactly the information a creator cannot act on — it tells them the outcome without telling them where things stall.",
        "Every referral shows its current state, and the bonus column stays empty until the state reaches qualified. A creator can see that fourteen people clicked, eight signed up, and four started a booking, and understand precisely where the funnel leaks.",
      ],
    },
    {
      heading: "Answer the anxious question where it's asked",
      body: [
        "Money that is owed but not yet paid generates support tickets. So the bonus lifecycle is spelled out on the surface that shows it: \"Bonuses stay pending until the referred member's first qualifying transaction completes. Approved balances are paid out by the Paylinq team.\"",
        "Same instinct in the settings screen — \"Your referral code is permanent, links you have already shared keep working forever\" — and on the booking surface, where the tracking requirement is stated before it can be violated rather than after.",
        "This is the pattern I keep returning to across both companies: find the moment where a user would hesitate, and answer it there rather than in a help centre.",
      ],
    },
    {
      heading: "Then I audited my own work, and it had drifted",
      body: [
        "Three surfaces, built in sequence under delivery pressure, with nobody to disagree with me. The member dashboard was near-black with green and amber. The account area had become navy-blue with an orange accent that appeared nowhere else. The creator portal was light with a steel-blue accent that also appeared nowhere else.",
        "A member who becomes a creator crossed from one product into what looked like another, through a link in their own sidebar.",
      ],
    },
    {
      heading: "What I unified, and what I deliberately did not",
      body: [
        "The account area was the clear error. It serves the same person, in the same session, doing adjacent things — so it now shares the member shell entirely: same canvas, same sidebar with purchasing power pinned, same top bar, same headline pattern. Six settings sub-tabs collapsed into the two actions people actually came for.",
        "The creator portal I left light on purpose. A creator checking payouts is doing business — reading tables, tracking income that matters at tax time. A member booking travel is doing something else. Light surfaces read better for sustained table work, and the shift in posture is worth signalling.",
        "But the split has to be a decision rather than a residue, and right now it is still partly residue. The remaining work is to make the two themes share one system underneath: one brand accent instead of an unexplained steel blue, one type scale, one spacing rhythm, one set of component shapes, and the same status semantics so that pending, approved, and paid mean the same thing on every surface. Consistency within a mode, and a stated boundary between modes — not uniformity for its own sake.",
      ],
    },
    {
      heading: "The review flagged four things. I changed three.",
      body: [
        "I ran an AI-assisted design review over the creator dashboard rather than trusting my own eye on work I had been staring at for weeks. It surfaced four problems.",
        "Three were right, and I fixed them. The earnings chart was a filled area chart plotted over a handful of discrete bonus events, which implied continuous volume that did not exist — it became a bar chart. Six stat tiles carried equal weight with no hierarchy, and two of them showed an identical value; that became five tiles with a single tinted primary. An \"At a glance\" list restated numbers already shown in the tiles above it, and now carries complementary ones instead.",
        "The fourth I rejected. The review flagged Qualified Referrals and Qualified Transactions as redundant because both read 18. They are different measures that happen to coincide at this volume: a referral qualifies on its first qualifying transaction, so today they move together, but they separate the moment one referred member transacts twice. Collapsing them would have been correct for the current data and wrong for next quarter's.",
        "Knowing which of the four to refuse is the part of that exchange that mattered.",
      ],
    },
  ],

  comparisons: [
    {
      heading: "The account area, before and after",
      note: "Same person, same session, adjacent tasks — but a navy-blue canvas, no sidebar, a right-aligned title, and an orange accent used nowhere else in the product. It now shares the member shell outright.",
      before: SHOT(
        "account-before",
        "Paylinq account page on a navy-blue gradient with a left sub-navigation and a right-aligned heading",
        "Before — its own canvas, its own accent, no sidebar, and a Save button that stayed disabled.",
      ),
      after: SHOT(
        "account-after",
        "Paylinq account page on the member dashboard's near-black canvas with the shared sidebar and top bar",
        "After — member shell, pinned purchasing power, shared headline pattern. Demo data is seeded.",
      ),
    },
    {
      heading: "The creator metrics surface, before and after",
      note: "Three of the four findings from the design review, applied. The chart form now matches the data it plots, and one tile carries the emphasis instead of six competing for it.",
      before: SHOT(
        "metrics-before",
        "Creator dashboard with a filled area chart and six equal-weight statistic tiles",
        "Before — an area chart over discrete events, and six tiles of equal weight, two showing the same value.",
      ),
      after: SHOT(
        "metrics-after",
        "Creator dashboard with a bar chart and five statistic tiles, one visually emphasised",
        "After — bars for discrete events, five tiles with a single tinted primary. Demo data is seeded.",
      ),
    },
  ],

  implementation: [
    {
      heading: "The funnel is a state machine, not a flag",
      body: [
        "Referrals advance through clicked, signed up, booking started, and qualified, and bonuses through pending, approved, and paid. Both are modelled as explicit states with recorded transition timestamps rather than booleans, which is what lets the interface show a creator where a referral currently sits and when it got there.",
        "Bonus approval is deliberately not automatic on qualification. A qualifying transaction can be refunded, so the approval step exists to give that window somewhere to live — and the UI says so plainly instead of leaving a creator to wonder why a bonus has not moved.",
      ],
    },
    {
      heading: "Anonymity by construction",
      body: [
        "Creator-facing endpoints never return member identifiers. The opaque referral ID is generated at attribution time and is the only handle that crosses the boundary, so a creator surface cannot leak a member identity even by accident — there is nothing in the payload to leak.",
      ],
    },
    {
      heading: "Payouts",
      body: [
        "Approved balances are delivered as gift cards through Tremendous, and the delivery link is surfaced in payout history so a creator can retrieve a card they have misplaced without contacting support.",
      ],
    },
  ],

  figures: [
    SHOT(
      "referral-activity",
      "Creator referral activity table showing opaque IDs and funnel states",
      "Referral activity. Opaque IDs only, with the privacy policy stated inline where a creator would think to ask. Demo data is seeded.",
    ),
    SHOT(
      "earnings-states",
      "Creator earnings page showing pending, approved and paid bonus states",
      "The bonus lifecycle, with the rule that governs it written above the table rather than in a help centre. Demo data is seeded.",
    ),
    SHOT(
      "member-transactions",
      "Paylinq member transaction history with recovery amounts per transaction",
      "The member surface the creator programme pays out through — every transaction shows what it recovered. Demo data is seeded.",
    ),
  ],

  costs: [
    {
      heading: "Anonymity costs creators reassurance",
      body: [
        "A creator cannot verify that a referral was really their audience, and cannot follow up. That is a genuine loss for them, and I still think it is the right trade — the person whose identity would be exposed is not the person asking for it.",
      ],
    },
    {
      heading: "A visible funnel invites scrutiny",
      body: [
        "Showing that fourteen clicks produced four qualified referrals makes a bad month legible. A single balance would have been kinder and less useful.",
      ],
    },
    {
      heading: "Two themes cost more than one",
      body: [
        "Keeping the creator portal light means every shared component needs to work on two surfaces, which is more work than picking one. It only pays off if the shared layer underneath is real — and finishing that is the open item, not a finished claim.",
      ],
    },
  ],

  stack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Stripe",
    "Tremendous API",
    "Expedia",
    "Optimizely",
  ],

  outcome: {
    metrics: [
      { value: "0→1", label: "creator platform shipped" },
      { value: "3", label: "surfaces owned" },
      { value: "2 of 3", label: "unified so far" },
    ],
    body: [
      "The Creator Program is live in production with founding creator partners, covering the full path from referral link to attributed signup to gift-card payout. It launched recently enough that I do not yet have attributable performance numbers, and I would rather say that than reach for one.",
      "The account area now shares the member design system. The creator portal remains deliberately distinct, and the shared foundation underneath it is in progress rather than done.",
    ],
  },

  limits: [
    "The creator portal and the member surfaces still do not share a token layer. Until they do, the theme split is a defensible intention rather than an enforced system, and the honest description is two of three surfaces unified.",
    "Payout history sorts inconsistently — a real bug I found while reviewing these screenshots, and a good argument for looking at your own product with fresh eyes more often than you feel like doing.",
    "Bonus approval is manual. That is appropriate at founding-partner volume and will not survive scale; the refund window it protects should eventually enforce itself.",
  ],
};
