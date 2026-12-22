import { cn } from "@/lib/utils";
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
      groupName="portfolio-projects"
      openByDefault={openByDefault}
      overview={
        <>
          <p className="mt-1.5 text-[0.9rem]">{project.description}</p>
          <ProjectLinks
            liveUrl={project.liveUrl}
            sourceCodeUrl={project.sourceCodeUrl}
          />
        </>
      }
    >
      <div
        className={cn(
          "border-my-work-rule grid gap-3 border-t py-3 sm:gap-5",
          project.imageUrl && "sm:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]",
        )}
      >
        {project.imageUrl && (
          <img
            src={project.imageUrl}
            alt={`${project.title} screenshot`}
            title={project.title}
            width={960}
            height={540}
            loading="lazy"
            className="aspect-[2.9/1] w-full object-cover object-top sm:h-full sm:min-h-36.5"
          />
        )}
        <div>
          {project.titleNote && <p>{project.titleNote}</p>}
          {project.subtitle && <p>{project.subtitle}</p>}
          <p>{formatProjectStack(project.skills)}</p>
        </div>
      </div>
    </PortfolioItem>
  );
}
