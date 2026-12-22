import { cn } from "@/lib/utils";
import { ExperienceImage } from "./experience-image";
import type { EducationHistory, WorkExperience } from "./types";
import { WorkDetails } from "./work-details";

interface ExperienceTimelineProps {
  entries: readonly (WorkExperience | EducationHistory)[];
  className?: string;
}

export function ExperienceTimeline({
  entries,
  className,
}: ExperienceTimelineProps) {
  return (
    <div
      className={cn(
        "border-my-accent-green flex flex-col overflow-hidden rounded-lg border px-2 lg:px-5",
        className,
      )}
    >
      {entries.map((entry) => {
        const isWork = "company" in entry;
        const organization = isWork ? entry.company : entry.institute;
        return (
          <div
            className="group flex gap-5"
            key={`${organization}-${entry.date}`}
          >
            <ExperienceImage
              imageUrl={entry.imageUrl}
              name={organization}
              fallbackTitle={entry.title}
            />
            <div className="gap flex flex-1 flex-col py-2 group-first:pt-4 group-last:pb-4">
              <h2 className="text-my-accent-green text-xl font-semibold">
                {entry.title}
              </h2>
              <div className="text-my-paragraph flex flex-col font-medium lg:flex-row lg:gap-2">
                <TimelineLabel text={organization} />
                {isWork && (
                  <>
                    <span className="hidden lg:block">|</span>
                    <TimelineLabel text={entry.employmentType} />
                  </>
                )}
                <span className="hidden lg:block">|</span>
                <TimelineLabel text={entry.date} />
              </div>
              {isWork && <WorkDetails work={entry} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TimelineLabel({ text }: { text: string }) {
  return (
    <span>
      <span className="me-1 inline-block lg:hidden">-</span>
      {text}
    </span>
  );
}
