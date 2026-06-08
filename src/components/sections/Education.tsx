import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Education() {
  if (!content.education || content.education.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <SectionHeading id="education" label="Education" number="05" />
      <ol className="space-y-6">
        {content.education.map((entry, i) => (
          <Reveal as="li" key={i} delay={i * 70}>
            <div className="grid gap-x-8 gap-y-1 sm:grid-cols-[9rem_1fr]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted pt-1">
                {entry.year}
              </p>
              <div>
                <h3 className="font-serif text-xl tracking-tight text-foreground">
                  {entry.degree}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {entry.school} · {entry.location}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
