import { cn } from "@/lib/utils";
import Link from "next/link";
import { ExternalLinkIcon } from "lucide-react";

interface ProjectLinksProps {
  liveUrl?: string;
  sourceCodeUrl?: string;
  /** Featured panel links sit on a tinted surface and inherit its ink. */
  inverted?: boolean;
  className?: string;
}

/**
 * Live and source links for one project. Both keep the published URLs, open
 * in a new tab, and stay reachable from the featured panel or a compact row.
 */
export function ProjectLinks({
  liveUrl,
  sourceCodeUrl,
  inverted = false,
  className,
}: ProjectLinksProps) {
  const linkClass = cn(
    "focus-visible:outline-my-focus inline-flex min-h-11 items-center text-[0.8rem] font-[740] underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 sm:min-h-[34px]",
    "text-my-ink",
    inverted && "text-my-work-ink",
  );

  return (
    <div className={cn("flex flex-wrap gap-x-[15px]", className)}>
      {liveUrl && (
        <Link
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <ExternalLinkIcon
            aria-hidden="true"
            size={14}
            className="mr-1.5"
          />
          View Live
        </Link>
      )}
      {sourceCodeUrl && (
        <Link
          href={sourceCodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Source Code
        </Link>
      )}
    </div>
  );
}
