import { PortfolioItem } from "../portfolio-item";
import { formatProjectStack } from "./format-stack";
import { ProjectLinks } from "./project-links";
import type { Project } from "./types";

interface ProjectItemProps {
  project: Project;
  openByDefault: boolean;
}

export function ProjectItem({ project, openByDefault }: ProjectItemProps) {
  return (
    <PortfolioItem
      titleId={`project-${project.id}`}
      title={project.title}
      detailsLabel="Project details"
      layout="project"
      openByDefault={openByDefault}
      overview={<p className="mt-1.5 text-[0.9rem]">{project.description}</p>}
      actions={
        <ProjectLinks
          liveUrl={project.liveUrl}
          sourceCodeUrl={project.sourceCodeUrl}
        />
      }
    >
      <div className="px-3 pb-4 sm:px-5 sm:pb-5">
        <ul
          aria-label="Tech stack"
          className="text-my-work-ink flex list-none flex-wrap gap-x-6 gap-y-1 dark:text-[#b5d8d1]"
        >
          {formatProjectStack(project.skills).map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        {project.titleNote && <p className="mt-3">{project.titleNote}</p>}
        {project.subtitle && <p>{project.subtitle}</p>}
      </div>
      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt={`${project.title} screenshot`}
          title={project.title}
          width={960}
          height={540}
          loading="lazy"
          className="block aspect-4/3 w-full object-cover object-[22%_top] sm:aspect-29/10 sm:object-top"
        />
      )}
    </PortfolioItem>
  );
}
