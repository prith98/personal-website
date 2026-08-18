import { content, type Project } from "@/lib/content";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Action } from "@/components/ui/Action";
import { TagList } from "@/components/ui/Tag";

function ProjectCard({ project }: { project: Project }) {
  const { github, demo } = project.links;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-panel transition duration-200 hover:-translate-y-0.5 hover:border-ink-3/40 hover:shadow-raised sm:p-7">
      <header>
        <h3 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
          {project.name}
        </h3>
        <p className="label mt-1.5">{project.tagline}</p>
      </header>

      <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">
        {project.description}
      </p>

      <TagList items={project.tech} className="mt-5 mb-6" />

      {/* mt-auto pins the footer to the card's floor, so two cards of very
          different lengths still line their links up. */}
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-2 pt-5">
        {project.caseStudy ? (
          <Action
            href={`/work/${project.caseStudy}`}
            variant="quiet"
            className="text-[0.875rem]"
          >
            Case study
          </Action>
        ) : null}
        {demo ? (
          <Action href={demo} variant="quiet" className="text-[0.875rem]">
            Live demo
          </Action>
        ) : null}
        {github ? (
          <Action href={github} variant="quiet" className="text-[0.875rem]">
            Source
          </Action>
        ) : null}
      </div>
    </div>
  );
}

export function Projects() {
  if (content.projects.length === 0) return null;

  return (
    <Section
      id="projects"
      label="Side projects"
      title="Things I built to answer a question."
      lede="Both are live. Both exist because I wanted to know whether an idea held up once it had to run."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {content.projects.map((p, i) => (
          <Reveal as="article" key={p.name} delay={i * 70} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
