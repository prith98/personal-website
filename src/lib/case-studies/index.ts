import type { CaseStudy } from "./types.ts";
import { mint } from "./mint.ts";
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

export const caseStudies: readonly CaseStudy[] = [mint, riftAnalyst, paylinq];

export const caseStudySlugs: readonly string[] = caseStudies.map((c) => c.slug);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
