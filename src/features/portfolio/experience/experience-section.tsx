import { cn } from "@/lib/utils";
import { EDUCATIONS, WORKS } from "./data";
import { EducationTimeline, ExperienceTimeline } from "./experience-timeline";

interface ExperienceSectionProps {
  className?: string;
}

const SECTION_TITLE =
  "text-my-ink font-heading text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]";

/**
 * Work and Education stack under one heading and share one outer timeline
 * rail. `education-section` stays as a stable anchor for the Education list.
 */
export function ExperienceSection({ className }: ExperienceSectionProps) {
  return (
    <section
      id="experience-section"
      aria-labelledby="experience-title"
      className={cn("w-full scroll-mt-20", className)}
    >
      <div className="border-my-ink border-b pb-3">
        <h2
          id="experience-title"
          className={SECTION_TITLE}
        >
          Experience
        </h2>
      </div>

      <div className="border-my-work-rule ms-1 mt-3.5 flex flex-col gap-6 border-s ps-3.5">
        <section aria-labelledby="work-title">
          <h3
            id="work-title"
            className={SECTION_TITLE}
          >
            Work
          </h3>
          <ExperienceTimeline
            entries={WORKS}
            className="mt-4"
          />
        </section>

        <section
          id="education-section"
          aria-labelledby="education-title"
          className="scroll-mt-20"
        >
          <h3
            id="education-title"
            className={SECTION_TITLE}
          >
            Education
          </h3>
          <EducationTimeline
            entries={EDUCATIONS}
            className="mt-4"
          />
        </section>
      </div>
    </section>
  );
}
