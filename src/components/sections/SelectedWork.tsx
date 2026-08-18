import { caseStudies } from "@/lib/case-studies";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";

export function SelectedWork() {
  if (caseStudies.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <SectionHeading id="work" label="Selected Work" number="02" />

      <div className="grid gap-4 sm:gap-5">
        {caseStudies.map((study, i) => (
          <Reveal as="article" key={study.slug} delay={i * 80}>
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
