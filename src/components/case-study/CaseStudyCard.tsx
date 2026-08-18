import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { StatValue } from "@/components/ui/Stat";
import { TagList } from "@/components/ui/Tag";

/**
 * Listing card for a case study — image first, and at full card width.
 *
 * An earlier pass put the screenshot in a side column, which cropped a
 * 16:10 dashboard down to a portrait sliver and cut off the half of the
 * interface worth looking at. These covers are exactly 16:10, so the frame is
 * too: the work is shown whole or it isn't shown.
 *
 * The whole card is clickable, but a study may also carry external links (a
 * live product, say) that need to be separately clickable. Nesting an <a>
 * inside an <a> is invalid HTML and browsers do unpredictable things with it,
 * so the primary link stretches an ::after overlay across the card and the
 * secondary links sit above that overlay on a raised z-index.
 */
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const external = study.links?.filter((l) => l.href.startsWith("http")) ?? [];

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-panel transition duration-200 hover:-translate-y-0.5 hover:border-ink-3/40 hover:shadow-raised">
      {study.cover ? (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line-2 bg-sunk">
          <Image
            src={study.cover.src}
            alt={study.cover.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 860px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            priority
          />
        </div>
      ) : null}

      <div className="p-6 sm:p-8">
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="label">
              {study.company} · {study.role} · {study.period}
            </p>

            <h3 className="mt-3 font-display text-[length:var(--step-3)] font-semibold leading-tight tracking-[-0.025em] text-ink">
              <Link
                href={`/work/${study.slug}`}
                className="after:absolute after:inset-0 after:content-['']"
              >
                {study.title}
              </Link>
            </h3>

            <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-ink-2">
              {study.summary}
            </p>
          </div>

          <div className="sm:min-w-[13rem] sm:border-l sm:border-line-2 sm:pl-10">
            <StatValue value={study.headline.value} size="sm" />
            <p className="label mt-2 max-w-[22ch]">{study.headline.label}</p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line-2 pt-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-[0.875rem] font-medium text-ink transition-colors group-hover:text-accent">
              Read case study{" "}
              <span
                aria-hidden
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>

            {external.length ? (
              // Raised above the stretched overlay so these stay independently
              // clickable; the card link still covers everything around them.
              <span className="relative z-10 flex flex-wrap gap-x-5 gap-y-2">
                {external.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-[0.875rem] font-medium"
                  >
                    {l.label}{" "}
                    <span aria-hidden className="text-ink-3">
                      ↗
                    </span>
                  </a>
                ))}
              </span>
            ) : null}
          </div>

          <TagList items={study.stack.slice(0, 5)} />
        </div>
      </div>
    </div>
  );
}
