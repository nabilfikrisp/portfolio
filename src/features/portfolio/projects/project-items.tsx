import type { Project } from "./types";
import { ViewTransition } from "react";
import { ProjectDetails } from "./project-details";
import { ProjectLinks } from "./project-links";
import { formatProjectStack } from "./format-stack";

/** Shared view-transition names for one project, in the panel or a row. */
function projectTitleTransitionName(projectId: string): string {
  return `project-title-${projectId}`;
}

function projectSurfaceTransitionName(projectId: string): string {
  return `project-surface-${projectId}`;
}

/**
 * One visible surface per project. Keying the transition by project id makes
 * React treat the old and new project surfaces as separate participants, so a
 * promoted row and the panel can pair under the same name and morph.
 */
function ProjectSurface({
  projectId,
  className,
}: {
  projectId: string;
  className: string;
}) {
  return (
    <ViewTransition
      key={projectId}
      name={projectSurfaceTransitionName(projectId)}
      share="project-surface-morph"
      enter="none"
      exit="none"
      default="none"
    >
      <div aria-hidden="true" className={className} />
    </ViewTransition>
  );
}

interface FeaturedProjectProps {
  project: Project;
  /** Focus target used after a visitor promotes this project into the panel. */
  headingRef?: React.Ref<HTMLHeadingElement>;
}

/**
 * The selected project panel. Each project has its own keyed surface, so a
 * swap morphs the selected row's surface up into this panel and the previous
 * panel's surface back into the list.
 */
export function FeaturedProject({ project, headingRef }: FeaturedProjectProps) {
  const stack = formatProjectStack(project.skills);

  return (
    <article
      aria-labelledby={`featured-project-${project.id}`}
      className="project-feature text-my-work-ink relative isolate grid grid-cols-1 overflow-hidden rounded-none rounded-ee-[clamp(16px,3vw,27px)] sm:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
    >
      <ProjectSurface
        projectId={project.id}
        className="project-surface bg-my-work absolute inset-0 -z-10"
      />

      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt={`${project.title} screenshot`}
          title={project.title}
          width={960}
          height={540}
          className="project-photo aspect-[2.9/1] w-full object-cover object-top sm:h-full sm:min-h-36.5"
        />
      )}

      <div className="project-feature-copy p-3 sm:p-[clamp(12px,2vw,24px)]">
        <ViewTransition
          key={project.id}
          name={projectTitleTransitionName(project.id)}
          share="project-title-morph"
          enter="none"
          exit="none"
          default="none"
        >
          <h3
            ref={headingRef}
            id={`featured-project-${project.id}`}
            tabIndex={-1}
            className="font-heading text-[clamp(27px,4.1vw,48px)] leading-[0.99] font-[660] tracking-[-0.03em] focus-visible:outline-my-focus focus-visible:outline-3 focus-visible:outline-offset-3"
          >
            {project.title}
          </h3>
        </ViewTransition>
        <p className="mt-1.5">{project.description}</p>
        <ProjectLinks
          liveUrl={project.liveUrl}
          sourceCodeUrl={project.sourceCodeUrl}
          inverted
          className="mt-1"
        />
        <div className="mt-0.5">
          <ProjectDetails
            projectTitle={project.title}
            stack={stack}
            titleNote={project.titleNote}
            subtitle={project.subtitle}
            inverted
          />
        </div>
      </div>
    </article>
  );
}

interface ProjectRowProps {
  project: Project;
  onSelect: (projectId: string) => void;
}

/** A compact project entry that can be promoted into the featured panel. */
export function ProjectRow({ project, onSelect }: ProjectRowProps) {
  const rowId = `project-row-${project.id}`;

  return (
    <article
      aria-labelledby={rowId}
      data-project-row={project.id}
      className="project-row border-my-rule relative isolate border-b py-2.5 pb-1.5 sm:py-3 sm:pb-2.5"
    >
      <ProjectSurface
        projectId={project.id}
        className="project-surface bg-my-work/20 absolute inset-0 -z-10"
      />

      <div className="flex items-baseline justify-between gap-4">
        <ViewTransition
          key={project.id}
          name={projectTitleTransitionName(project.id)}
          share="project-title-morph"
          enter="none"
          exit="none"
          default="none"
        >
          <h3
            id={rowId}
            className="font-heading text-[clamp(22px,3vw,32px)] leading-[1.08] font-[655] tracking-[-0.028em]"
          >
            {project.title}
          </h3>
        </ViewTransition>
        <button
          type="button"
          aria-label={`Feature ${project.title}`}
          onClick={() => onSelect(project.id)}
          className="focus-visible:outline-my-focus text-my-ink inline-flex min-h-11 shrink-0 items-center rounded-none px-1 text-[0.8rem] font-[740] underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 sm:min-h-[34px]"
        >
          Feature
        </button>
      </div>
      <p className="text-my-ink mt-0.5 text-[0.9rem]">{project.description}</p>

      <div className="flex flex-wrap items-center gap-x-1">
        <ProjectLinks
          liveUrl={project.liveUrl}
          sourceCodeUrl={project.sourceCodeUrl}
        />
        <ProjectDetails
          projectTitle={project.title}
          stack={formatProjectStack(project.skills)}
          titleNote={project.titleNote}
          subtitle={project.subtitle}
          imageUrl={project.imageUrl}
        />
      </div>
    </article>
  );
}
