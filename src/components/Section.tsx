import { Reveal } from "@/components/Reveal";

/**
 * A page section: baseline rule, a sticky label in the left rail, and the
 * content column beside it.
 *
 * The old site numbered these 01–07. Numbering claims a sequence, and a
 * portfolio's sections are not one — you can read Experience before Work and
 * lose nothing. The label rail carries the same wayfinding without the false
 * claim, and it stays put while you read, which the numbers never did.
 */
export function Section({
  id,
  label,
  title,
  lede,
  aside,
  children,
  className = "",
}: {
  id: string;
  label: string;
  /** Display heading. Omit for sections where the label is enough. */
  title?: React.ReactNode;
  lede?: React.ReactNode;
  /** Renders under the label in the rail — a count, a link, a note. */
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div aria-hidden className="baseline-rule" />

      <div className="grid gap-x-12 gap-y-6 pt-10 pb-16 sm:pt-12 sm:pb-20 lg:grid-cols-[11rem_minmax(0,1fr)] lg:pt-14 lg:pb-28">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="label text-ink">{label}</h2>
          {aside ? <div className="mt-3 hidden lg:block">{aside}</div> : null}
        </div>

        <div>
          {title ? (
            <Reveal>
              <p className="max-w-[26ch] text-balance font-display text-[length:var(--step-2)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
                {title}
              </p>
            </Reveal>
          ) : null}

          {lede ? (
            <Reveal delay={60}>
              <p className="mt-4 max-w-[58ch] text-[length:var(--step-lead)] leading-relaxed text-ink-2">
                {lede}
              </p>
            </Reveal>
          ) : null}

          <div className={title || lede ? "mt-10" : ""}>{children}</div>
        </div>
      </div>
    </section>
  );
}
