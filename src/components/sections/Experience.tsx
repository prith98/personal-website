import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  if (content.experience.length === 0) return null;

  return (
    <section className="py-20 border-t border-rule">
      <SectionHeading id="experience" label="Experience" />
      <ol className="space-y-10">
        {content.experience.map((entry, i) => (
          <li key={i} className="grid sm:grid-cols-[10rem_1fr] gap-x-8 gap-y-2">
            <p className="text-sm text-muted font-mono pt-0.5">
              {entry.period}
            </p>
            <div>
              <h3 className="text-foreground">
                <span className="font-medium">{entry.role}</span>
                <span className="text-muted"> — {entry.company}</span>
              </h3>
              <ul className="mt-3 space-y-1.5 text-foreground/85">
                {entry.bullets.map((b, j) => (
                  <li key={j} className="leading-relaxed">
                    <span aria-hidden className="text-muted mr-2">·</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      {content.resumeUrl ? (
        <div className="mt-12">
          <a
            href={content.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
          >
            Download resume (PDF) ↓
          </a>
        </div>
      ) : null}
    </section>
  );
}
