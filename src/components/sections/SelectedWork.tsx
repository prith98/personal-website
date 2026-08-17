import Link from "next/link";
import { caseStudies } from "@/lib/case-studies";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function SelectedWork() {
  if (caseStudies.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <SectionHeading id="work" label="Selected Work" number="02" />

      <div className="grid gap-4 sm:gap-5">
        {caseStudies.map((study, i) => (
          <Reveal as="article" key={study.slug} delay={i * 80}>
            <Link
              href={`/work/${study.slug}`}
              className="group block rounded-2xl border border-rule bg-card/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_-24px_rgba(31,27,22,0.45)] sm:p-7"
            >
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {study.company} · {study.period}
              </p>

              <h3 className="mt-2.5 font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent">
                {study.title}
              </h3>

              <p className="mt-3 leading-relaxed text-foreground/80">
                {study.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-rule pt-4">
                <span className="font-serif text-3xl tracking-tight text-accent tabular-nums">
                  {study.headline.value}
                </span>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                  {study.headline.label}
                </span>
                <span className="ml-auto text-sm font-medium text-foreground/70 transition-colors group-hover:text-accent">
                  Read case study →
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
