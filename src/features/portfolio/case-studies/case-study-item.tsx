import { PortfolioItem } from "../portfolio-item";
import type { CaseStudy } from "./types";

interface CaseStudyItemProps {
  caseStudy: CaseStudy;
  openByDefault: boolean;
}

export function CaseStudyItem({
  caseStudy,
  openByDefault,
}: CaseStudyItemProps) {
  return (
    <PortfolioItem
      titleId={`case-study-${caseStudy.id}`}
      title={caseStudy.title}
      detailsLabel="Case details"
      groupName="portfolio-case-studies"
      openByDefault={openByDefault}
    >
      <dl>
        <div className="border-my-work-rule border-t py-3">
          <dt className="text-[0.9rem] font-[760]">Problem</dt>
          <dd className="mt-1 max-w-[62ch]">{caseStudy.problem}</dd>
        </div>
        <div className="border-my-work-rule border-t py-3">
          <dt className="text-[0.9rem] font-[760]">Solution</dt>
          <dd className="mt-1 max-w-[62ch]">{caseStudy.solution}</dd>
        </div>
        <div className="border-my-work-rule border-t py-4">
          <dt className="text-[0.9rem] font-[760]">Result</dt>
          <dd className="mt-1 max-w-[62ch]">
            <strong className="font-heading mt-1 mb-0.5 block text-[clamp(38px,6vw,74px)] leading-[1.03] font-[570] tracking-[-0.039em]">
              {caseStudy.result.figure}
            </strong>{" "}
            {caseStudy.result.detail}
          </dd>
        </div>
      </dl>
    </PortfolioItem>
  );
}
