export type Metric = { value: string; label: string };

export type Block = { heading: string; body: string[] };

export type DemoKey = "mint-bolt-on-flow" | "rift-baseline-meter";

/** A before/after screenshot pair from the author's own shipped product. */
export type Comparison = {
  heading: string;
  note: string;
  before: Figure;
  after: Figure;
};

/** A measured before/after table. Numbers, not adjectives. */
export type EvidenceTable = {
  caption: string;
  columns: string[];
  rows: string[][];
  /** How the numbers were produced. Required — an unsourced table is a claim. */
  method: string;
};

/**
 * `kind` drives which label chrome renders around a figure. It has no default
 * on purpose — a recreation that forgets to declare itself would be a lie.
 */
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
  /**
   * The listing image. A design portfolio that shows no pixels until you click
   * something is failing at its one job, so every study carries a cover and
   * the card renders it first.
   */
  cover?: Figure;
  problem: string[];
  owned: string[];
  /** What was explicitly not owned. Stating this is a credibility gain. */
  collaborated?: string[];
  reasoning: Block[];
  implementation: Block[];
  stack: string[];
  /** External links. Only add one that is verified reachable. */
  links?: { label: string; href: string }[];
  /**
   * When true, /work/<slug> is served by a self-contained static document in
   * public/ rather than the shared template. The dynamic route must skip it —
   * see generateStaticParams — and a rewrite in next.config.ts maps the clean
   * URL onto the file. The study still appears in listings using the fields
   * below, so cards keep working unchanged.
   */
  selfHosted?: boolean;
  outcome: { metrics: Metric[]; body: string[] };
  /** Trade-offs the work accepted. Naming the cost is the credibility. */
  costs?: Block[];
  evidence?: EvidenceTable[];
  limits?: string[];
  figures?: Figure[];
  comparisons?: Comparison[];
  demo?: {
    component: DemoKey;
    caption: string;
    /** "sanitized" for employer work, "rebuild" for the author's own project. */
    variant?: "sanitized" | "rebuild";
  };
};
