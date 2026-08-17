import type { CaseStudy } from "./types.ts";
import { mint } from "./mint.ts";

export type { CaseStudy, Metric, Block, Figure, DemoKey } from "./types.ts";

export const caseStudies: readonly CaseStudy[] = [mint];

export const caseStudySlugs: readonly string[] = caseStudies.map((c) => c.slug);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
