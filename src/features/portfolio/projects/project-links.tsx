import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";

interface ProjectLinksProps {
  liveUrl?: string;
  sourceCodeUrl?: string;
}

export function ProjectLinks({ liveUrl, sourceCodeUrl }: ProjectLinksProps) {
  const linkClass =
    "focus-visible:outline-my-focus inline-flex min-h-11 items-center text-[0.8rem] font-[740] underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 sm:min-h-8.5";

  return (
    <div className="flex flex-wrap gap-x-3.75">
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
