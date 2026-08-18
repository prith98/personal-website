import { content } from "@/lib/content";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { TagList } from "@/components/ui/Tag";

/**
 * Answer first, reference after.
 *
 * The previous version rendered forty pills of identical weight, which asks
 * the reader to do the ranking. The primary line does it for them; the groups
 * below are there for anyone checking a specific box.
 */
export function Skills() {
  const groups = Object.entries(content.skills.groups);

  return (
    <Section id="skills" label="Toolkit">
      <Reveal>
        <p className="max-w-[46ch] font-display text-[length:var(--step-3)] font-semibold leading-snug tracking-[-0.022em] text-ink">
          <span className="text-ink-3">Day to day:</span>{" "}
          {content.skills.primary.join(", ")}.
        </p>
      </Reveal>

      <Reveal delay={70}>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {groups.map(([group, items]) => (
            <div key={group} className="bg-surface p-6">
              <dt className="label text-ink">{group}</dt>
              <dd className="mt-4">
                <TagList items={items} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
