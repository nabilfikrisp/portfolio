import { cn } from "@/lib/utils";
import { EDUCATIONS, WORKS } from "./data";
import { ExperienceTabs } from "./experience-tabs";
import { EducationTimeline, ExperienceTimeline } from "./experience-timeline";

interface ExperienceSectionProps {
  className?: string;
}

export function ExperienceSection({ className }: ExperienceSectionProps) {
  return (
    <section
      id="experience-section"
      aria-labelledby="experience-title"
      className={cn("w-full", className)}
    >
      <ExperienceTabs
        heading={
          <h2
            id="experience-title"
            className="text-my-ink font-heading text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]"
          >
            Experience
          </h2>
        }
        workList={<ExperienceTimeline entries={WORKS} />}
        educationList={<EducationTimeline entries={EDUCATIONS} />}
      />
    </section>
  );
}
