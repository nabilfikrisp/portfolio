import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

interface PortfolioItemProps {
  titleId: string;
  title: string;
  detailsLabel: string;
  groupName: string;
  openByDefault: boolean;
  overview?: ReactNode;
  children: ReactNode;
}

export function PortfolioItem({
  titleId,
  title,
  detailsLabel,
  groupName,
  openByDefault,
  overview,
  children,
}: PortfolioItemProps) {
  return (
    <article
      aria-labelledby={titleId}
      className="group/item border-my-rule text-my-ink has-open:text-my-work-ink relative border-b px-3 py-3 has-open:border-transparent sm:px-5 sm:py-4"
    >
      <div
        aria-hidden="true"
        data-portfolio-frame=""
        className="bg-my-work pointer-events-none absolute inset-0 -z-10 hidden origin-top rounded-ee-[clamp(16px,3vw,27px)] group-has-open/item:block"
      />
      <h3
        id={titleId}
        className="font-heading text-[clamp(22px,3vw,32px)] leading-[1.08] font-[655] tracking-[-0.028em] text-balance"
      >
        {title}
      </h3>
      {overview}

      <details
        name={groupName}
        open={openByDefault}
        className="group"
      >
        <summary
          aria-label={`${detailsLabel} for ${title}`}
          className="focus-visible:outline-my-focus inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-bold underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden"
        >
          {detailsLabel}
          <ChevronDown
            aria-hidden="true"
            size={16}
            className="group-open:rotate-180"
          />
        </summary>
        {children}
      </details>
    </article>
  );
}
