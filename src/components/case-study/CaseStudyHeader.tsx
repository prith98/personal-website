import type { CaseStudy } from "@/lib/case-studies";
import { Action } from "@/components/ui/Action";
import { StatValue } from "@/components/ui/Stat";
import { FigureFrame } from "./FigureImage";

export function CaseStudyHeader({ study }: { study: CaseStudy }) {
  return (
    <header className="pb-4 pt-10 sm:pt-14">
      <Action
        href="/work"
        variant="quiet"
        glyph={null}
        className="animate-rise label"
      >
        ← Selected work
      </Action>

      <div className="mt-8 grid items-start gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div>
          <p
            className="animate-rise label"
            style={{ animationDelay: "60ms" }}
          >
            {study.company} · {study.role} · {study.period}
          </p>

          <h1
            className="animate-rise mt-4 max-w-[16ch] font-display text-[length:var(--step-1)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink"
            style={{ animationDelay: "120ms" }}
          >
            {study.title}
          </h1>

          <p
            className="animate-rise mt-6 max-w-[56ch] text-[length:var(--step-lead)] leading-relaxed text-ink-2"
            style={{ animationDelay: "180ms" }}
          >
            {study.summary}
          </p>

          <div
            className="animate-rise mt-8 rounded-xl border border-line bg-surface px-5 py-4 shadow-panel"
            style={{ animationDelay: "240ms" }}
          >
            <StatValue value={study.headline.value} size="md" />
            <p className="label mt-2">{study.headline.label}</p>
          </div>

          {study.links?.length ? (
            <div
              className="animate-rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-3"
              style={{ animationDelay: "300ms" }}
            >
              {study.links.map((l, i) => (
                <Action
                  key={l.href}
                  href={l.href}
                  // The first link is the call to action; the rest are quieter.
                  variant={i === 0 ? "primary" : "quiet"}
                >
                  {l.label}
                </Action>
              ))}
            </div>
          ) : null}
        </div>

        {study.cover ? (
          <div
            className="animate-rise lg:pt-8"
            style={{ animationDelay: "260ms" }}
          >
            <FigureFrame figure={study.cover} />
          </div>
        ) : null}
      </div>
    </header>
  );
}
