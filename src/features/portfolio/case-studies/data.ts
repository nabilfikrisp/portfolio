import type { CaseStudy } from "./types";

/** The case shown in the panel before the visitor picks another. */
export const DEFAULT_CASE_STUDY_ID = "toeps-certificates";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "toeps-certificates",
    title: "Automating certificates on toeps.id",
    problem: "Generating certificates took manual work.",
    solution:
      "I automated certificate generation and made the PDFs available instantly.",
    result: {
      figure: "2+ hours",
      detail: "of manual work saved daily.",
    },
  },
  {
    id: "btn-baas",
    title: "Resolving Bank BTN's BaaS integration defects",
    problem: "Unresolved frontend and backend defects kept surfacing in SIT.",
    solution:
      "I fixed frontend and backend defects and worked with four teams on service integration and testing.",
    result: {
      figure: "~300 defects",
      detail: "resolved, about 60% of the SIT backlog.",
    },
  },
  {
    id: "twostrap-checkout",
    title: "Building the Twostrap.id checkout",
    problem: "Twostrap.id needed search-friendly pages and a secure checkout.",
    solution:
      "I led the Next.js frontend, server-rendering search-facing pages and handling checkout client-side with HttpOnly cookie auth.",
    result: {
      figure: "1,000+ transactions",
      detail: "and 1,300+ users.",
    },
  },
  {
    id: "dicoding-mentoring",
    title: "Personalizing mentoring at Dicoding",
    problem: "I felt the mentoring activities could be more engaging for students.",
    solution:
      "I personalized mentoring and tailored my feedback to what each student needed.",
    result: {
      figure: "4.8/5",
      detail:
        "average student satisfaction. I mentored 23 students, was named Best Mentor for two consecutive months, and supported three students who earned Best Capstone Project awards.",
    },
  },
];
