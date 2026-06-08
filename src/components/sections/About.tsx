import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section className="py-16 sm:py-20">
      <SectionHeading id="about" label="About" number="01" />
      <Reveal>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/85">
          {content.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {content.about.currently ? (
          <p className="mt-8 flex items-start gap-3 border-l-2 border-accent/40 pl-4 font-mono text-sm leading-relaxed text-muted">
            {content.about.currently}
          </p>
        ) : null}
      </Reveal>
    </section>
  );
}
