import { cn } from "@/lib/utils";
import { EDUCATIONS } from "./data";
import { EducationTimeline } from "./experience-timeline";

interface EducationSectionProps {
  className?: string;
}

const SECTION_TITLE =
  "text-my-ink font-heading text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]";

/**
 * Education follows Experience as its own top-level section, outside the work
 * timeline rail, with the shared heading scale and a stable anchor.
 */
export function EducationSection({ className }: EducationSectionProps) {
  return (
    <section
      id="education-section"
      aria-labelledby="education-title"
      className={cn("w-full scroll-mt-20", className)}
    >
      <div className="border-my-ink border-b pb-3">
        <h2
          id="education-title"
          className={SECTION_TITLE}
        >
          Education
        </h2>
      </div>
      <EducationTimeline
        entries={EDUCATIONS}
        className="mt-3.5"
      />
    </section>
  );
}
