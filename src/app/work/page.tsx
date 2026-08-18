import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Action } from "@/components/ui/Action";
import { caseStudies } from "@/lib/case-studies";
import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "Case studies from production work I owned end to end — the problem, the decisions, the implementation, and what shipped.",
};

export default function WorkIndexPage() {
  return (
    <>
      <Nav />
      <main
        id="main"
        className="mx-auto w-full max-w-[72rem] flex-1 px-5 sm:px-8"
      >
        <header className="pb-12 pt-12 sm:pt-16 lg:pt-20">
          <p
            className="animate-rise label"
            style={{ animationDelay: "0ms" }}
          >
            Selected work
          </p>
          <h1
            className="animate-rise mt-5 max-w-[16ch] font-display text-[length:var(--step-1)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink"
            style={{ animationDelay: "70ms" }}
          >
            Things I owned and shipped.
          </h1>
          <p
            className="animate-rise mt-6 max-w-[58ch] text-[length:var(--step-lead)] leading-relaxed text-ink-2"
            style={{ animationDelay: "140ms" }}
          >
            Each of these covers the problem, what I personally owned, the
            product and design decisions I made and why, how it was built, and
            what happened after it launched.
          </p>
        </header>

        <div aria-hidden className="baseline-rule" />

        <div className="grid gap-5 pb-16 pt-10 sm:pt-12">
          {caseStudies.map((study, i) => (
            <Reveal as="article" key={study.slug} delay={i * 70}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>

        <div className="border-t border-line py-10">
          <Action href="/" variant="quiet" glyph={null}>
            ← Back to the home page
          </Action>
        </div>
      </main>
      <Footer />
    </>
  );
}
