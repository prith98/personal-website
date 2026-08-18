import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";

/**
 * Listing card for a case study.
 *
 * The whole card is clickable, but a study may also carry external links (a
 * live product, say) that need to be separately clickable. Nesting an <a>
 * inside an <a> is invalid HTML and browsers do unpredictable things with it,
 * so the primary link instead stretches an ::after overlay across the card and
 * the secondary links sit above that overlay on a raised z-index.
 */
export function CaseStudyCard({
  study,
  size = "compact",
}: {
  study: CaseStudy;
  /** "roomy" is used on /work, where cards are the whole page. */
  size?: "compact" | "roomy";
}) {
  const external = study.links?.filter((l) => l.href.startsWith("http")) ?? [];

  return (
    <div
      className={`group relative rounded-2xl border border-rule bg-card/70 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_-24px_rgba(31,27,22,0.45)] ${
        size === "roomy" ? "p-6 sm:p-8" : "p-6 sm:p-7"
      }`}
    >
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
        {study.company} · {study.period}
      </p>

      <h3
        className={`mt-2.5 font-serif tracking-tight text-foreground transition-colors group-hover:text-accent ${
          size === "roomy" ? "text-2xl sm:text-3xl" : "text-2xl"
        }`}
      >
        <Link
          href={`/work/${study.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {study.title}
        </Link>
      </h3>

      <p className="mt-3 max-w-2xl leading-relaxed text-foreground/80">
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

      {external.length ? (
        // Raised above the stretched overlay so these stay independently
        // clickable; the card link still covers everything around them.
        <div className="relative z-10 mt-4 flex flex-wrap gap-2">
          {external.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-background/60 px-3.5 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
