import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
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
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 sm:px-8">
        <header className="pt-16 pb-10 sm:pt-24">
          <p
            className="animate-rise font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted"
            style={{ animationDelay: "0ms" }}
          >
            Selected work
          </p>
          <h1
            className="animate-rise mt-4 max-w-3xl font-serif text-[2.5rem] leading-[1.04] tracking-[-0.02em] sm:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Things I <span className="italic text-accent">owned</span> and shipped.
          </h1>
          <p
            className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80"
            style={{ animationDelay: "160ms" }}
          >
            Each of these covers the problem, what I personally owned, the product
            and design decisions I made and why, how it was built, and what
            happened after it launched.
          </p>
        </header>

        <div className="grid gap-4 pb-16 sm:gap-5">
          {caseStudies.map((study, i) => (
            <Reveal as="article" key={study.slug} delay={i * 80}>
              <CaseStudyCard study={study} size="roomy" />
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
