import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { CaseStudyHeader } from "@/components/case-study/CaseStudyHeader";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { ProseBlocks } from "@/components/case-study/ProseBlocks";
import { MetricRow } from "@/components/case-study/MetricRow";
import { TagList } from "@/components/case-study/TagList";
import { EvidenceTable } from "@/components/case-study/EvidenceTable";
import { FigureImage } from "@/components/case-study/FigureImage";
import { ComparisonFigure } from "@/components/case-study/ComparisonFigure";
import { RecreationFrame } from "@/components/demos/RecreationFrame";
import { MintBoltOnFlow } from "@/components/demos/MintBoltOnFlow";
import { RiftBaselineMeter } from "@/components/demos/RiftBaselineMeter";

const DEMOS = {
  "mint-bolt-on-flow": MintBoltOnFlow,
  "rift-baseline-meter": RiftBaselineMeter,
} as const;

export function generateStaticParams() {
  // Self-hosted studies are served by a static document via a rewrite; the
  // shared template must not also claim their path.
  return caseStudies.filter((c) => !c.selfHosted).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} — ${study.company}`,
    description: study.summary,
    openGraph: {
      title: study.title,
      description: study.summary,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study || study.selfHosted) notFound();

  const Demo = study.demo ? DEMOS[study.demo.component] : null;

  // Sections are conditional, so numbers are assigned in render order rather
  // than hard-coded — otherwise a study without costs or evidence skips a digit.
  let n = 0;
  const step = () => String(++n).padStart(2, "0");

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 sm:px-8">
        <CaseStudyHeader study={study} />

        <CaseStudySection number={step()} label="The problem" id="problem">
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/85">
            {study.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection number={step()} label="What I owned" id="owned">
          <ul className="max-w-2xl space-y-2.5 text-foreground/80">
            {study.owned.map((o, i) => (
              <li key={i} className="flex gap-2.5 leading-relaxed">
                <span
                  aria-hidden
                  className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent"
                />
                <span>{o}</span>
              </li>
            ))}
          </ul>

          {study.collaborated?.length ? (
            <div className="mt-6 max-w-2xl border-l-2 border-rule pl-4">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                Not mine
              </p>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
                {study.collaborated.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </CaseStudySection>

        <CaseStudySection
          number={step()}
          label="Product & design reasoning"
          id="reasoning"
        >
          <ProseBlocks blocks={study.reasoning} />

          {study.comparisons?.map((c) => (
            <ComparisonFigure key={c.heading} comparison={c} />
          ))}

          {Demo && study.demo ? (
            <RecreationFrame
              caption={study.demo.caption}
              variant={study.demo.variant}
            >
              <Demo />
            </RecreationFrame>
          ) : null}
        </CaseStudySection>

        <CaseStudySection number={step()} label="Implementation" id="implementation">
          <ProseBlocks blocks={study.implementation} />
          {study.figures?.map((f) => (
            <FigureImage key={f.src} figure={f} />
          ))}
        </CaseStudySection>

        {study.costs?.length ? (
          <CaseStudySection number={step()} label="What each call cost" id="costs">
            <p className="mb-6 max-w-2xl leading-relaxed text-muted">
              Every decision above spent something. These are the trade-offs I
              took knowingly.
            </p>
            <ProseBlocks blocks={study.costs} />
          </CaseStudySection>
        ) : null}

        <CaseStudySection number={step()} label="Stack" id="stack">
          <TagList items={study.stack} />
        </CaseStudySection>

        <CaseStudySection number={step()} label="Outcome" id="outcome">
          <MetricRow metrics={study.outcome.metrics} />
          <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/85">
            {study.outcome.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {study.evidence?.map((table) => (
            <EvidenceTable key={table.caption} table={table} />
          ))}
        </CaseStudySection>

        {study.limits?.length ? (
          <CaseStudySection
            number={step()}
            label="Honest limits — what I'd do next"
            id="limits"
          >
            <ul className="max-w-2xl space-y-4 text-foreground/80">
              {study.limits.map((l, i) => (
                <li key={i} className="flex gap-2.5 leading-relaxed">
                  <span
                    aria-hidden
                    className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent"
                  />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </CaseStudySection>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
