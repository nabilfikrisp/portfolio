import { ViewTransition } from "react";
import type { CaseStudy } from "./types";

/** The shared title name for one case, whether it is in the panel or a row. */
function caseStudyTitleTransitionName(caseStudyId: string): string {
  return `case-study-title-${caseStudyId}`;
}

interface CaseStudyTitleProps {
  caseStudy: CaseStudy;
  id: string;
  headingRef?: React.Ref<HTMLHeadingElement>;
  className: string;
  tabIndex?: number;
}

/**
 * The title stays one shared element as a case moves between the panel and
 * the compact list. Keying it by case id keeps the old and new titles paired
 * with their counterparts under the same view-transition name.
 */
function CaseStudyTitle({
  caseStudy,
  id,
  headingRef,
  className,
  tabIndex,
}: CaseStudyTitleProps) {
  return (
    <ViewTransition
      key={caseStudy.id}
      name={caseStudyTitleTransitionName(caseStudy.id)}
      share="case-study-title-morph"
      enter="none"
      exit="none"
      default="none"
    >
      <h3
        ref={headingRef}
        id={id}
        tabIndex={tabIndex}
        className={className}
      >
        {caseStudy.title}
      </h3>
    </ViewTransition>
  );
}

interface CaseStudyPanelProps {
  caseStudy: CaseStudy;
  /** Focus target used after a visitor promotes this case into the panel. */
  headingRef?: React.Ref<HTMLHeadingElement>;
}

/** The selected case with its complete Problem, Solution, and Result. */
export function CaseStudyPanel({ caseStudy, headingRef }: CaseStudyPanelProps) {
  return (
    <article aria-labelledby={`case-study-panel-${caseStudy.id}`}>
      <CaseStudyTitle
        caseStudy={caseStudy}
        id={`case-study-panel-${caseStudy.id}`}
        headingRef={headingRef}
        tabIndex={-1}
        className="font-heading text-my-ink focus-visible:outline-my-focus mb-4 text-[clamp(30px,4.3vw,53px)] leading-[1.08] font-[560] tracking-[-0.035em] text-balance focus-visible:outline-3 focus-visible:outline-offset-3"
      />
      <dl>
        <div className="border-my-rule border-t py-3">
          <dt className="text-my-ink text-[0.9rem] font-[760]">Problem</dt>
          <dd className="text-my-ink mt-1 max-w-[62ch]">{caseStudy.problem}</dd>
        </div>
        <div className="border-my-rule border-t py-3">
          <dt className="text-my-ink text-[0.9rem] font-[760]">Solution</dt>
          <dd className="text-my-ink mt-1 max-w-[62ch]">
            {caseStudy.solution}
          </dd>
        </div>
        <div className="bg-my-work text-my-work-ink mt-2 rounded-ee-[clamp(20px,4vw,32px)] p-4 sm:p-7">
          <dt className="text-[0.9rem] font-[760]">Result</dt>
          <dd className="mt-1 max-w-[62ch]">
            <strong className="font-heading mt-1 mb-0.5 block text-[clamp(38px,6vw,74px)] leading-[1.03] font-[570] tracking-[-0.039em]">
              {caseStudy.result.figure}
            </strong>{" "}
            {caseStudy.result.detail}
          </dd>
        </div>
      </dl>
    </article>
  );
}

interface CaseStudyRowProps {
  caseStudy: CaseStudy;
  onSelect: (caseStudyId: string) => void;
}

/**
 * A compact case entry whose Case details control promotes it into the panel
 * and returns the previous case to the list.
 */
export function CaseStudyRow({ caseStudy, onSelect }: CaseStudyRowProps) {
  const rowId = `case-study-row-${caseStudy.id}`;

  return (
    <article
      aria-labelledby={rowId}
      data-case-study-row={caseStudy.id}
      className="border-my-rule border-b py-3"
    >
      <div className="flex items-baseline justify-between gap-4">
        <CaseStudyTitle
          caseStudy={caseStudy}
          id={rowId}
          className="font-heading text-my-ink text-[clamp(22px,3vw,32px)] leading-[1.08] font-[655] tracking-[-0.028em] text-balance"
        />
        <button
          type="button"
          aria-label={`Case details for ${caseStudy.title}`}
          onClick={() => onSelect(caseStudy.id)}
          className="focus-visible:outline-my-focus text-my-ink inline-flex min-h-11 shrink-0 items-center rounded-none px-1 text-[0.8rem] font-[740] underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 sm:min-h-[34px]"
        >
          Case details
        </button>
      </div>
    </article>
  );
}
