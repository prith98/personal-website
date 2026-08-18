import { caseStudies } from "@/lib/case-studies";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Action } from "@/components/ui/Action";
import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";

export function SelectedWork() {
  if (caseStudies.length === 0) return null;

  return (
    <Section
      id="work"
      label="Selected work"
      title="Two products I owned end to end."
      lede="Each one covers the problem, what I personally owned, the product and design decisions I made and why, how it was built, and what happened after it launched."
      aside={
        <Action href="/work" variant="quiet" className="text-[0.8125rem]">
          All work
        </Action>
      }
    >
      <div className="grid gap-5">
        {caseStudies.map((study, i) => (
          <Reveal as="article" key={study.slug} delay={i * 70}>
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
