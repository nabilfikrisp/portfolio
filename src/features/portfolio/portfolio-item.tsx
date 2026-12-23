"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { usePortfolioSelection } from "./portfolio-frame-motion";

interface PortfolioItemProps {
  titleId: string;
  title: string;
  detailsLabel: string;
  openByDefault: boolean;
  overview?: ReactNode;
  actions?: ReactNode;
  layout?: "project" | "case-study";
  children: ReactNode;
}

export function PortfolioItem({
  titleId,
  title,
  detailsLabel,
  openByDefault,
  overview,
  actions,
  layout = "case-study",
  children,
}: PortfolioItemProps) {
  const { activeId, select } = usePortfolioSelection();
  const open = activeId === null ? openByDefault : activeId === titleId;
  const project = layout === "project";
  const panelId = `${titleId}-details`;

  return (
    <article
      aria-labelledby={titleId}
      data-open={open}
      className={cn(
        "border-my-rule text-my-ink relative border-b",
        open && "text-my-work-ink border-transparent",
        project ? "portfolio-project" : "px-3 py-3 sm:px-5 sm:py-4",
      )}
    >
      <div
        aria-hidden="true"
        data-portfolio-frame=""
        hidden={!open}
        className="bg-my-work pointer-events-none absolute inset-0 -z-10 origin-top rounded-ee-[clamp(16px,3vw,27px)]"
      />
      <div
        className={cn(
          project &&
            open &&
            "overflow-hidden rounded-ee-[clamp(16px,3vw,27px)]",
        )}
      >
        <div
          className={cn(project && "px-3 pt-3 pb-3 sm:px-5 sm:pt-4 sm:pb-4")}
        >
          <h3
            id={titleId}
            className="font-heading text-[clamp(22px,3vw,32px)] leading-[1.08] font-[655] tracking-[-0.028em] text-balance"
          >
            {title}
          </h3>
          {overview}
          <div className="flex flex-wrap items-center gap-x-3.75">
            {actions}
            <button
              type="button"
              aria-label={`${detailsLabel} for ${title}`}
              aria-expanded={open}
              aria-controls={panelId}
              aria-disabled={open}
              onClick={() => {
                if (!open) select(titleId);
              }}
              className="focus-visible:outline-my-focus inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-bold underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-4"
            >
              {detailsLabel}
              <ChevronDown
                aria-hidden="true"
                size={16}
                className={cn(open && "rotate-180")}
              />
            </button>
          </div>
        </div>
        <div
          id={panelId}
          inert={!open}
          aria-hidden={!open}
          className="portfolio-disclosure"
          data-open={open}
        >
          <div className="min-h-0 overflow-hidden">{children}</div>
        </div>
      </div>
    </article>
  );
}
