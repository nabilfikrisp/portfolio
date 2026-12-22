import { cn } from "@/lib/utils";
import { EDUCATIONS, WORKS } from "./data";
import { ExperienceTabs } from "./experience-tabs";
import { ExperienceTimeline } from "./experience-timeline";

interface ExperienceSectionProps {
  className?: string;
}

export function ExperienceSection({ className }: ExperienceSectionProps) {
  return (
    <section
      id="experience-section"
      className={cn("max-width-app w-full space-y-4", className)}
    >
      <h2 className="text-my-headline text-3xl font-semibold">Experience</h2>
      <ExperienceTabs
        workList={
          <ExperienceTimeline
            entries={WORKS}
            className="motion-safe:animate-spring-left"
          />
        }
        educationList={
          <ExperienceTimeline
            entries={EDUCATIONS}
            className="motion-safe:animate-spring-right"
          />
        }
      />
    </section>
  );
}
