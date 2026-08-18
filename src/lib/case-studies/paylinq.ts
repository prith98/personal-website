import type { CaseStudy } from "./types.ts";

/**
 * Current employer. Everything here is drawn from surfaces Prith built or
 * rebuilt, and from screenshots of his own account.
 *
 * Two constraints, both deliberate:
 *  - No company financials. What shipped, not what the company earns.
 *  - Seeded demo data is labelled as such in every caption. The account is
 *    real and his; the transactions in it are not.
 */


export const paylinq: CaseStudy = {
  slug: "paylinq-surfaces",
  title: "Three surfaces, one product",
  company: "Paylinq",
  role: "AI Software Engineer",
  period: "June 2026 — Present",
  summary:
    "I built the Creator Program's attribution model, data layer and APIs, and the member dashboard it pays out through. The creator console on top of them was handed to me already built and on its own design system. This is the audit that measured the gap and the redesign that closed it.",
  // /work/paylinq-surfaces is the full visual document in public/, not the
  // shared template. Fields below still feed the Selected Work card.
  selfHosted: true,
  headline: { value: "31% → 21%", label: "text failing WCAG AA, across 972 nodes" },

  cover: {
    src: "/work/paylinq/figure-3.png",
    alt: "Paylinq member dashboard: purchasing power, recovery rate, quick actions and a recent transactions table on a dark canvas.",
    caption: "Member dashboard — purchasing power pinned, recovery rendered per transaction.",
    kind: "screenshot",
    width: 1440,
    height: 900,
    device: "desktop",
  },

  problem: [
    "Paylinq is a spend-back travel product. Book through a partner, and a share of qualifying spend — 1% at the entry tier — accrues as purchasing power you can deploy as a gift card. It is a simple promise with a hard interface problem behind it: the value is small per transaction, delayed, and invisible until it isn't.",
    "The Creator Program extends that outward. Creators share a permanent referral link, and when someone they referred becomes a paying member, the creator earns a bonus. That means a second product, for a second kind of user, with different questions: where did my referrals go, when do I get paid, and can I trust the number.",
    "I built the model underneath both, and the member surfaces on top of it. The creator console came to me already working and already drifted — steel-blue accents used nowhere else in Paylinq, a navy rail, four separate status→colour maps. Three surfaces, three design systems, and nothing forcing them to agree.",
  ],

  owned: [
    "The Creator Program's product design, database architecture and backend APIs, 0→1",
    "The member dashboard and account surfaces",
    "The referral attribution model, and the decision to render it as the interface rather than hide it",
    "Integrations with the Expedia and Tremendous APIs behind the booking and rewards experiences",
    "The redesign of the inherited creator console, and the shared system all three surfaces now pull from",
  ],
  collaborated: [
    "Paylinq's brand and product direction are not mine",
    "The tier and pricing model was set by the business",
    "The creator console was already built when it was handed to me — five working pages, someone else's frontend. What I changed is the system they run on",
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
      heading: "The console I was handed had drifted — and so had one of mine",
      body: [
        "Three surfaces, built in sequence under delivery pressure, and no one forcing them to agree. The member dashboard was near-black with green and amber. The account area had become navy-blue with an orange accent that appeared nowhere else — that one was my own drift, and the clearest error of the three. The creator console arrived light with a steel-blue accent that appeared nowhere else either, a navy rail, semibold headings, and four status→colour maps declared independently.",
        "A member who becomes a creator crossed from one product into what looked like another, through a link in their own sidebar. Underneath the mismatch were problems that only show up once you measure: 147 of 467 text nodes failing WCAG AA, a focus ring at 1.19:1, and zero reachable navigation destinations below 768px.",
      ],
    },
    {
      heading: "What I unified, and what I deliberately did not",
      body: [
        "The account area was the clear error. It serves the same person, in the same session, doing adjacent things — so it now shares the member shell entirely: same canvas, same sidebar with purchasing power pinned, same top bar, same headline pattern. Six settings sub-tabs collapsed into the two actions people actually came for.",
        "The console I kept light on purpose, and that is the load-bearing decision. The obvious way to stop the drift was to make it dark like the member dashboard. Sustained reading of dense tabular text is better served by dark text on a light ground, so the console stayed light — and got lighter, shedding the navy-and-steel-blue chrome that was competing with the data for attention. A creator reading payout tables is doing business; a member booking travel is doing something else, and the shift in posture is worth signalling.",
        "But the split had to become a decision rather than a residue. It now is. One file declares the accents and nothing else may declare a brand hex; ten statuses collapsed into one record of four tones that describe what a state is rather than what colour it happens to be; the console runs the member shell, type scale and headline voice. The rule is not that the two surfaces look the same — it is that a status means the same thing on both, so it wears the same hue on both. Pending is gold in a member's redemption list and gold in a creator's earnings table.",
        "The catch is that the brand hues do not survive a white background: the green measures 4.01:1 on white, the gold 2.87:1. So the same file exports a deepened INK ramp for light surfaces, all of it clearing 5.4:1. The hue that identifies a state stays constant; the value adapts to the ground it is printed on. Two values per accent instead of one is the price, and a rule someone has to know six months from now.",
      ],
    },
    {
      heading: "The review flagged four things. I changed three.",
      body: [
        "I ran an AI-assisted design review over the creator dashboard rather than trusting my own eye on a surface I had been rebuilding for weeks. It surfaced four problems.",
        "Three were right, and I fixed them. The earnings chart was a filled area chart plotted over a handful of discrete bonus events, which implied continuous volume that did not exist — it became a bar chart. Six stat tiles carried equal weight with no hierarchy, and two of them showed an identical value; that became five tiles with a single tinted primary. An \"At a glance\" list restated numbers already shown in the tiles above it, and now carries complementary ones instead.",
        "The fourth I rejected. The review flagged Qualified Referrals and Qualified Transactions as redundant because both read 18. They are different measures that happen to coincide at this volume: a referral qualifies on its first qualifying transaction, so today they move together, but they separate the moment one referred member transacts twice. Collapsing them would have been correct for the current data and wrong for next quarter's.",
        "Knowing which of the four to refuse is the part of that exchange that mattered.",
      ],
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
    {
      heading: "Most of the console's drift was duplication",
      body: [
        "Four status→colour maps, one per page, became a single record. Seventeen hand-written <th> tags across eight distinct <td> class strings became two exported cell components; fourteen hand-rolled metric tiles became one MetricCard; two local money() helpers became one. 117 inline slate/blue palette classes went to zero, eleven uses of font-semibold went to zero, and five bare <h1> labels became one PanelHeader carrying the member product's eyebrow-over-headline voice.",
        "The rail changed from hidden below 768px to a sticky sidebar at large widths that collapses into a scrollable header strip below it, which is what took phone navigation from zero reachable destinations to six. Content is capped at 1152px on desktop: a four-column payout table does not get better by being 2400px wide, it gets harder to track a row across.",
      ],
    },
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
        "Keeping the console light means every shared component has to work on two grounds, and every accent carries two values — the raw hue on dark, the deepened ink on light. It only pays off if the shared layer underneath is real. It now is, but which value to use is enforced by documentation rather than by a type error, and that is the kind of rule that gets quietly violated later.",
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
      { value: "4 → 1", label: "status→colour maps in the console" },
      { value: "0 → 6", label: "nav destinations at 390px" },
      { value: "117 → 0", label: "inline palette classes" },
    ],
    body: [
      "The Creator Program is live in production with founding creator partners, covering the full path from referral link to attributed signup to gift-card payout. It launched recently enough that I do not yet have attributable performance numbers, and I would rather say that than reach for one.",
      "The console I inherited now runs the member product's accents, status semantics, type scale and shell, on a light ground it keeps on purpose. Both builds were driven at 1440×900 against the same account and the same data — the current branch on one port, the pre-redesign commit on another — and a probe walked every text node in each: 31% of text failed WCAG AA before, 21% after.",
    ],
  },

  limits: [
    "The secondary-label ramp still fails, and now it fails in more places. Neutral-400 at 12px measures 2.54:1 and the rail's 10px section labels 2.52:1 — every table column header, every card sub-label, every rail label. It accounts for most of the 108 remaining failures, it came from the member surface rather than from this work, and fixing it is a change to two tokens.",
    "The primary button sits at 4.01:1, under the 4.5:1 floor for 14px text — which covers the copy-link button and the solid Paid pill, the two most important controls on the surface. Inherited from the member product, so the honest fix is darkening the green on both surfaces rather than patching one.",
    "Every number here came from a probe run by hand against two servers. Nothing in CI stops the next contributor from reintroducing a fifth status map; the probe belongs in the repo as a test.",
    "Payout history sorts inconsistently — a real bug I found while reviewing these screenshots, and a good argument for looking at your own product with fresh eyes more often than you feel like doing.",
    "Bonus approval is manual. That is appropriate at founding-partner volume and will not survive scale; the refund window it protects should eventually enforce itself.",
  ],
};
