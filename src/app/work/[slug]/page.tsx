import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { CaseStudyHeader } from "@/components/case-study/CaseStudyHeader";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { ProseBlocks } from "@/components/case-study/ProseBlocks";
import { MetricRow } from "@/components/case-study/MetricRow";
import { TagList } from "@/components/ui/Tag";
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
      <main
        id="main"
        className="mx-auto w-full max-w-[72rem] flex-1 px-5 sm:px-8"
      >
        <CaseStudyHeader study={study} />

        <CaseStudySection number={step()} label="The problem" id="problem">
          <div className="prose-body max-w-[62ch]">
            {study.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection number={step()} label="What I owned" id="owned">
          <ul className="max-w-[62ch] space-y-2.5 text-[0.9375rem] text-ink-2">
            {study.owned.map((o, i) => (
              <li key={i} className="flex gap-3 leading-relaxed">
                <span
                  aria-hidden
                  className="mt-[0.7em] h-px w-3 flex-none bg-ink-3/50"
                />
                <span>{o}</span>
              </li>
            ))}
          </ul>

          {study.collaborated?.length ? (
            <div className="mt-7 max-w-[62ch] rounded-xl border border-line bg-sunk/50 px-5 py-4">
              <p className="label text-ink">Not mine</p>
              <ul className="mt-2.5 space-y-1.5 text-[0.875rem] leading-relaxed text-ink-3">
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
            <p className="mb-7 max-w-[62ch] leading-relaxed text-ink-3">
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
          <div className="prose-body mt-9 max-w-[62ch]">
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
            <ul className="max-w-[62ch] space-y-4 text-[0.9375rem] text-ink-2">
              {study.limits.map((l, i) => (
                <li key={i} className="flex gap-3 leading-relaxed">
                  <span
                    aria-hidden
                    className="mt-[0.7em] h-px w-3 flex-none bg-ink-3/50"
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
