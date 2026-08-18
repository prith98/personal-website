import { content } from "@/lib/content";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Action } from "@/components/ui/Action";

/**
 * The rules, stated on the home page rather than left three clicks in.
 *
 * These are quoted from the case studies where they were actually applied, so
 * each one carries a link to the work that earned it — a principle with no
 * evidence behind it is just a slogan.
 *
 * The lede skips the opening About paragraph: the hero already says the same
 * thing in fewer words, and repeating it here read as padding.
 */
export function Approach() {
  const { principles, note } = content.approach;

  return (
    <Section
      id="approach"
      label="Approach"
      title="Three rules, and the work that earned them."
      lede={content.about.paragraphs[1]}
    >
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
        {principles.map((p, i) => (
          <Reveal as="li" key={p.rule} delay={i * 70}>
            <div className="grid h-full gap-x-10 gap-y-4 bg-surface p-6 sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] sm:p-8">
              <div>
                <h3 className="text-balance font-display text-[length:var(--step-3)] font-semibold leading-snug tracking-[-0.022em] text-ink">
                  {p.rule}
                </h3>
                <p className="mt-3">
                  <Action
                    href={p.source.href}
                    variant="quiet"
                    className="text-[0.8125rem]"
                  >
                    Applied in {p.source.label}
                  </Action>
                </p>
              </div>

              <p className="text-[0.9375rem] leading-relaxed text-ink-2">
                {p.body}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal delay={140}>
        <p className="mt-4 flex gap-2.5 text-[0.8125rem] leading-relaxed text-ink-3">
          <span aria-hidden className="mt-2 h-px w-4 flex-none bg-ink-3/60" />
          <span className="max-w-[62ch]">{note}</span>
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-14 grid gap-x-10 gap-y-4 border-t border-line pt-8 sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
          <h3 className="font-display text-[length:var(--step-3)] font-semibold leading-snug tracking-[-0.022em] text-ink">
            On AI tooling
          </h3>
          <div className="prose-body max-w-[62ch] text-[0.9375rem]">
            {content.about.paragraphs.slice(2).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
