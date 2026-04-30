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
      // TODO: replace with your own 2–3 sentence bio.
      "I’m a software engineer who likes shipping things that touch real users and the systems they run on. I move comfortably between product surfaces — React Native, Next.js, design systems — and the backend infrastructure that holds them up.",
      // TODO: replace or remove this second paragraph.
      "Lately I’ve been most interested in the developer-tooling layer for LLM-powered products: making them observable, governable, and cheap enough to ship.",
    ],
    // TODO: edit or set to null to hide.
    currently:
      "Currently — building tokenomics, an LLM gateway and control plane.",
  },

  projects: [
    {
      name: "BetSwipe",
      tagline: "Swipe-to-predict sports prediction game",
      description:
        "Mobile + web game over live NFL, NBA, MLB, and ATP tennis. Users join lobbies tied to a specific interval of play and swipe left/right on auto-generated binary questions. Predictions lock when the interval starts and resolve when it finishes, with live scoring and a leaderboard.",
      tech: [
        "React Native",
        "Expo",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Vercel",
        "Railway",
      ],
      links: {
        // TODO: paste real URLs when ready. Buttons hide automatically while null.
        github: null,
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
        github: null,
        demo: null,
      },
    },
  ] satisfies Project[],

  skills: {
    Languages: ["TypeScript", "JavaScript", "Python", "SQL"],
    Frontend: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS"],
    Backend: ["Node.js", "Express", "PostgreSQL", "Redis", "SQLite"],
    Infra: ["Docker", "Vercel", "Fly.io", "Railway"],
  } as Record<string, string[]>,

  // TODO: replace placeholder entries with your actual experience.
  // Set to [] to hide the section entirely.
  experience: [
    {
      role: "TODO: Role",
      company: "TODO: Company",
      period: "2024 — Present",
      bullets: [
        "TODO: a one-line achievement, ideally with a number.",
        "TODO: a second one-line achievement.",
      ],
    },
    {
      role: "TODO: Previous role",
      company: "TODO: Previous company",
      period: "2022 — 2024",
      bullets: ["TODO: a one-line achievement."],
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
