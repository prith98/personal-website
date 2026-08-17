// Edit this file to update every word on the site.
// Anything left as `null` is gracefully omitted from the rendered page.

export type ProjectLink = {
  github?: string | null;
  demo?: string | null;
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  links: ProjectLink;
};

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

export type EducationEntry = {
  degree: string;
  school: string;
  location: string;
  year: string;
};

export const content = {
  name: "Prith Jaganathan",
  role: "Full Stack Software Engineer",
  tagline:
    "Full stack engineer who takes products from a rough idea through wireframes, interface, and shipped React — and owns the backend underneath.",

  hero: {
    headline: "Prith Jaganathan",
    sub: "Full stack engineer. I take products from a rough idea through wireframes, interface, and shipped React — and own the backend underneath them.",
  },

  about: {
    paragraphs: [
      "Full stack engineer with 4 years of experience building consumer-facing products, most of it on the frontend. I like the part of the job where a vague request becomes a flow, then a set of screens, then something people actually use — and I stay on it through the API design and the database underneath, because the interface and the data model tend to argue with each other and someone has to settle it.",
      "At Mint Mobile I replaced an SMS shortcode with a web purchase flow: 32 wireframes, four payment paths, 99% completion. At Paylinq I led a creator referral platform from zero and built the member and creator dashboards it runs on.",
      "I lean on Claude Code and Cursor heavily, and the honest effect is on scope rather than speed: I take on work I would previously have scoped down or handed off — designing in code and throwing away three versions of a screen before committing to one, or building the backend for a surface instead of waiting on someone else's. The judgment about what is worth building is still the job.",
    ],
    currently: null as string | null,
  },

  projects: [
    {
      name: "Rift Analyst",
      tagline: "League of Legends analytics, in conversation",
      description:
        "Ask about a player and get an interactive card back — SVG radar charts across five performance axes, head-to-head comparisons, champion recommendations, and current-patch tier lists. The hard part was information design: match histories are dense and most stat sites bury the answer, so results stream in as cards shaped around the question rather than as tables. Underneath, a Claude tool loop on the Vercel AI SDK reads typed Riot API clients for ground-truth stats and the OP.GG MCP server for live builds and runes, so meta answers reflect the current patch instead of training data.",
      tech: [
        "Next.js",
        "TypeScript",
        "SVG Data Viz",
        "Vercel AI SDK",
        "Claude",
        "MCP",
        "Riot API",
      ],
      links: {
        github: "https://github.com/prith98/league-chatbot",
        demo: "https://league-chatbot.vercel.app",
      },
    },
    {
      name: "tokenomics",
      tagline: "LLM Gateway & Control Plane",
      description:
        "Token-aware proxy in front of OpenAI and Anthropic. Hot-reloaded YAML policy engine for budgets and rerouting, two-tier semantic cache (exact + Redis vector KNN), and a SQLite cost ledger you can slice by team, feature, model, or date range.",
      tech: [
        "TypeScript",
        "Node.js",
        "Redis",
        "SQLite",
        "Docker",
        "Fly.io",
      ],
      links: {
        github: "https://github.com/prith98/tokenomics",
        demo: "https://tokenomics-gateway.fly.dev/",
      },
    },
    {
      name: "Steadfast",
      tagline: "Open-source AI agent reliability benchmark",
      description:
        "Open-source benchmark measuring AI agent reliability across four dimensions — consistency, robustness, calibration, and safety — drawn from the Princeton 2026 framework. Python eval harness with async clients for 5 frontier models, OpenTelemetry GenAI tracing (Langfuse / Phoenix / Datadog), and OpenAI Agents SDK + LangGraph adapters. Every metric ships with bootstrapped 95% CIs over N=10 runs. Ran a 50-task benchmark across customer support, code repair, and multi-hop research; published a Next.js leaderboard with per-task drill-downs and long-context degradation curves.",
      tech: [
        "Python",
        "LangGraph",
        "OpenTelemetry",
        "Claude",
        "GPT",
        "Gemini",
        "Next.js",
      ],
      links: {
        github: "https://github.com/prith98/steadfast",
        demo: null,
      },
    },
    {
      name: "BetSwipe",
      tagline: "Swipe-based sports prediction game",
      description:
        "Mobile + web game covering live NFL, NBA, MLB, and ATP tennis. Join lobbies for a game, swipe right or left on binary prediction questions, earn points for correct calls, and compete on the leaderboard. React Native app backed by a Node.js/Express API with live ESPN data.",
      tech: [
        "React Native",
        "Expo",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Railway",
        "Vercel",
      ],
      links: {
        github: "https://github.com/prith98/betswipe",
        demo: null,
      },
    },
  ] satisfies Project[],

  skills: {
    "Frontend & Design": ["TypeScript", "JavaScript", "React", "Next.js", "React Native", "Tailwind CSS", "Material UI", "Redux", "Figma", "Responsive Design"],
    Backend: ["Node.js", "GraphQL", "Prisma", "Apollo", "Express", "PostgreSQL", "Python", "Go", "RESTful APIs"],
    "AI/ML": ["Claude", "Cursor", "RAG", "LangChain", "LangGraph", "Vector Databases", "Agentic Workflows", "Model Monitoring"],
    "Dev Tools": ["AWS", "Kubernetes", "Docker", "Snyk", "Datadog", "OpenSearch", "Cypress", "Jest", "Git", "Postman"],
  } as Record<string, string[]>,

  experience: [
    {
      role: "AI Software Engineer",
      company: "Paylinq",
      period: "June 2026 — Present",
      bullets: [
        "Led 0→1 development of the Creator Program, owning product design, database architecture, backend APIs, and the React frontend for a referral platform paying creators commission on customer sign-ups.",
        "Designed and built the member and creator dashboards, including the referral attribution model — clicked, signed up, booking started, qualified — rendered as the interface itself.",
        "Owned end-to-end integration of the Expedia and Tremendous APIs, launching booking and rewards experiences that increased customer bookings and drove incremental revenue.",
        "Ran A/B tests with Optimizely across multiple funnels, analyzing conversion, completion, and engagement to identify higher-performing flows.",
        "Designed and implemented an AI tokenomics gateway over Claude models with dynamic model routing, membership-tier feature gating, usage tracking, and credit enforcement.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Mint Mobile",
      period: "September 2022 — June 2026",
      bullets: [
        "Led end-to-end design and development of a new customer transaction flow, creating 32 wireframes and building the responsive React experience from concept through launch; achieved a 99% successful completion rate.",
        "Cut API response time 25% and maintained 99.98% uptime migrating a monolithic Node.js retailer platform to microservices on Docker, Kubernetes, and AWS.",
        "Reduced incident resolution time 50% by integrating AI into observability workflows to correlate distributed logs, traces, and error reports across on-call rotations.",
        "Enhanced internal documentation search by implementing structured retrieval over Confluence data with an LLM conversational interface, improving developer productivity.",
        "Improved user account workflow performance by building GraphQL APIs and optimizing resolver logic, supporting integrations with multiple payment providers.",
        "Updated microservice architecture to meet FCC compliance requirements, supporting the Affordable Connectivity Program rollout for 10,000+ households.",
        "Reduced critical security vulnerabilities from 8,000 to 1,000 via Snyk integration; hardened account protection for 100,000+ users with salted hashing.",
      ],
    },
    {
      role: "Software Engineer Intern",
      company: "Ultra Mobile",
      period: "March 2022 — September 2022",
      bullets: [
        "Established secure SSO across 8 application modules by integrating Okta with NextAuth.js, reducing sign-in friction platform-wide.",
        "Enhanced backend data handling by implementing advanced resolvers with Prisma and TypeGraphQL.",
        "Created modular UI elements — modals, tables, snackbars — in React with Material UI to simplify future feature implementation.",
        "Accelerated the QA cycle 20% per sprint by embedding custom validation scripts in Postman collections and tightening CI/CD feedback loops.",
      ],
    },
  ] satisfies ExperienceEntry[],

  education: [
    {
      degree: "B.S., Economics — Quantitative Analysis",
      school: "California Polytechnic State University, San Luis Obispo",
      location: "San Luis Obispo, CA",
      year: "2021",
    },
  ] satisfies EducationEntry[],

  // Drop a file at public/resume.pdf to enable the download button.
  // Set to null to hide it entirely.
  resumeUrl: "/resume.pdf" as string | null,

  contact: {
    email: "prith98@gmail.com",
    github: "https://github.com/prith98",
    linkedin: "https://www.linkedin.com/in/prith-jaganathan/",
  },
};

export type Content = typeof content;
