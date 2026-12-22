import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CodeIcon, ExternalLinkIcon } from "lucide-react";
import Link from "next/link";
import type { Project } from "./types";

const SKILLS_ICON_PATH = "/assets/icons/skills";
interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="border-my-rule group/card overflow-hidden rounded-none rounded-ee-2xl border">
      <div
        className={cn(
          "from-my-feature to-my-accent-green border-my-rule flex aspect-video w-full items-center justify-center border-b bg-gradient-to-br",
        )}
      >
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            title={project.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-lg font-medium text-white">{project.title}</div>
        )}
      </div>

      <div className="flex flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-my-ink text-xl leading-[24px] font-semibold capitalize">
            {project.title}
          </h3>
          {project.subtitle && (
            <span className="text-my-subtle text-[0.84rem] font-bold tabular-nums">
              {project.subtitle}
            </span>
          )}
        </div>
        {project.titleNote && (
          <p className="text-my-ink text-sm font-semibold">
            {project.titleNote}
          </p>
        )}
        <p className="text-my-subtle text-sm">{project.description}</p>

        <div className="group/skills mb-2 flex flex-wrap gap-0 transition-all duration-500 motion-safe:hover:gap-2">
          {project.skills.map((skillSlug) => (
            <span
              key={`${skillSlug}-icon`}
              className={cn(
                "border-my-rule bg-my-surface -ml-2 flex h-8 w-8 items-center justify-center overflow-hidden rounded-none rounded-ee-lg border p-1",
                "first:ml-0",
                "motion-safe:group-hover/skills:ml-0",
                "transition-all duration-500",
              )}
            >
              <img
                src={`${SKILLS_ICON_PATH}/${skillSlug}.svg`}
                alt={`${skillSlug}-icon`}
                title={skillSlug}
                className="h-full w-full rounded-sm"
              />
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {project.liveUrl && (
            <Button
              asChild
              variant="brand-green"
              className="rounded-none rounded-ee-xl"
            >
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLinkIcon size={16} />
                View Live
              </Link>
            </Button>
          )}
          {project.sourceCodeUrl && (
            <Button
              asChild
              variant="brand-orange"
              className="rounded-none rounded-ee-xl"
            >
              <Link
                href={project.sourceCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CodeIcon size={16} />
                Source Code
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
