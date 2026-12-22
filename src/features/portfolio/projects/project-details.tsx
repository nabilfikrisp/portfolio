import { cn } from "@/lib/utils";

interface ProjectDetailsProps {
  /** Stack line shown under the project description. */
  stack: string;
  /** Optional year shown with the thesis note. */
  subtitle?: string;
  /** Optional formal reference title, such as the thesis title. */
  titleNote?: string;
  className?: string;
}

/**
 * Stack, thesis note, and year for the project in the featured panel. They
 * render directly, so the panel needs no disclosure to reveal them.
 */
export function ProjectDetails({
  stack,
  subtitle,
  titleNote,
  className,
}: ProjectDetailsProps) {
  return (
    <div className={cn("text-my-work-ink", className)}>
      {titleNote && <p className="mt-0">{titleNote}</p>}
      {subtitle && <p className="mt-0">{subtitle}</p>}
      <p className="mt-0">{stack}</p>
    </div>
  );
}
