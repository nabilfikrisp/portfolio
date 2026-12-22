import { cn } from "@/lib/utils";
import type { EducationHistory, WorkExperience } from "./types";
import { WorkEntry } from "./work-entry";

interface ExperienceTimelineProps {
  entries: readonly WorkExperience[];
  className?: string;
}

export function ExperienceTimeline({
  entries,
  className,
}: ExperienceTimelineProps) {
  return (
    <div
      className={cn(
        "border-my-work-rule ms-1 flex flex-col gap-4 border-s ps-3.5",
        className,
      )}
    >
      {entries.map((entry) => (
        <WorkEntry
          key={entry.id}
          work={entry}
        />
      ))}
    </div>
  );
}

export function EducationTimeline({
  entries,
  className,
}: {
  entries: readonly EducationHistory[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-my-work-rule ms-1 flex flex-col gap-4 border-s ps-3.5",
        className,
      )}
    >
      {entries.map((entry) => (
        <article
          key={`${entry.institute}-${entry.date}`}
          className="border-my-rule border-b pb-4 last:border-b-0"
        >
          <h3 className="font-heading text-[clamp(24px,3.2vw,40px)] leading-[1.08] font-[560] tracking-[-0.035em] text-balance">
            {entry.title}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="flex items-center gap-2.5">
              <img
                src={entry.imageUrl}
                alt={`${entry.institute} logo`}
                title={entry.institute}
                width={44}
                height={44}
                className="h-11 w-11 rounded-none rounded-ee-lg bg-white object-scale-down p-1"
              />
              <span className="font-bold">{entry.institute}</span>
            </div>
            <span className="text-my-subtle ms-auto text-[0.84rem] font-bold tabular-nums">
              {entry.date}
            </span>
          </div>
          {entry.detail && (
            <p className="text-my-subtle mt-2 text-[0.875rem] font-semibold">
              {entry.detail}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
