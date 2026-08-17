import type { CaseStudy } from "./types.ts";

/**
 * Every claim in this file came from Prith directly. Nothing is inferred.
 *
 * Note in particular that the hover decision is written as a desktop call and
 * makes no claim about touch behaviour — that was explicit.
 */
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
    "It produced exactly the problems you would expect. Complaints accumulated, and CARE tickets piled up from customers who could not tell whether a purchase had gone through. Product asked for a web flow built on the newest APIs, with reducing ticket volume as the stated goal.",
    "The ask was reasonably well defined. Some UI primitives already existed in the account management site, but the pieces that mattered most — the selection surface and the running cost calculator — did not.",
  ],

  owned: [
    "End-to-end design of the flow, from concept through 32 wireframes to launch",
    "The responsive React implementation",
    "The API route design — a web client could reach the services directly, rather than through the routing layer the 6700 shortcode depended on",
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
        "This is why the calculator had to be built rather than borrowed. Nothing in the existing component set held derived state across a multi-select and re-rendered a price from it.",
      ],
    },
    {
      heading: "Info text on hover, not on click",
      body: [
        "A previous project had shipped click-to-reveal info buttons and generated complaints from customers who never saw the information — because nothing told them there was anything to click.",
        "I argued for revealing on hover instead. The reasoning was not subtle: make it as hard as possible to miss. If information matters enough to put on the screen, it should not sit behind a gesture nobody knows to perform. I made that case and it shipped that way.",
      ],
    },
    {
      heading: "Four failure paths beat one",
      body: [
        "We wanted a single, uniform payment error screen. It could not hold.",
        "Credit card and stored-balance wallet fail inside our own flow, where we know what went wrong and can say so. PayPal and ePay hand control to a third-party portal rendered inside our app — when those fail, the customer has already left and come back, and we genuinely do not know whether they abandoned, timed out, or were declined.",
        "Writing one message for both situations would have meant writing a vague one for all four. We shipped four distinct paths instead, each saying only what was actually true, each offering a recovery that worked for that provider.",
      ],
    },
  ],

  implementation: [
    {
      heading: "State",
      body: [
        "Multi-step state lived in a React Context instantiated when the customer entered the bolt-on tab, so selections, pricing, and payment choice survived step transitions without threading props through every screen or leaking into global state.",
        "Validation ran through a form library on a custom page rather than a generic form renderer, because the payment step branches four ways and a single declarative schema would have fought that.",
      ],
    },
    {
      heading: "Pricing",
      body: [
        "The calculator computes client-side over pricing values returned by the API, so selecting an add-on does not cost a round trip and the total responds immediately.",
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
        "The 6700 shortcode reached our services through a separate routing layer built for SMS. A web client did not need it, so I designed the API routes this flow consumes directly.",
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
