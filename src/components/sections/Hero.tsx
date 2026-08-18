import Image from "next/image";
import { content } from "@/lib/content";
import { Action } from "@/components/ui/Action";
import { StatRows } from "@/components/ui/Stat";
import { RiftBaselineMeter } from "@/components/demos/RiftBaselineMeter";

/**
 * The hero opens with a working component rather than a picture of one.
 *
 * The role asks for someone who can "build a prototype, at minimum", so the
 * most characteristic thing to lead with is something the reader can operate.
 * The meter also states the site's thesis in one gesture: the same figure
 * reads two opposite ways depending on the baseline it is measured against.
 *
 * The headline runs the full width and the supporting row sits under it —
 * sharing the row with the meter squeezed it onto three ragged lines.
 */
export function Hero() {
  const { lines, sub, stats, availability } = content.hero;

  return (
    <section id="top" className="pb-14 pt-10 sm:pt-14 lg:pb-20 lg:pt-16">
      <div
        className="animate-rise flex items-center gap-3"
        style={{ animationDelay: "0ms" }}
      >
        <Image
          src="/headshot.png"
          alt=""
          width={80}
          height={80}
          priority
          className="h-10 w-10 rounded-full object-cover object-top ring-1 ring-line"
        />
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold tracking-[-0.01em] text-ink">
            {content.name}
          </p>
          <p className="label mt-0.5 flex items-center gap-1.5">
            <span aria-hidden className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {availability}
          </p>
        </div>
      </div>

      <h1
        className="animate-rise mt-9 font-display text-[length:var(--step-hero)] font-semibold leading-[0.97] tracking-[-0.04em] text-ink"
        style={{ animationDelay: "70ms" }}
      >
        {lines.map((line, i) => (
          <span key={line} className={i === 0 ? "block" : "block text-ink-2"}>
            {line}
          </span>
        ))}
      </h1>

      <div className="mt-12 grid items-start gap-x-16 gap-y-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          <p
            className="animate-rise max-w-[52ch] text-[length:var(--step-lead)] leading-relaxed text-ink-2"
            style={{ animationDelay: "140ms" }}
          >
            {sub}
          </p>

          <div
            className="animate-rise mt-8 flex flex-wrap items-center gap-x-4 gap-y-3"
            style={{ animationDelay: "210ms" }}
          >
            <Action href="/work" variant="primary">
              Read the case studies
            </Action>
            {content.resumeUrl ? (
              <Action href={content.resumeUrl} variant="secondary" download>
                Resume
              </Action>
            ) : null}
            <Action
              href={`mailto:${content.contact.email}`}
              variant="quiet"
              glyph={null}
              className="ml-1"
            >
              {content.contact.email}
            </Action>
          </div>

          <div
            className="animate-rise mt-12 max-w-[30rem]"
            style={{ animationDelay: "280ms" }}
          >
            <StatRows stats={stats} />
          </div>
        </div>

        <figure className="animate-rise" style={{ animationDelay: "280ms" }}>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-raised">
            <div className="flex items-center justify-between gap-3 border-b border-line-2 bg-sunk/50 px-5 py-2.5">
              <span className="label text-ink">One figure, two roles</span>
              <span className="label flex items-center gap-1.5 text-accent">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                Live
              </span>
            </div>
            <div className="p-5">
              <RiftBaselineMeter compact />
            </div>
          </div>
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[0.8125rem] text-ink-3">
            <span>A component from Rift Analyst.</span>
            <Action
              href="/work/rift-analyst"
              variant="quiet"
              className="text-[0.8125rem]"
            >
              How it was designed
            </Action>
          </figcaption>
        </figure>
      </div>

    </section>
  );
}
