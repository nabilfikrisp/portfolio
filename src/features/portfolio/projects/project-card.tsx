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
    <div className="border-my-accent-green group/card overflow-hidden rounded-lg border shadow-md">
      <div
        className={cn(
          "from-my-accent-green to-my-accent-orange border-b-my-accent-green flex aspect-video w-full items-center justify-center border-b bg-gradient-to-br",
          "transition-all duration-500 motion-safe:group-hover/card:scale-105",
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

      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-xl leading-[24px] font-semibold capitalize">
          {project.title}
        </h3>
        <p className="text-my-paragraph-secondary text-sm">
          {project.description}
        </p>

        <div className="group/skills mb-2 flex flex-wrap gap-0 transition-all duration-500 motion-safe:hover:gap-2">
          {project.skills.map((skillSlug) => (
            <span
              key={`${skillSlug}-icon`}
              className={cn(
                "bg-my-background -ml-2 flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border p-1 shadow-sm",
                "first:ml-0",
                "motion-safe:group-hover/skills:ml-0",
                "transition-all duration-500",
                "dark:bg-my-paragraph-secondary dark:border-transparent",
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
              className="duration-500 motion-safe:hover:-rotate-2"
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
              className="duration-500 motion-safe:hover:-rotate-2"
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
