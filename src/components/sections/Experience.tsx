import { content } from "@/lib/content";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Action } from "@/components/ui/Action";

export function Experience() {
  if (content.experience.length === 0) return null;

  return (
    <Section
      id="experience"
      label="Experience"
      aside={
        content.resumeUrl ? (
          <Action
            href={content.resumeUrl}
            variant="quiet"
            download
            className="text-[0.8125rem]"
          >
            Resume (PDF)
          </Action>
        ) : null
      }
    >
      <ol className="max-w-[70ch] space-y-12">
        {content.experience.map((entry, i) => (
          <Reveal as="li" key={`${entry.company}-${entry.period}`} delay={i * 60}>
            <div className="grid gap-x-10 gap-y-3 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <p className="label pt-1 sm:text-right">{entry.period}</p>

              <div>
                <h3 className="font-display text-[1.1875rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                  {entry.role}
                </h3>
                <p className="mt-0.5 text-[0.9375rem] text-ink-2">
                  {entry.company}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {entry.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-2"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.7em] h-px w-3 flex-none bg-ink-3/50"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>

      {content.education.length ? (
        <Reveal>
          <div className="mt-14 max-w-[70ch] border-t border-line pt-8">
            <h3 className="label mb-5 text-ink">Education</h3>
            <ol className="space-y-4">
              {content.education.map((entry) => (
                <li
                  key={entry.degree}
                  className="grid gap-x-10 gap-y-1 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                >
                  <p className="label pt-0.5 sm:text-right">{entry.year}</p>
                  <div>
                    <p className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                      {entry.degree}
                    </p>
                    <p className="mt-0.5 text-[0.9375rem] text-ink-2">
                      {entry.school} · {entry.location}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      ) : null}

      {content.resumeUrl ? (
        <Reveal>
          <div className="mt-10 lg:hidden">
            <Action href={content.resumeUrl} variant="secondary" download>
              Download resume
            </Action>
          </div>
        </Reveal>
      ) : null}
    </Section>
  );
}
