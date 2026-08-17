import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  if (content.experience.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <SectionHeading id="experience" label="Experience" number="05" />
      <ol className="relative space-y-10 border-l border-rule pl-6 sm:pl-8">
        {content.experience.map((entry, i) => (
          <Reveal as="li" key={i} delay={i * 80} className="relative">
            <span
              aria-hidden
              className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent sm:-left-[2.1rem]"
            />
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
              {entry.period}
            </p>
            <h3 className="mt-2 font-serif text-xl tracking-tight text-foreground">
              {entry.role}
              <span className="text-accent"> · {entry.company}</span>
            </h3>
            <ul className="mt-3 space-y-2 text-foreground/80">
              {entry.bullets.map((b, j) => (
                <li key={j} className="flex gap-2.5 leading-relaxed">
                  <span aria-hidden className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent/60" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>

      {content.resumeUrl ? (
        <Reveal className="mt-12">
          <a
            href={content.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-rule bg-card/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
          >
            Download resume (PDF)
            <span className="transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </a>
        </Reveal>
      ) : null}
    </section>
  );
}
