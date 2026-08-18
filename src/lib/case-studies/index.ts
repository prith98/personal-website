import type { CaseStudy } from "./types.ts";
// import { mint } from "./mint.ts"; // unpublished — see caseStudies below
import { riftAnalyst } from "./rift-analyst.ts";
import { paylinq } from "./paylinq.ts";

export type {
  CaseStudy,
  Metric,
  Block,
  Figure,
  DemoKey,
  EvidenceTable,
  Comparison,
} from "./types.ts";

// `mint` is intentionally unpublished for now — the study is kept intact in
// ./mint.ts; add it back to this array to restore the card and its page.
export const caseStudies: readonly CaseStudy[] = [paylinq, riftAnalyst];

export const caseStudySlugs: readonly string[] = caseStudies.map((c) => c.slug);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
