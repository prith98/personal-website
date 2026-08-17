import type { CaseStudy } from "./types.ts";
import { mint } from "./mint.ts";
import { riftAnalyst } from "./rift-analyst.ts";

export type {
  CaseStudy,
  Metric,
  Block,
  Figure,
  DemoKey,
  EvidenceTable,
} from "./types.ts";

export const caseStudies: readonly CaseStudy[] = [mint, riftAnalyst];

export const caseStudySlugs: readonly string[] = caseStudies.map((c) => c.slug);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
