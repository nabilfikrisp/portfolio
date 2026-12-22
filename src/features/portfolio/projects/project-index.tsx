"use client";

import {
  startTransition,
  useLayoutEffect,
  useRef,
  useState,
  ViewTransition,
} from "react";
import { DEFAULT_FEATURED_PROJECT_ID, PROJECTS } from "./data";
import { FeaturedProject, ProjectRow } from "./project-items";
import type { Project } from "./types";

const FEATURED_PANEL_ID = "project-featured";

/**
 * React animates a `<ViewTransition>` only when the runtime can start a real
 * `document.startViewTransition({ update })` and the visitor has not asked for
 * reduced motion. In every other case the selection must land immediately,
 * so the update runs outside a Transition (which React commits at once).
 */
function canAnimateProjectSwap(): boolean {
  if (typeof document === "undefined") return false;
  if (typeof document.startViewTransition !== "function") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface ProjectIndexProps {
  projects?: readonly Project[];
  initialProjectId?: string;
}

/**
 * Interactive project index. The selected project renders in the featured
 * panel and every other project is a compact row whose Feature button swaps
 * it into the panel without changing the URL.
 *
 * Each project title keeps one stable view-transition name whether it is in
 * the panel or a row, so promoting a project moves the two affected titles
 * between the panel and the list instead of fading the whole page.
 */
export function ProjectIndex({
  projects = PROJECTS,
  initialProjectId = DEFAULT_FEATURED_PROJECT_ID,
}: ProjectIndexProps) {
  const [featuredId, setFeaturedId] = useState(initialProjectId);
  const movedByVisitor = useRef(false);
  const panelHeadingRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const featured = projects.find((p) => p.id === featuredId) ?? projects[0];
  const rows = projects.filter((p) => p.id !== featured.id);

  // After a promoted panel commits, keep keyboard focus on the project the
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

  function selectProject(projectId: string) {
    if (projectId === featured.id) return;
    movedByVisitor.current = true;

    if (canAnimateProjectSwap()) {
      startTransition(() => setFeaturedId(projectId));
    } else {
      setFeaturedId(projectId);
    }
  }

  return (
    <div className="flex flex-col">
      <section
        id={FEATURED_PANEL_ID}
        ref={panelRef}
        aria-label="Featured project"
      >
        <ViewTransition
          name="project-panel"
          update="project-panel-morph"
          default="none"
        >
          <FeaturedProject
            project={featured}
            headingRef={panelHeadingRef}
          />
        </ViewTransition>
      </section>

      <div className="project-index">
        {rows.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            onSelect={selectProject}
          />
        ))}
      </div>
    </div>
  );
}
