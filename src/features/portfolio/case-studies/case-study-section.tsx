import { cn } from "@/lib/utils";
import { PortfolioFrameMotion } from "../portfolio-frame-motion";
import { CaseStudyItem } from "./case-study-item";
import { CASE_STUDIES } from "./data";

interface CaseStudySectionProps {
  className?: string;
}

export function CaseStudySection({ className }: CaseStudySectionProps) {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className={cn("border-my-ink mt-10 border-t-2 pt-3.5", className)}
    >
      <h2
        id="case-studies-title"
        className="font-heading text-my-ink mb-6 text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]"
      >
        Case Studies
      </h2>

      <PortfolioFrameMotion>
        {CASE_STUDIES.map((caseStudy, index) => (
          <CaseStudyItem
            key={caseStudy.id}
            caseStudy={caseStudy}
            openByDefault={index === 0}
          />
        ))}
      </PortfolioFrameMotion>
    </section>
  );
}
