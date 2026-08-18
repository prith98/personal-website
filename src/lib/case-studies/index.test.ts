import { test } from "node:test";
import assert from "node:assert/strict";
import { caseStudies, getCaseStudy, caseStudySlugs } from "./index.ts";

test("exposes at least one case study", () => {
  assert.ok(caseStudies.length >= 1);
});

test("slugs are unique and match the studies", () => {
  assert.deepEqual(
    caseStudySlugs,
    caseStudies.map((c) => c.slug),
  );
  assert.equal(new Set(caseStudySlugs).size, caseStudySlugs.length);
});

test("getCaseStudy finds a known slug and rejects an unknown one", () => {
  assert.equal(getCaseStudy("rift-analyst")?.company, "Personal project");
  assert.equal(getCaseStudy("nope"), undefined);
});

test("every study has the six required sections populated", () => {
  for (const c of caseStudies) {
    assert.ok(c.problem.length > 0, `${c.slug} problem`);
    assert.ok(c.owned.length > 0, `${c.slug} owned`);
    assert.ok(c.reasoning.length > 0, `${c.slug} reasoning`);
    assert.ok(c.implementation.length > 0, `${c.slug} implementation`);
    assert.ok(c.stack.length > 0, `${c.slug} stack`);
    assert.ok(c.outcome.body.length > 0, `${c.slug} outcome`);
  }
});

test("every figure declares its kind so labelling cannot be skipped", () => {
  for (const c of caseStudies) {
    for (const f of c.figures ?? []) {
      assert.ok(["screenshot", "recreation", "diagram"].includes(f.kind));
    }
  }
});
