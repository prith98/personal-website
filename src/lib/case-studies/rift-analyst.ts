import type { CaseStudy } from "./types.ts";

/**
 * Personal project. The audit numbers below were verified against the public
 * repo at github.com/prith98/league-chatbot — 73 font-size uses across 8
 * values, `--color-parch-dim: #5b5a56` on `--color-void: #010a13`, the 24s
 * rotation, and Cinzel as the display face are all present in that source.
 *
 * The redesign was produced with heavy AI assistance and is framed that way.
 * Do not restate it as unaided work.
 */
export const riftAnalyst: CaseStudy = {
  slug: "rift-analyst",
  title: "Every stat, read against its role",
  company: "Personal project",
  role: "Design & front-end",
  period: "2026",
  summary:
    "Rift Analyst had the right data behind the wrong interface — a fan-art skin of the game client wrapped around numbers nobody could act on. I rebuilt the front end around one rule: no figure appears without its baseline. Then I measured whether it actually got better.",
  headline: { value: "0 of 39", label: "text elements below WCAG AA (was 6 of 25)" },

  cover: {
    src: "/work/rift-analyst/figure-2.jpg",
    alt: "Rift Analyst after the rebuild: one creep-score figure measured against two role baselines, above four analysis entry points.",
    caption: "After the rebuild — the same figure, read against the role that produced it.",
    kind: "screenshot",
    width: 1000,
    height: 625,
    device: "desktop",
  },

  problem: [
    "Rift Analyst is an agent that scouts League of Legends players. The data layer was sound — typed Riot API clients, per-role baselines, a tool loop that grounds meta answers in the live patch. The interface was a League-client pastiche: hextech gold hairlines, a Roman display serif, a spinning emblem watermark, glows on everything.",
    "It had a point of view. It also had a set of problems that no amount of atmosphere fixes, and most of them were invisible until measured.",
    "The worst was not decorative. The comparison card painted the higher raw number green — so it told supports they were losing on creep score to ADCs. A category error rendered as a verdict, in the product's most prominent view.",
  ],

  owned: [
    "The interface, the design system, and how the data is presented",
    "The accessibility audit, and the measurement harness that produced it",
    "The decision to rebuild, and the trade-off attached to each call",
  ],
  collaborated: [
    "The agent, the Riot API client, and the role baselines predate this work and were left alone",
    "The redesign was built with heavy AI assistance; the calls and their costs are mine",
  ],

  reasoning: [
    {
      heading: "One figure, two verdicts",
      body: [
        "Every stat in this product is role-dependent. 1.3 creep score a minute is an ordinary game for a support and a catastrophe for a mid-laner. The old interface printed the bare number and left the reader to supply the context — which is the exact context they opened the app to get.",
        "So the redesign starts from a rule: no figure appears without its baseline. The tick is the role average, the track runs from half it to double it, and direction carries the sign so the reading survives greyscale. Colour only repeats what the geometry already says.",
        "That component became the product's signature. It appears in every report in three sizes, and it is also the page divider — a hairline with a tick at its centre. The structure of the document says the same thing the data does.",
      ],
    },
    {
      heading: "Hue is a data channel, so the interface doesn't get any",
      body: [
        "The old build spent gold and teal on chrome: buttons, borders, headings, dividers. That left the data competing with its own container for attention, and it meant a green number and a green button looked equally important.",
        "The new system is achromatic above the data layer. Surfaces, borders, text, buttons, focus rings — all neutral. A selected filter inverts to paper-on-ink rather than turning a colour. Every saturated pixel on screen belongs to a reading.",
        "A second rule makes that enforceable: data colours all sit inside a narrow lightness band, chrome never does. A data colour and an affordance can never be confused because they never occupy the same value.",
      ],
    },
    {
      heading: "The palette decided how many players fit in one chart",
      body: [
        "The teammate view overlaid up to five filled polygons on one radar. Rather than eyeballing the series colours I ran them through a colour-vision validator, and the answer was blunt: with five hues in play, violet and azure sit at ΔE 2.9 for a deuteranope. Indistinguishable. Only the first three slots clear the all-pairs floor.",
        "So the chart changed to fit the constraint instead of the constraint being waved through. Two or three players overlay; four or five become small multiples — one plot each, compared by silhouette across a shared grid. It reads better on a phone as a side effect.",
      ],
    },
    {
      heading: "Nobody wins the comparison",
      body: [
        "Head-to-head used to crown the larger number. Now each player is measured against their own role average, so both bars grow from one shared centre and a support's 1.1 CS/min sits where it belongs rather than losing to an ADC's 8.4. Where the two players play different roles, the card says so and tells you to read the bars, not the figures.",
        "The win-rate row keeps a piece of statistics the old card already had and buried: if the gap between two players falls inside one standard error for the smaller sample, it prints \"read it as a tie\" instead of a winner.",
      ],
    },
    {
      heading: "One row where colour and direction disagree",
      body: [
        "Deaths are the only metric where lower is better, so the raw change and the verdict point opposite ways. A green \"▲ +33%\" under a label reading Deaths is nonsense.",
        "The row now reads ▼ 21% in green — the arrow follows the raw figure, the colour and the bar follow whether it is good. Three signals, no contradiction. It is the one special case in an otherwise uniform component, and it earns its keep, because this is the row people misread.",
      ],
    },
    {
      heading: "Passing the robot is not the same as being readable",
      body: [
        "An automated audit of the old landing page reported zero violations. That result was wrong. The patterned background defeated the contrast checker, which marked 23 elements \"undecidable\" and moved on.",
        "The real failures came from a probe that walks every text node, composites its computed colour over its actual background, and checks the ratio directly. Six of twenty-five text elements on the landing page failed WCAG AA; the worst measured 2.26:1 against a 4.5:1 requirement.",
        "This is the finding I would defend hardest, because it generalises past this project: a clean report from a tool you did not interrogate is not evidence.",
      ],
    },
  ],

  implementation: [
    {
      heading: "Type",
      body: [
        "Three faces, one job each. Bricolage Grotesque carries the voice and is used sparingly. Instrument Sans is everything a person reads as language. IBM Plex Mono is everything a person reads as a measurement — and that split does the most work. Numbers are monospaced with tabular figures everywhere, so a value is recognisable as measured before it is read, and columns line up without any layout code.",
        "Seven named steps replaced seventy-three ad-hoc sizes. The floor is 11px, and only the mono uppercase labels live there.",
      ],
    },
    {
      heading: "Separate what the agent did from what it found",
      body: [
        "The agent runs up to twelve tool calls per answer, and each one used to render as a full, equal-weight card — so a single question produced a wall of panels with the actual report buried inside it.",
        "Lookups now collapse into a quiet run log, one line each, expandable. Only the four analyses render as reports. Process stays visible, because an agent that shows its work is more trustworthy than one that doesn't; it just stops competing with the answer.",
      ],
    },
    {
      heading: "Let the platform own the modal",
      body: [
        "Three hand-rolled overlays became one component built on the native dialog element. showModal() supplies the focus trap, Escape to dismiss, an inert background, and focus returned to the trigger — none of which the old overlays had, and all of which are easy to get subtly wrong by hand.",
        "Responsive by form rather than by scale: a centred dialog from 640px up, a bottom sheet below it, because a vertically-centred form fights the on-screen keyboard. Verified under automation — focus starts inside the dialog, stays inside after fourteen Tab presses, and Escape closes it.",
      ],
    },
    {
      heading: "Scroll that follows you instead of dragging you",
      body: [
        "The old build called scrollIntoView on every render, so reading an earlier report while the next one streamed in yanked you back down. Auto-scroll now engages only when you are already within 140px of the bottom, and a \"Jump to latest\" pill appears only while it would actually do something.",
      ],
    },
    {
      heading: "Layout",
      body: [
        "The old build was one 768px column at every breakpoint — on a 1440px screen, two thirds of the display held a rotating watermark while a seven-metric table was squeezed into three columns beside it.",
        "The four analyses became a permanent left rail on desktop with names and descriptions, and on mobile they move behind a sheet reachable from a button beside the composer, where the thumb already is. The conversation column holds two measures at once: reports get the full 800px, prose is held to about 66 characters. A table of eight metrics wants width; a paragraph does not.",
      ],
    },
  ],

  costs: [
    {
      heading: "What the monochrome shell cost",
      body: [
        "It is austere, and it gives up the instant brand recognition a signature colour buys. The identity has to come from type and structure instead, which is more work and less forgiving.",
      ],
    },
    {
      heading: "What small multiples cost",
      body: [
        "It is harder to see two specific players cross on one axis. The table view — every chart has one — covers that case exactly.",
      ],
    },
    {
      heading: "What refusing to crown a winner cost",
      body: [
        "People want a verdict, and this refuses to give a false one. The honest answer is less satisfying than the wrong one.",
      ],
    },
    {
      heading: "What dropping chat bubbles cost",
      body: [
        "A little familiarity. A question now renders as a heading with an eyebrow and the answer flows beneath it, so a long session reads as a stack of reports and scans by question. Scanning a twelve-turn scouting session is worth more than looking like a messenger.",
      ],
    },
  ],

  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind v4",
    "SVG data viz",
    "Vercel AI SDK",
    "Claude",
    "MCP",
    "Riot API",
  ],

  // /work/rift-analyst is the full visual document in public/, not the shared
  // template. The GitHub repo is deliberately not linked until main carries the
  // redesign — source that contradicts the live product is worse than no link.
  selfHosted: true,

  // Surfaced as a secondary button on the listing cards. Verified reachable and
  // serving the redesigned build.
  links: [
    { label: "Open the live product", href: "https://league-chatbot.vercel.app" },
  ],

  outcome: {
    metrics: [
      { value: "0 of 39", label: "text elements below AA" },
      { value: "2.26 → 5.32", label: "worst contrast ratio" },
      { value: "73 → 7", label: "ad-hoc sizes to named steps" },
    ],
    body: [
      "Both builds were run headless and audited the same way: axe-core against WCAG 2.1 AA, plus the compositing probe described above. Every figure below is measured, not estimated.",
      "Reports are exercised through a development-only fixture route that renders every card — loading, error, empty window, five-way overlay, a deliberately over-long summoner name — so layout can be checked at every breakpoint without spending Riot API rate limit on each pass. No figure on that route comes from a real account.",
    ],
  },

  evidence: [
    {
      caption: "Landing page, 1440 × 900, dark",
      columns: ["Measure", "Before", "After"],
      rows: [
        ["Text elements below WCAG AA", "6 of 25 · 24%", "0 of 39"],
        ["Worst text contrast", "2.26:1", "5.32:1"],
        ["Smallest rendered text", "9.6px", "11px"],
        ["Ad-hoc font sizes in source", "73 uses · 8 values", "0"],
        ["Named type-scale steps", "—", "7"],
        ["Contrast checks the tool couldn't decide", "23", "0"],
      ],
      method:
        "axe-core against WCAG 2.1 AA, plus a probe walking every text node and compositing its computed colour over its actual background.",
    },
    {
      caption: "Redesigned build, all states",
      columns: ["Surface", "Text elements", "Below AA", "axe AA violations"],
      rows: [
        ["Landing · desktop", "39", "0", "0"],
        ["Landing · mobile", "—", "0", "0"],
        ["All four reports + states", "428", "0", "0"],
        ["Draft-planner dialog", "—", "0", "0"],
        ["Analysis picker · mobile", "—", "0", "0"],
      ],
      method:
        "Same harness, run headless across every report state via the fixture route.",
    },
  ],

  limits: [
    "The role baselines are hand-tuned constants pooled across every rank — no public endpoint exposes them. They are the load-bearing assumption under every meter on screen, and a Diamond player measured against an all-ranks average is being flattered. Deriving them per-tier from sampled match data is the single highest-value change left.",
    "The product is dark-only. That is a deliberate fit to when and where it gets used, and the system is token-driven, so a light theme is a palette exercise rather than a rewrite — but it would need its own validated series steps, not an inversion of these.",
    "Conversations don't survive a refresh, and reports can't be shared or exported. For a tool whose output is a scouting document, a permalink is the obvious missing verb.",
  ],

  demo: {
    component: "rift-baseline-meter",
    variant: "rebuild",
    caption:
      "The rule the redesign is built on, rebuilt here in this site's design system. Drag the value and watch one number resolve into two opposite readings. The baselines are the real constants from the project.",
  },
};
