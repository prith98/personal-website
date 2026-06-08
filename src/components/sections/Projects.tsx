import { content, type Project } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { github, demo } = project.links;
  const hasLinks = Boolean(github || demo);

  return (
    <Reveal as="article" delay={index * 80}>
      <div className="group relative rounded-2xl border border-rule bg-card/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_-24px_rgba(31,27,22,0.45)] sm:p-7">
        <span
          aria-hidden
          className="absolute right-6 top-6 font-mono text-xs text-muted/50 tabular-nums"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <header className="pr-10">
          <h3 className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">
            {project.tagline}
          </p>
        </header>

        <p className="mt-4 leading-relaxed text-foreground/80">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-rule bg-background/50 px-2.5 py-0.5 font-mono text-[0.7rem] text-muted"
            >
              {t}
            </li>
          ))}
        </ul>

        {hasLinks ? (
          <div className="mt-6 flex gap-x-5 text-sm">
            {demo ? (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-medium"
              >
                Live demo ↗
              </a>
            ) : null}
            {github ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-medium"
              >
                Source ↗
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section className="py-16 sm:py-20">
      <SectionHeading id="projects" label="Projects" number="02" />
      <div className="grid gap-4 sm:gap-5">
        {content.projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
