import { cn } from "@/lib/utils";

interface ProjectDetailsProps {
  projectTitle: string;
  /** Stack line, thesis note, and year shown when the disclosure opens. */
  stack: string;
  titleNote?: string;
  subtitle?: string;
  imageUrl?: string;
  /** Featured panel details sit on a tinted surface and inherit its ink. */
  inverted?: boolean;
}

/**
 * Native disclosure so stack and screenshot details are present in the static
 * HTML and remain keyboard-operable without JavaScript.
 */
export function ProjectDetails({
  projectTitle,
  stack,
  titleNote,
  subtitle,
  imageUrl,
  inverted = false,
}: ProjectDetailsProps) {
  return (
    <details
      className={cn("inline", "text-my-subtle", inverted && "text-my-work-ink")}
    >
      <summary
        className={cn(
          "focus-visible:outline-my-focus ms-[13px] inline-flex min-h-11 cursor-pointer list-none items-center text-[0.8rem] font-[740] underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 sm:min-h-[34px] [&::-webkit-details-marker]:hidden",
          "text-my-subtle",
          inverted && "text-my-work-ink",
        )}
      >
        Project details
      </summary>
      <div className="pt-[5px]">
        {titleNote && <p className="mt-0">{titleNote}</p>}
        {subtitle && <p className="mt-0">{subtitle}</p>}
        <p className="mt-0">{stack}</p>
        {imageUrl && (
          <img
            src={imageUrl}
            alt={`${projectTitle} screenshot`}
            title={projectTitle}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="mt-2 h-auto max-w-full rounded-none rounded-ee-lg"
          />
        )}
      </div>
    </details>
  );
}
