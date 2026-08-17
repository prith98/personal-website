import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { caseStudies } from "@/lib/case-studies";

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
              <Link
                href={`/work/${study.slug}`}
                className="group block rounded-2xl border border-rule bg-card/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_-24px_rgba(31,27,22,0.45)] sm:p-8"
              >
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                  {study.company} · {study.period}
                </p>

                <h2 className="mt-3 font-serif text-2xl tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                  {study.title}
                </h2>

                <p className="mt-3 max-w-2xl leading-relaxed text-foreground/80">
                  {study.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-rule pt-5">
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
      </main>
      <Footer />
    </>
  );
}
