export type Metric = { value: string; label: string };

export type Block = { heading: string; body: string[] };

export type DemoKey = "mint-bolt-on-flow";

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
  problem: string[];
  owned: string[];
  /** What was explicitly not owned. Stating this is a credibility gain. */
  collaborated?: string[];
  reasoning: Block[];
  implementation: Block[];
  stack: string[];
  outcome: { metrics: Metric[]; body: string[] };
  figures?: Figure[];
  demo?: { component: DemoKey; caption: string };
};
