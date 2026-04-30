import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section className="py-20 border-t border-rule">
      <SectionHeading id="about" label="About" />
      <div className="space-y-5 text-foreground/85 leading-relaxed">
        {content.about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {content.about.currently ? (
        <p className="mt-8 text-sm text-muted italic">
          {content.about.currently}
        </p>
      ) : null}
    </section>
  );
}
