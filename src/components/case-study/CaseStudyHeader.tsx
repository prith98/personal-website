import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudyHeader({ study }: { study: CaseStudy }) {
  return (
    <header className="pt-16 pb-4 sm:pt-24">
      <Link
        href="/work"
        className="animate-rise link-underline font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted"
        style={{ animationDelay: "0ms" }}
      >
        ← Selected work
      </Link>

      <p
        className="animate-rise mt-8 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted"
        style={{ animationDelay: "60ms" }}
      >
        {study.company} · {study.role} · {study.period}
      </p>

      <h1
        className="animate-rise mt-4 max-w-3xl font-serif text-[2.5rem] leading-[1.04] tracking-[-0.02em] text-foreground sm:text-6xl"
        style={{ animationDelay: "120ms" }}
      >
        {study.title}
      </h1>

      <p
        className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80"
        style={{ animationDelay: "180ms" }}
      >
        {study.summary}
      </p>

      <div
        className="animate-rise mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-4 border-t border-rule pt-6"
        style={{ animationDelay: "240ms" }}
      >
        <span className="flex items-baseline gap-3">
          <span className="font-serif text-5xl tracking-tight text-accent tabular-nums">
            {study.headline.value}
          </span>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
            {study.headline.label}
          </span>
        </span>

        {study.links?.length ? (
          <span className="ml-auto flex flex-wrap gap-x-5 gap-y-2">
            {study.links.map((l, i) => {
              const external = l.href.startsWith("http");
              // First link is the primary call to action; the rest are quieter.
              const primary = i === 0;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                    primary
                      ? "bg-foreground text-background hover:bg-accent"
                      : "border border-rule bg-card/60 text-foreground hover:border-accent/40 hover:text-accent"
                  }`}
                >
                  {l.label}
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                    {external ? "↗" : "→"}
                  </span>
                </a>
              );
            })}
          </span>
        ) : null}
      </div>
    </header>
  );
}
