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
  role: "Software Engineer",
  tagline:
    "Software engineer building products and the infrastructure that powers them.",

  hero: {
    headline: "Prith Jaganathan",
    sub: "Software engineer. I build products end-to-end — from mobile UIs to the infra that runs LLMs in production.",
  },

  about: {
    paragraphs: [
      "Full stack engineer with 4 years of experience in backend systems, cloud infrastructure, and applied AI. I move comfortably between product surfaces — React Native, Next.js, mobile UIs — and the backend and infra that hold them up.",
      "Lately I’ve been most interested in the developer-tooling layer for LLM-powered products: making them observable, governable, and cheap enough to ship.",
    ],
    currently: null as string | null,
  },

  projects: [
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
      name: "Rift Analyst",
      tagline: "League of Legends AI agent",
      description:
        "Conversational agent that analyzes League of Legends players, compares them head-to-head, recommends champions, and answers current-patch meta questions. Built on the Vercel AI SDK with Claude Haiku 4.5 running a tool loop over two data sources: typed Riot Games API clients for ground-truth player stats, and the OP.GG MCP server for live builds, runes, and tier lists. Tool results stream back as interactive cards with SVG radar charts, and every meta answer is grounded in the live patch rather than the model's training data.",
      tech: [
        "Next.js",
        "TypeScript",
        "Vercel AI SDK",
        "Claude",
        "MCP",
        "Riot API",
        "Vercel",
      ],
      links: {
        github: "https://github.com/prith98/league-chatbot",
        demo: "https://league-chatbot.vercel.app",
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
    Backend: ["Node.js", "Next.js", "GraphQL", "Prisma", "Apollo", "Express", "Python", "Go", "RESTful APIs"],
    "AI/ML": ["RAG", "LangChain", "LangGraph", "Vector Databases", "Claude", "Mistral", "Llama", "LoRA", "Model Monitoring", "Agentic Workflows"],
    Frontend: ["TypeScript", "JavaScript", "React", "React Native", "Redux", "Tailwind CSS", "Material UI"],
    "Dev Tools": ["AWS", "Kubernetes", "Docker", "Snyk", "Datadog", "OpenSearch", "Cypress", "Jest", "Git", "Postman"],
  } as Record<string, string[]>,

  experience: [
    {
      role: "Software Engineer",
      company: "Mint Mobile",
      period: "September 2022 — Present",
      bullets: [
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
      degree: "B.S., Econometrics — Quantitative Analysis",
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
