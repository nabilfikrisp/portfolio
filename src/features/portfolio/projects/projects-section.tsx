import { Button } from "@/components/ui/button";
import { EXTERNAL_LINKS } from "@/config/links";
import { cn } from "@/lib/utils";
import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";
import { PROJECTS } from "./data";
import { ProjectCard } from "./project-card";

interface ProjectsSectionProps {
  className?: string;
}

export function ProjectsSection({ className }: ProjectsSectionProps) {
  return (
    <section
      id="projects-section"
      className={cn(
        "border-my-ink w-full space-y-4 border-t-2 pt-3.5",
        className,
      )}
    >
      <h2 className="font-heading text-my-ink mb-4 text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]">
        Projects
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>

      <div className="border-my-rule flex flex-col items-center justify-center space-y-2 rounded-none rounded-ee-xl border py-4">
        <div className="space-y-2 text-center">
          <h3 className="text-my-ink text-xl font-semibold">
            Check out my other projects on GitHub
          </h3>
        </div>
        <Button
          asChild
          variant="brand-green"
          className="rounded-none rounded-ee-xl"
        >
          <Link
            href={EXTERNAL_LINKS.GITHUB.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLinkIcon size={16} />
            View on GitHub
          </Link>
        </Button>
      </div>
    </section>
  );
}
