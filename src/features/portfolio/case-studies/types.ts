export interface CaseStudyResult {
  /** Large figure that anchors the result panel. */
  figure: string;
  /** Sentence that gives the figure its context. */
  detail: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  problem: string;
  solution: string;
  result: CaseStudyResult;
}
