"use client";

import { startTransition, useLayoutEffect, useRef, useState } from "react";
import { CaseStudyPanel, CaseStudyRow } from "./case-study-items";
import { CASE_STUDIES, DEFAULT_CASE_STUDY_ID } from "./data";
import type { CaseStudy } from "./types";

const FEATURED_PANEL_ID = "case-study-featured";

/**
 * React animates a `<ViewTransition>` only when the runtime can start a real
 * `document.startViewTransition({ update })` and the visitor has not asked for
 * reduced motion. In every other case the selection must land immediately,
 * so the update runs outside a Transition (which React commits at once).
 */
function canAnimateCaseStudySwap(): boolean {
  if (typeof document === "undefined") return false;
  if (typeof document.startViewTransition !== "function") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface CaseStudyIndexProps {
  caseStudies?: readonly CaseStudy[];
  initialCaseStudyId?: string;
}

/**
 * Interactive case-study index. One case shows its complete Problem,
 * Solution, and Result panel, while every other case is a compact row whose
 * Case details control swaps it into the panel without changing the URL.
 *
 * The title keeps a stable view-transition name whether it is in the panel or
 * a row, so promoting a case moves its title into place and returns the
 * previous case's title to the list.
 */
export function CaseStudyIndex({
  caseStudies = CASE_STUDIES,
  initialCaseStudyId = DEFAULT_CASE_STUDY_ID,
}: CaseStudyIndexProps) {
  const [featuredId, setFeaturedId] = useState(initialCaseStudyId);
  const movedByVisitor = useRef(false);
  const panelHeadingRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const featured =
    caseStudies.find((caseStudy) => caseStudy.id === featuredId) ??
    caseStudies[0];
  const rows = caseStudies.filter((caseStudy) => caseStudy.id !== featured.id);

  // After a promoted panel commits, keep keyboard focus on the case the
  // visitor chose and bring the panel into view if it is off screen.
  useLayoutEffect(() => {
    if (!movedByVisitor.current) return;

    panelHeadingRef.current?.focus({ preventScroll: true });

    const panel = panelRef.current;
    if (!panel) return;
    const headerBottom =
      document
        .querySelector<HTMLElement>("[data-site-header]")
        ?.getBoundingClientRect().bottom ?? 0;
    const visibleTop = Math.max(headerBottom, 0) + 12;
    const rect = panel.getBoundingClientRect();
    if (rect.top < visibleTop || rect.bottom > window.innerHeight) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + rect.top - visibleTop),
        behavior: "instant",
      });
    }
  }, [featuredId]);

  function selectCaseStudy(caseStudyId: string) {
    if (caseStudyId === featured.id) return;
    movedByVisitor.current = true;

    if (canAnimateCaseStudySwap()) {
      startTransition(() => setFeaturedId(caseStudyId));
    } else {
      setFeaturedId(caseStudyId);
    }
  }

  return (
    <div className="flex flex-col">
      <section
        id={FEATURED_PANEL_ID}
        ref={panelRef}
        aria-label="Featured case study"
      >
        <CaseStudyPanel
          caseStudy={featured}
          headingRef={panelHeadingRef}
        />
      </section>

      <div>
        {rows.map((caseStudy) => (
          <CaseStudyRow
            key={caseStudy.id}
            caseStudy={caseStudy}
            onSelect={selectCaseStudy}
          />
        ))}
      </div>
    </div>
  );
}
