import { content, type Project } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";

function ProjectCard({ project }: { project: Project }) {
  const { github, demo } = project.links;
  const hasLinks = Boolean(github || demo);

  return (
    <article className="py-8 first:pt-0 last:pb-0 border-b border-rule last:border-b-0">
      <header className="flex flex-wrap items-baseline gap-x-3">
        <h3 className="font-serif text-2xl tracking-tight text-foreground">
          {project.name}
        </h3>
        <p className="text-sm text-muted">{project.tagline}</p>
      </header>

      <p className="mt-4 text-foreground/85 leading-relaxed">
        {project.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-1.5">
        {project.tech.map((t) => (
          <li
            key={t}
            className="text-xs font-mono text-muted px-2 py-0.5 rounded border border-rule"
          >
            {t}
          </li>
        ))}
      </ul>

      {hasLinks ? (
        <div className="mt-5 flex gap-x-5 text-sm">
          {demo ? (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
            >
              Live demo ↗
            </a>
          ) : null}
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
            >
              Source ↗
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export function Projects() {
  return (
    <section className="py-20 border-t border-rule">
      <SectionHeading id="projects" label="Projects" />
      <div>
        {content.projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  );
}
