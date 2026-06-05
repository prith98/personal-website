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
    currently:
      "Currently — building tokenomics (LLM gateway & control plane) and Steadfast (AI agent reliability harness).",
  },

  projects: [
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
    {
      name: "Steadfast",
      tagline: "AI agent reliability testing harness",
      description:
        "End-to-end harness for stress-testing AI agents before production. Runs agents through consistency, robustness, and calibration benchmarks, captures every model call as OpenTelemetry GenAI traces, and produces a static HTML report with bootstrapped 95% confidence intervals. LangGraph adapter included; async clients for Claude, GPT, and Gemini built in.",
      tech: [
        "Python",
        "LangGraph",
        "OpenTelemetry",
        "Claude",
        "GPT",
        "Gemini",
      ],
      links: {
        github: "https://github.com/prith98/steadfast",
        demo: null,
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
  ] satisfies Project[],

  skills: {
    Languages: ["TypeScript", "JavaScript", "Python", "Go", "SQL"],
    Frontend: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS"],
    Backend: ["Node.js", "Express", "GraphQL", "PostgreSQL", "Redis", "SQLite"],
    AI: ["RAG", "LangChain", "LangGraph", "OpenTelemetry", "OpenAI API", "Anthropic API"],
    Infra: ["Docker", "AWS", "Kubernetes", "Vercel", "Fly.io", "Railway"],
  } as Record<string, string[]>,

  experience: [
    {
      role: "Software Engineer",
      company: "Mint Mobile",
      period: "2022 — Present",
      bullets: [
        "Cut API response time 25% and maintained 99.98% uptime migrating a monolithic Node.js retailer platform to microservices on Docker, Kubernetes, and AWS.",
        "Reduced incident resolution time 50% by integrating AI into observability workflows to correlate distributed logs, traces, and error reports across on-call rotations.",
        "Built a RAG pipeline over Confluence docs with an LLM conversational interface, improving documentation retrieval speed and developer productivity.",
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
        "Accelerated the QA cycle 20% per sprint by embedding custom validation scripts in Postman collections and tightening CI/CD feedback loops.",
        "Built GraphQL resolvers with Prisma and TypeGraphQL; created reusable React/Material UI components (modals, tables, snackbars).",
      ],
    },
  ] satisfies ExperienceEntry[],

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
