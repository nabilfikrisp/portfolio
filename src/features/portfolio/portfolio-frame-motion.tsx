"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface PortfolioSelection {
  activeId: string | null;
  select: (id: string) => void;
}

const PortfolioSelectionContext = createContext<PortfolioSelection | null>(
  null,
);

export function usePortfolioSelection(): PortfolioSelection {
  const selection = useContext(PortfolioSelectionContext);
  if (!selection)
    throw new Error("PortfolioItem requires PortfolioFrameMotion");
  return selection;
}

export function PortfolioFrameMotion({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  function select(id: string) {
    if (id === activeId) return;
    const group = groupRef.current;
    const previous = group?.querySelector<HTMLElement>(
      'article[data-open="true"] > [data-portfolio-frame]',
    );
    const before = previous?.getBoundingClientRect();
    const previousTop =
      before && group ? before.top - group.getBoundingClientRect().top : null;
    setActiveId(id);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => {
      const next = group?.querySelector<HTMLElement>(
        'article[data-open="true"] > [data-portfolio-frame]',
      );
      if (!group || !next || !before || previousTop === null) return;
      for (const animation of next.getAnimations()) animation.cancel();
      const after = next.getBoundingClientRect();
      if (!after.height) return;
      const nextTop = after.top - group.getBoundingClientRect().top;
      next.animate(
        [
          {
            transform: `translateY(${previousTop - nextTop}px)`,
          },
          { transform: "none" },
        ],
        {
          duration: 500,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "backwards",
        },
      );
    });
  }

  return (
    <PortfolioSelectionContext value={{ activeId, select }}>
      <div
        ref={groupRef}
        className="isolate"
      >
        {children}
      </div>
    </PortfolioSelectionContext>
  );
}
