import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  const groups = Object.entries(content.skills);

  return (
    <section className="py-16 sm:py-20">
      <SectionHeading id="skills" label="Skills" number="03" />
      <dl className="space-y-7">
        {groups.map(([group, items], i) => (
          <Reveal key={group} delay={i * 60}>
            <div className="grid gap-x-8 gap-y-3 sm:grid-cols-[9rem_1fr]">
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent pt-1">
                {group}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-rule bg-card/60 px-3 py-1 text-sm text-foreground/80 transition-colors hover:border-accent/40 hover:text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
