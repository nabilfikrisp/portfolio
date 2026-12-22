import { EXTERNAL_LINKS } from "@/config/links";
import { cn } from "@/lib/utils";
import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";
import { PortfolioFrameMotion } from "../portfolio-frame-motion";
import { PROJECTS } from "./data";
import { ProjectItem } from "./project-item";

interface ProjectsSectionProps {
  className?: string;
}

export function ProjectsSection({ className }: ProjectsSectionProps) {
  return (
    <section
      id="projects-section"
      aria-labelledby="projects-title"
      className={cn(
        "border-my-ink w-full scroll-mt-20 border-t pt-[11px]",
        className,
      )}
    >
      <h2
        id="projects-title"
        className="font-heading text-my-ink mb-3 text-[clamp(28px,4vw,49px)] leading-[1.01] font-[650] tracking-[-0.032em]"
      >
        Projects
      </h2>

      <PortfolioFrameMotion>
        {PROJECTS.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            openByDefault={index === 0}
          />
        ))}
      </PortfolioFrameMotion>

      <p className="text-my-ink mt-3 text-[0.875rem]">
        Check out my other projects on GitHub{" "}
        <Link
          href={EXTERNAL_LINKS.GITHUB.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-my-ink focus-visible:outline-my-focus ms-1.5 inline-flex min-h-11 items-center gap-1 font-[740] underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 sm:min-h-0"
        >
          View on GitHub
          <ExternalLinkIcon
            aria-hidden="true"
            size={14}
          />
        </Link>
      </p>
    </section>
  );
}
