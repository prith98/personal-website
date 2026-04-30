import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";

export function Skills() {
  const groups = Object.entries(content.skills);

  return (
    <section className="py-20 border-t border-rule">
      <SectionHeading id="skills" label="Skills" />
      <dl className="grid sm:grid-cols-[10rem_1fr] gap-x-8 gap-y-6">
        {groups.map(([group, items]) => (
          <div key={group} className="contents">
            <dt className="text-sm text-muted">{group}</dt>
            <dd className="flex flex-wrap gap-x-3 gap-y-1.5 text-foreground/85">
              {items.map((item, i) => (
                <span key={item} className="text-sm">
                  {item}
                  {i < items.length - 1 ? (
                    <span aria-hidden className="text-rule"> · </span>
                  ) : null}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
